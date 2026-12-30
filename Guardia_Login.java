import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public class BioEduAccessGate {

    // En producción conviene usar sesión HTTP del framework o cookie firmada/HTTPOnly + Redis/BD
    private static final Map<String, Login.GitHubUser> ACTIVE_SESSIONS = new ConcurrentHashMap<>();

    public static String resolveNextAction(String sessionId, String requestedPath, Login loginService) {
        boolean isProtected = requestedPath.equals("/") || requestedPath.startsWith("/bio-edu-3d");
        if (!isProtected) {
            return "ALLOW:" + requestedPath;
        }

        if (sessionId == null || !ACTIVE_SESSIONS.containsKey(sessionId)) {
            String state = loginService.generateState();
            return "REDIRECT:" + loginService.buildAuthorizationUrl(state);
        }

        return "SERVE_BIO_EDU_3D:" + ACTIVE_SESSIONS.get(sessionId).login();
    }

    public static void registerSession(String sessionId, Login.GitHubUser user) throws IOException {
        if (sessionId == null || sessionId.isBlank() || user == null) {
            throw new IOException("Sesión o usuario inválido.");
        }
        ACTIVE_SESSIONS.put(sessionId, user);
    }
}