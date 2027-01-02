// Usuarios permitidos. Solo se guarda el hash SHA-256 de la contraseña.
const USUARIOS = [
  { usuario: "docente", hash: "PEGA_AQUI_EL_HASH" }
];

// Calcula el SHA-256 de un texto y lo devuelve en hexadecimal.
async function hashear(texto) {
  const datos = new TextEncoder().encode(texto);
  const buffer = await crypto.subtle.digest("SHA-256", datos);
  return Array.from(new Uint8Array(buffer))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

const formulario = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const clave = document.getElementById("clave").value;
  const hash = await hashear(clave);

  const valido = USUARIOS.some(u => u.usuario === usuario && u.hash === hash);

  if (valido) {
    sessionStorage.setItem("bioedu_sesion", usuario);
    window.location.href = "index.html";
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos.";
    document.getElementById("clave").value = "";
  }
});
