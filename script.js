const imagenes = [
  "foto1.jpg", "foto2.jpg", "foto3.jpg", "foto4.jpg", "foto5.jpg",
  "foto6.jpg"
];

const mensajes = [
  " Gracias por ser mucho más que una hermana, gracias por ser mi refugio, mi ejemplo y mi fuerza💖",
  "Tenerte como hermana es el mejor regalo que la vida me ha dado🌞",
  " Hoy celebro tu vida, pero también celebro tenerte en la mía ✨",
  " Eres esa persona que convierte los días difíciles en algo más llevadero, solo con tu presencia❤️",
  " No hay palabras suficientes para agradecer todo lo que haces por mí. Te quiero con todo mi corazón🤗",
  " Que este cumpleaños te devuelva un poquito de toda la felicidad que tú regalas cada día💎",
  "No importa cuánto crezcamos, siempre serás una persona maravillosa 😊",
  "Eres luz, apoyo y amor incondicional. Gracias por ser tú🌹",
  "Que nunca te falte amor, alegría ni sueños por cumplir, porque te mereces lo mejor del mundo💘",
  "tu mera existrencia ya me hace faliz, mi orgullo por ti no puede expresarse solo con palabras"
];

// Mensajes secretos aleatorios
const secretos = [
  " sos una mujer que si se propone algo lologra y eso es lo que admiro de ti❤️",
  " Gracias por creer en mí cuando ni yo mismo podía hacerlo💕",
  " Eres un ejemplo de fortaleza, generosidad y corazón inmenso🌹",
  "No solo eres mi hermana, eres mi mejor amiga y mi mayor inspiración💘",
  " No tengo cómo pagarte todo lo que haces por mí, pero prometo seguir esforzándome para que te sientas orgullosa💝",
  "En cada paso importante de mi vida, siempre encuentro tu huella",
  "Lo que soy hoy es en gran parte gracias a ti, hermana"
];

// Mostrar fotos
function mostrarFoto(indice) {
  const img = document.getElementById("imagen");
  const msg = document.getElementById("mensaje");
  img.src = imagenes[indice];
  msg.textContent = mensajes[indice];
  img.scrollIntoView({ behavior: "smooth", block: "center" });

  if (indice === 9) {
    lanzarAnimacion();
  }
}

// Botón secreto con efecto máquina
document.getElementById("btnSecreto").addEventListener("click", () => {
  const secreto = document.getElementById("mensajeSecreto");

  if (secreto.style.display === "none" || secreto.textContent === "") {
    secreto.style.display = "inline-block";
    secreto.textContent = "";

    const texto = secretos[Math.floor(Math.random() * secretos.length)];
    let i = 0;
    function escribir() {
      if (i < texto.length) {
        secreto.textContent += texto.charAt(i);
        i++;
        setTimeout(escribir, 80);
      }
    }
    escribir();
  } else {
    secreto.style.display = "none";
  }
});

// Animación final foto 10
function lanzarAnimacion() {
  const animacion = document.getElementById("animacion");
  for (let i = 0; i < 30; i++) {
    const elem = document.createElement("div");
    elem.classList.add("explosion");
    elem.textContent = ["💖","💘","💝","🌹","🌷"][Math.floor(Math.random()*5)];
    elem.style.left = Math.random() * 100 + "vw";
    elem.style.top = Math.random() * 100 + "vh";
    animacion.appendChild(elem);
    setTimeout(() => elem.remove(), 2000);
  }
}

// Animación de flores
const flores = ["🌹", "🌷", "💖", "💘", "💝"];
const contenedorFlores = document.getElementById("flores");
function crearFlor() {
  const flor = document.createElement("div");
  flor.classList.add("flor");
  flor.style.left = Math.random() * 100 + "vw";
  flor.style.animationDuration = (Math.random() * 5 + 5) + "s";
  flor.textContent = flores[Math.floor(Math.random() * flores.length)];
  contenedorFlores.appendChild(flor);
  setTimeout(() => flor.remove(), 10000);
}
setInterval(crearFlor, 500);

// Crear botones de galería
window.onload = () => {
  const botones = document.getElementById("botones");
  for (let i = 0; i < imagenes.length; i++) {
    const btn = document.createElement("button");
    btn.textContent = i + 1;
    btn.onclick = () => mostrarFoto(i);
    botones.appendChild(btn);
  }
};
