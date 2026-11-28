const beginBtn = document.getElementById("beginBtn");
const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");

beginBtn.addEventListener("click", () => {
  document.getElementById("cancion").scrollIntoView({ behavior: "smooth" });
});

secretBtn.addEventListener("click", () => {
  const isOpen = secretMessage.classList.toggle("show");
  secretMessage.setAttribute("aria-hidden", String(!isOpen));
  secretBtn.innerHTML = isOpen
    ? "Cerrar mensajito <span>♡</span>"
    : "Hay algo más para ti <span>♡</span>";
  if (isOpen) secretMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Para personalizar: edita los textos directamente en index.html.
// El reproductor de Spotify necesita conexión a internet y puede pedir iniciar sesión.
