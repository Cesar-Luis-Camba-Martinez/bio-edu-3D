const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU-PROYECTO.firebaseapp.com",
  projectId: "TU-PROYECTO",
  appId: "TU_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const proveedorGitHub = new firebase.auth.GithubAuthProvider();

function iniciarSesion() {
  // Redirección en lugar de ventana emergente: más confiable en celulares
  auth.signInWithRedirect(proveedorGitHub);
}

function cerrarSesion() {
  return auth.signOut();
}

auth.onAuthStateChanged((usuario) => {
  const conSesion = !!usuario;
  document.getElementById("login-screen").hidden = conSesion;
  document.getElementById("app").hidden = !conSesion;
  if (conSesion) {
    document.getElementById("usuario").textContent =
      usuario.displayName || usuario.email;
  }
});