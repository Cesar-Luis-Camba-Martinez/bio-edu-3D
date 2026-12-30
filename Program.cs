using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;

var builder = WebApplication.CreateBuilder(args);

// 1. Registrar autenticación por cookie + proveedores externos
var authBuilder = builder.Services
    .AddAuthentication(options =>
    {
        options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    })
    .AddCookie(options =>
    {
        options.LoginPath = "/auth/login/google";
        options.LogoutPath = "/auth/logout";
    });

// Proveedor 1: Google (requiere paquete NuGet Microsoft.AspNetCore.Authentication.Google)
var googleClientId = builder.Configuration["Authentication:Google:ClientId"];
var googleClientSecret = builder.Configuration["Authentication:Google:ClientSecret"];

if (!string.IsNullOrWhiteSpace(googleClientId) && !string.IsNullOrWhiteSpace(googleClientSecret))
{
    authBuilder.AddGoogle(options =>
    {
        options.ClientId = googleClientId;
        options.ClientSecret = googleClientSecret;
        options.CallbackPath = "/signin-google";
    });
}

// Proveedor 2 (ejemplo genérico OAuth 2.0 para otra app, p. ej. GitHub o un proveedor propio)
var customClientId = builder.Configuration["Authentication:CustomApp:ClientId"];
var customClientSecret = builder.Configuration["Authentication:CustomApp:ClientSecret"];
var customAuthEndpoint = builder.Configuration["Authentication:CustomApp:AuthorizationEndpoint"];
var customTokenEndpoint = builder.Configuration["Authentication:CustomApp:TokenEndpoint"];
var customUserInfoEndpoint = builder.Configuration["Authentication:CustomApp:UserInformationEndpoint"];

if (!string.IsNullOrWhiteSpace(customClientId) &&
    !string.IsNullOrWhiteSpace(customClientSecret) &&
    !string.IsNullOrWhiteSpace(customAuthEndpoint) &&
    !string.IsNullOrWhiteSpace(customTokenEndpoint))
{
    authBuilder.AddOAuth("CustomApp", "Otra App", options =>
    {
        options.ClientId = customClientId;
        options.ClientSecret = customClientSecret;
        options.CallbackPath = "/signin-custom";
        options.AuthorizationEndpoint = customAuthEndpoint;
        options.TokenEndpoint = customTokenEndpoint;
        options.UserInformationEndpoint = customUserInfoEndpoint ?? string.Empty;
        options.SaveTokens = true;
    });
}

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

// Ruta de inicio: muestra estado o enlaces de login
app.MapGet("/", (HttpContext ctx) =>
{
    if (ctx.User.Identity?.IsAuthenticated != true)
    {
        return Results.Content(
            """
            <h2>Sesión no iniciada</h2>
            <ul>
              <li><a href="/auth/login/google">Iniciar sesión con Google</a></li>
              <li><a href="/auth/login/CustomApp">Iniciar sesión con Otra App</a></li>
            </ul>
            """,
            "text/html; charset=utf-8"
        );
    }

    var name = ctx.User.FindFirstValue(ClaimTypes.Name) ?? "Usuario";
    var email = ctx.User.FindFirstValue(ClaimTypes.Email) ?? "Sin correo";
    return Results.Content(
        $"<h2>Hola, {name}</h2><p>Correo: {email}</p><a href=\"/auth/logout\">Cerrar sesión</a>",
        "text/html; charset=utf-8"
    );
});

// Disparar el reto de login hacia el proveedor elegido ("google" o "CustomApp")
app.MapGet("/auth/login/{provider}", (string provider, string? returnUrl) =>
{
    var safeReturnUrl = string.IsNullOrWhiteSpace(returnUrl) || !returnUrl.StartsWith('/')
        ? "/"
        : returnUrl;

    return Results.Challenge(
        new AuthenticationProperties { RedirectUri = safeReturnUrl },
        authenticationSchemes: new[] { provider }
    );
});

// Cerrar sesión local
app.MapGet("/auth/logout", async (HttpContext ctx) =>
{
    await ctx.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
    return Results.Redirect("/");
});

app.Run();