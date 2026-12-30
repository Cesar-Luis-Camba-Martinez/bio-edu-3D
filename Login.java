import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Duration;
import java.util.Base64;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Login {

    private static final String AUTHORIZE_URL = "https://github.com/login/oauth/authorize";
    private static final String TOKEN_URL = "https://github.com/login/oauth/access_token";
    private static final String USER_API_URL = "https://api.github.com/user";

    private final String clientId;
    private final String clientSecret;
    private final String redirectUri;
    private final String scope;
    private final HttpClient httpClient;

    public Login(String clientId, String clientSecret, String redirectUri, String scope) {
        this.clientId = Objects.requireNonNull(clientId, "clientId es obligatorio");
        this.clientSecret = Objects.requireNonNull(clientSecret, "clientSecret es obligatorio");
        this.redirectUri = Objects.requireNonNull(redirectUri, "redirectUri es obligatorio");
        this.scope = (scope == null || scope.isBlank()) ? "read:user user:email" : scope;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
    }

    /**
     * Genera un token 'state' aleatorio para proteger contra CSRF.
     * Guárdalo en la sesión del usuario antes de redirigir.
     */
    public String generateState() {
        byte[] bytes = new byte[24];
        new SecureRandom().nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    /**
     * Construye la URL a la que debes redirigir al usuario para iniciar sesión en GitHub.
     */
    public String buildAuthorizationUrl(String state) {
        return AUTHORIZE_URL
                + "?client_id=" + encode(clientId)
                + "&redirect_uri=" + encode(redirectUri)
                + "&scope=" + encode(scope)
                + "&state=" + encode(state);
    }

    /**
     * Intercambia el 'code' recibido en el callback por un access_token de GitHub.
     */
    public String exchangeCodeForAccessToken(String code) throws IOException, InterruptedException {
        String formBody = "client_id=" + encode(clientId)
                + "&client_secret=" + encode(clientSecret)
                + "&code=" + encode(code)
                + "&redirect_uri=" + encode(redirectUri);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(TOKEN_URL))
                .timeout(Duration.ofSeconds(15))
                .header("Accept", "application/json")
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(formBody))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() != 200) {
            throw new IOException("Error al obtener token de GitHub. HTTP " + response.statusCode() + ": " + response.body());
        }

        String token = extractJsonString(response.body(), "access_token");
        if (token == null || token.isBlank()) {
            throw new IOException("Respuesta sin access_token: " + response.body());
        }
        return token;
    }

    /**
     * Consulta el perfil autenticado en GitHub (/user) usando el access_token.
     */
    public GitHubUser fetchAuthenticatedUser(String accessToken) throws IOException, InterruptedException {
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(USER_API_URL))
                .timeout(Duration.ofSeconds(15))
                .header("Accept", "application/vnd.github+json")
                .header("Authorization", "Bearer " + accessToken)
                .header("X-GitHub-Api-Version", "2022-11-28")
                .GET()
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() != 200) {
            throw new IOException("Error al consultar /user. HTTP " + response.statusCode() + ": " + response.body());
        }

        String body = response.body();
        String id = extractJsonScalar(body, "id");
        String login = extractJsonString(body, "login");
        String name = extractJsonString(body, "name");
        String email = extractJsonString(body, "email");
        return new GitHubUser(id, login, name, email);
    }

    /**
     * Flujo completo de callback: valida 'state', obtiene token y recupera el usuario.
     */
    public GitHubUser completeLogin(String code, String receivedState, String expectedState)
            throws IOException, InterruptedException {
        if (expectedState == null || !expectedState.equals(receivedState)) {
            throw new SecurityException("Estado OAuth inválido (posible CSRF).");
        }
        String accessToken = exchangeCodeForAccessToken(code);
        return fetchAuthenticatedUser(accessToken);
    }

    private static String encode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8);
    }

    private static String extractJsonString(String json, String key) {
        Pattern pattern = Pattern.compile("\"" + Pattern.quote(key) + "\"\\s*:\\s*\"([^\"]*)\"");
        Matcher matcher = pattern.matcher(json);
        return matcher.find() ? matcher.group(1) : null;
    }

    private static String extractJsonScalar(String json, String key) {
        Pattern pattern = Pattern.compile("\"" + Pattern.quote(key) + "\"\\s*:\\s*([^,}\\s]+)");
        Matcher matcher = pattern.matcher(json);
        return matcher.find() ? matcher.group(1) : null;
    }

    public record GitHubUser(String id, String login, String name, String email) {}

    public static void main(String[] args) {
        String clientId = System.getenv("GITHUB_CLIENT_ID");
        String clientSecret = System.getenv("GITHUB_CLIENT_SECRET");
        String redirectUri = System.getenv().getOrDefault("GITHUB_REDIRECT_URI", "http://localhost:8080/callback");

        if (clientId == null || clientSecret == null) {
            System.out.println("Configura GITHUB_CLIENT_ID y GITHUB_CLIENT_SECRET antes de ejecutar.");
            return;
        }

        Login loginService = new Login(clientId, clientSecret, redirectUri, "read:user user:email");
        String state = loginService.generateState();
        String authUrl = loginService.buildAuthorizationUrl(state);

        System.out.println("State generado: " + state);
        System.out.println("Abre esta URL para iniciar sesión con GitHub:");
        System.out.println(authUrl);
    }
}