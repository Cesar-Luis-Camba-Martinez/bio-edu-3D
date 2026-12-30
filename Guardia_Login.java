import java.io.IOException;
import java.time.Instant;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ConcurrentHashMap;

public class BioEduAccessGate {

    private static final long STATE_TTL_SECONDS = 300; // 5 minutos
    private static final Map<String, Login.GitHubUser> ACTIVE_SESSIONS = new ConcurrentHashMap<>();
    private static final Map<String, PendingState> PENDING_STATES = new ConcurrentHashMap<>();

    public static String resolveNextAction(String sessionId, String requestedPath, Login loginService) {
        Objects.requireNonNull(loginService, "loginService es obligatorio");
        String safePath = (requestedPath == null || requestedPath.isBlank()) ? "/" : requestedPath;

        boolean isProtected = safePath.equals("/") || safePath.startsWith("/bio-edu-3d");
        if (!isProtected) {
            return "ALLOW:" + safePath;
        }

        if (sessionId == null || sessionId.isBlank()) {
            String state = issuePendingState(null);
            return "REDIRECT:" + loginService.buildAuthorizationUrl(state);
        }

        Login.GitHubUser user = ACTIVE_SESSIONS.get(sessionId);
        if (user == null) {
            String state = issuePendingState(sessionId);
            return "REDIRECT:" + loginService.buildAuthorizationUrl(state);
        }

        String loginName = (user.login() == null || user.login().isBlank()) ? "usuario" : user.login();
        return "SERVE_BIO_EDU_3D:" + loginName;
    }

    public static String issuePendingState(String sessionId) {
        cleanupExpiredStates();
        String state = new java.security.SecureRandom().nextLong() + ""; // o delegar a Login si lo haces instancia
        // Mejor: usar un generador criptográfico limpio sin instanciar Login con secretos aquí:
        byte[] buf = new byte[24];
        new java.security.SecureRandom().nextBytes(buf);
        state = java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(buf);
        PENDING_STATES.put(state, new PendingState(sessionId, Instant.now().plusSeconds(STATE_TTL_SECONDS)));
        return state;
    }

    public static Login.GitHubUser handleCallback(
            String sessionId,
            String code,
            String receivedState,
            Login loginService
    ) throws IOException, InterruptedException {
        Objects.requireNonNull(loginService, "loginService es obligatorio");
        if (sessionId == null || sessionId.isBlank()) {
            throw new IOException("Sesión inválida.");
        }

        cleanupExpiredStates();
        PendingState pending = PENDING_STATES.remove(receivedState);
        if (pending == null || pending.expiresAt().isBefore(Instant.now())) {
            throw new SecurityException("Estado OAuth inválido o expirado.");
        }
        if (pending.sessionId() != null && !pending.sessionId().equals(sessionId)) {
            throw new SecurityException("El estado OAuth no pertenece a esta sesión.");
        }

        Login.GitHubUser user = loginService.completeLogin(code, receivedState, receivedState);
        registerSession(sessionId, user);
        return user;
    }

    public static void registerSession(String sessionId, Login.GitHubUser user) throws IOException {
        if (sessionId == null || sessionId.isBlank() || user == null) {
            throw new IOException("Sesión o usuario inválido.");
        }
        ACTIVE_SESSIONS.put(sessionId, user);
    }

    private static void cleanupExpiredStates() {
        Instant now = Instant.now();
        PENDING_STATES.entrySet().removeIf(entry -> entry.getValue().expiresAt().isBefore(now));
    }

    private record PendingState(String sessionId, Instant expiresAt) {}
}