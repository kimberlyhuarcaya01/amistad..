const btnSi = document.getElementById("si");
const btnNo = document.getElementById("no");
const mensaje = document.getElementById("mensaje");

btnSi.addEventListener("click", () => {
  mensaje.textContent = "Siempre juntas, te quiero mucho mi puchamon 💖✨";
});

btnNo.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  btnNo.style.transform = `translate(${x}px, ${y}px)`;
});
// Crear corazones flotantes
function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.innerHTML = "💗";
  corazon.classList.add("corazon");
  corazon.style.left = Math.random() * 100 + "vw";
  corazon.style.fontSize = Math.random() * 20 + 15 + "px";
  document.body.appendChild(corazon);
  
  setTimeout(() => corazon.remove(), 4000);
}

setInterval(crearCorazon, 500);