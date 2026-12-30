import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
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
    private static final String USER_AGENT = "BioEdu3D-OAuth-Client";
    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private final String clientId;
    private final String clientSecret;
    private final String redirectUri;
    private final String scope;
    private final HttpClient httpClient;

    public Login(String clientId, String clientSecret, String redirectUri, String scope) {
        this.clientId = requireNonBlank(clientId, "clientId");
        this.clientSecret = requireNonBlank(clientSecret, "clientSecret");
        this.redirectUri = requireNonBlank(redirectUri, "redirectUri");
        this.scope = (scope == null || scope.isBlank()) ? "read:user user:email" : scope.trim();
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
    }

    public String generateState() {
        byte[] bytes = new byte[24];
        SECURE_RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    public String buildAuthorizationUrl(String state) {
        String validState = requireNonBlank(state, "state");
        return AUTHORIZE_URL
                + "?client_id=" + encode(clientId)
                + "&redirect_uri=" + encode(redirectUri)
                + "&scope=" + encode(scope)
                + "&state=" + encode(validState);
    }

    public String exchangeCodeForAccessToken(String code) throws IOException, InterruptedException {
        String validCode = requireNonBlank(code, "code");
        String formBody = "client_id=" + encode(clientId)
                + "&client_secret=" + encode(clientSecret)
                + "&code=" + encode(validCode)
                + "&redirect_uri=" + encode(redirectUri);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(TOKEN_URL))
                .timeout(Duration.ofSeconds(15))
                .header("Accept", "application/json")
                .header("User-Agent", USER_AGENT)
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(formBody))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        String body = response.body();

        if (response.statusCode() != 200) {
            throw new IOException("Error al obtener token de GitHub. HTTP " + response.statusCode() + ": " + body);
        }

        String oauthError = extractJsonString(body, "error");
        if (oauthError != null) {
            String desc = extractJsonString(body, "error_description");
            throw new IOException("GitHub OAuth error (" + oauthError + "): " + desc);
        }

        String token = extractJsonString(body, "access_token");
        if (token == null || token.isBlank()) {
            throw new IOException("Respuesta sin access_token: " + body);
        }
        return token;
    }

    public GitHubUser fetchAuthenticatedUser(String accessToken) throws IOException, InterruptedException {
        String validToken = requireNonBlank(accessToken, "accessToken");

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(USER_API_URL))
                .timeout(Duration.ofSeconds(15))
                .header("Accept", "application/vnd.github+json")
                .header("Authorization", "Bearer " + validToken)
                .header("User-Agent", USER_AGENT)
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

        if (login == null || login.isBlank()) {
            throw new IOException("Respuesta de /user sin login válido.");
        }
        return new GitHubUser(id, login, name, email);
    }

    public GitHubUser completeLogin(String code, String receivedState, String expectedState)
            throws IOException, InterruptedException {
        if (expectedState == null || receivedState == null) {
            throw new SecurityException("Estado OAuth faltante (posible CSRF).");
        }
        boolean matches = MessageDigest.isEqual(
                expectedState.getBytes(StandardCharsets.UTF_8),
                receivedState.getBytes(StandardCharsets.UTF_8)
        );
        if (!matches) {
            throw new SecurityException("Estado OAuth inválido (posible CSRF).");
        }

        String accessToken = exchangeCodeForAccessToken(code);
        return fetchAuthenticatedUser(accessToken);
    }

    private static String requireNonBlank(String value, String fieldName) {
        Objects.requireNonNull(value, fieldName + " es obligatorio");
        if (value.isBlank()) {
            throw new IllegalArgumentException(fieldName + " no puede estar vacío.");
        }
        return value.trim();
    }

    private static String encode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8);
    }

    private static String extractJsonString(String json, String key) {
        if (json == null) {
            return null;
        }
        Pattern pattern = Pattern.compile("\"" + Pattern.quote(key) + "\"\\s*:\\s*\"((?:\\\\.|[^\"\\\\])*)\"");
        Matcher matcher = pattern.matcher(json);
        return matcher.find() ? unescapeJson(matcher.group(1)) : null;
    }

    private static String extractJsonScalar(String json, String key) {
        if (json == null) {
            return null;
        }
        Pattern pattern = Pattern.compile("\"" + Pattern.quote(key) + "\"\\s*:\\s*(null|-?\\d+(?:\\.\\d+)?|true|false)");
        Matcher matcher = pattern.matcher(json);
        if (!matcher.find()) {
            return null;
        }
        String value = matcher.group(1);
        return "null".equals(value) ? null : value;
    }

    private static String unescapeJson(String raw) {
        return raw.replace("\\\"", "\"")
                  .replace("\\\\", "\\")
                  .replace("\\n", "\n")
                  .replace("\\r", "\r")
                  .replace("\\t", "\t");
    }

    public record GitHubUser(String id, String login, String name, String email) {}

    public static void main(String[] args) {
        String clientId = System.getenv("GITHUB_CLIENT_ID");
        String clientSecret = System.getenv("GITHUB_CLIENT_SECRET");
        String redirectUri = System.getenv().getOrDefault("GITHUB_REDIRECT_URI", "http://localhost:8080/callback");

        if (clientId == null || clientSecret == null || clientId.isBlank() || clientSecret.isBlank()) {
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