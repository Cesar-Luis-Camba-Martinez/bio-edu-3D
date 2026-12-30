// GoogleLogin.cs
// Inicio de sesión con Google en ASP.NET Core (.NET 8 o superior)
//
// 1. Instalar el paquete:
//      dotnet add package Microsoft.AspNetCore.Authentication.Google
//
// 2. En Google Cloud Console (APIs y servicios > Credenciales) crear un ID de cliente
//    de tipo "Aplicación web" y agregar esta URI de redirección autorizada:
//      https://localhost:5001/signin-google
//
// 3. Guardar las credenciales con user-secrets (no escribirlas en el código):
//      dotnet user-secrets set "Authentication:Google:ClientId" "TU_CLIENT_ID"
//      dotnet user-secrets set "Authentication:Google:ClientSecret" "TU_CLIENT_SECRET"
//
// 4. Ejecutar: dotnet run   y abrir https://localhost:5001

using System.Net;
using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Google;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication(options =>
{
    options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = GoogleDefaults.AuthenticationScheme;
})
.AddCookie()
.AddGoogle(options =>
{
    options.ClientId = builder.Configuration["Authentication:Google:ClientId"]!;
    options.ClientSecret = builder.Configuration["Authentication:Google:ClientSecret"]!;
    options.SaveTokens = true;
});

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/", () => Results.Content("""
    <h1>Inicio</h1>
    <a href="/login">Iniciar sesión con Google</a>
    """, "text/html"));

app.MapGet("/login", () => Results.Challenge(
    new AuthenticationProperties { RedirectUri = "/perfil" },
    new[] { GoogleDefaults.AuthenticationScheme }));

app.MapGet("/perfil", (HttpContext ctx) =>
{
    var nombre = WebUtility.HtmlEncode(ctx.User.FindFirst(ClaimTypes.Name)?.Value ?? "usuario");
    var email = WebUtility.HtmlEncode(ctx.User.FindFirst(ClaimTypes.Email)?.Value ?? "");

    return Results.Content($"""
        <h1>Hola, {nombre}</h1>
        <p>{email}</p>
        <a href="/logout">Cerrar sesión</a>
        """, "text/html");
}).RequireAuthorization();

app.MapGet("/logout", async (HttpContext ctx) =>
{
    await ctx.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
    return Results.Redirect("/");
});

app.Run();
