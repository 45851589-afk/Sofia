// Galería: las imágenes están guardadas localmente en /imagenes.
const photos = [
  { src: "imagenes/sofia-01.jpg", caption: "Un instante que merece quedarse un poquito más." },
  { src: "imagenes/sofia-02.jpg", caption: "Hay belleza en ser exactamente quien eres." },
  { src: "imagenes/sofia-03.jpg", caption: "Tu manera de mirar el mundo también tiene luz." },
  { src: "imagenes/sofia-04.jpg", caption: "Que nunca te falten motivos para sonreír." },
  { src: "imagenes/sofia-05.jpg", caption: "Un recuerdo bonito de alguien aún más bonita." },
  { src: "imagenes/sofia-06.jpg", caption: "Tu esencia está en esos pequeños detalles." },
  { src: "imagenes/sofia-07.jpg", caption: "Hay momentos sencillos que se vuelven especiales." },
  { src: "imagenes/sofia-08.jpg", caption: "Una foto, mil razones para admirar tu forma de ser." },
  { src: "imagenes/sofia-09.jpg", caption: "Que siempre puedas verte con el cariño que mereces." },
  { src: "imagenes/sofia-10.jpg", caption: "Tu luz no necesita permiso para brillar." },
  { src: "imagenes/sofia-11.jpg", caption: "Lo especial también vive en lo cotidiano." },
  { src: "imagenes/sofia-12.jpg", caption: "Un pequeño instante de tu mundo." },
  { src: "imagenes/sofia-13.jpg", caption: "Que la vida te regale días tan lindos como tu sonrisa." },
  { src: "imagenes/sofia-14.jpg", caption: "Una imagen que guarda un poquito de tu magia." },
  { src: "imagenes/sofia-15.jpg", caption: "Ser tú ya es algo extraordinario." },
  { src: "imagenes/sofia-16.jpg", caption: "Que nunca pierdas esa chispa tan tuya." },
  { src: "imagenes/sofia-17.jpg", caption: "Tu historia merece todos los capítulos bonitos." },
  { src: "imagenes/sofia-18.jpg", caption: "Hay algo único en cada versión de ti." },
  { src: "imagenes/sofia-19.jpg", caption: "Que tus sueños siempre encuentren camino." },
  { src: "imagenes/sofia-20.jpg", caption: "Un detalle más para celebrar quién eres." },
  { src: "imagenes/sofia-21.jpg", caption: "Tu sonrisa merece días llenos de alegría." },
  { src: "imagenes/sofia-22.jpg", caption: "Lo bonito de ti está en mucho más que una foto." },
  { src: "imagenes/sofia-23.jpg", caption: "Que siempre tengas razones para sentirte orgullosa." },
  { src: "imagenes/sofia-24.jpg", caption: "Un instante para recordar lo valiosa que eres." },
  { src: "imagenes/sofia-25.jpg", caption: "Que nunca te falte la confianza en ti misma." },
  { src: "imagenes/sofia-26.jpg", caption: "Tu autenticidad es parte de tu encanto." },
  { src: "imagenes/sofia-27.jpg", caption: "Hay recuerdos que se guardan con especial cariño." },
  { src: "imagenes/sofia-28.jpg", caption: "Que el mundo te devuelva toda la luz que das." },
  { src: "imagenes/sofia-29.jpg", caption: "Una pequeña pausa para celebrar tu existencia." },
  { src: "imagenes/sofia-30.jpg", caption: "Que cada nuevo día te encuentre creciendo y brillando." },
  { src: "imagenes/sofia-31.jpg", caption: "Tu forma de ser merece ser celebrada." },
  { src: "imagenes/sofia-32.jpg", caption: "Que nunca dejes de descubrir cosas lindas en ti." },
  { src: "imagenes/sofia-33.jpg", caption: "Un recuerdo más para esta colección de momentos." },
  { src: "imagenes/sofia-34.jpg", caption: "Que el próximo año te encuentre feliz y soñando." },
  { src: "imagenes/sofia-35.jpg", caption: "Siempre hay algo bonito que celebrar en ti." },
  { src: "imagenes/sofia-36.jpg", caption: "Para que recuerdes que eres alguien especial." }
];
const track = document.getElementById("carouselTrack");
const dots = document.getElementById("carouselDots");
const counter = document.getElementById("photoCounter");
const caption = document.getElementById("photoCaption");
let current = 0;

photos.forEach((photo, index) => {
  const slide = document.createElement("div");
  slide.className = "slide";
  const image = document.createElement("img");
  image.src = photo.src;
  image.alt = `Fotografía ${index + 1} de Sofía`;
  image.loading = index === 0 ? "eager" : "lazy";
  slide.appendChild(image);
  track.appendChild(slide);

  const dot = document.createElement("button");
  dot.className = "dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Ver fotografía ${index + 1}`);
  dot.addEventListener("click", () => showPhoto(index));
  dots.appendChild(dot);
});

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
  caption.textContent = photos[current].caption;
  [...dots.children].forEach((dot, i) => dot.classList.toggle("active", i === current));
}
document.getElementById("prev").addEventListener("click", () => showPhoto(current - 1));
document.getElementById("next").addEventListener("click", () => showPhoto(current + 1));
showPhoto(0);

// Permite cambiar de foto deslizando en pantallas táctiles.
let touchStart = 0;
track.addEventListener("touchstart", e => { touchStart = e.changedTouches[0].clientX; }, {passive:true});
track.addEventListener("touchend", e => {
  const delta = e.changedTouches[0].clientX - touchStart;
  if (Math.abs(delta) > 45) showPhoto(current + (delta < 0 ? 1 : -1));
}, {passive:true});

// Tarjetas que revelan mensajes.
document.querySelectorAll(".reason-card").forEach(card => {
  card.addEventListener("click", () => {
    const open = card.classList.toggle("open");
    card.setAttribute("aria-pressed", String(open));
  });
});

// Abrir la carta.
const openLetter = document.getElementById("openLetter");
const letterPaper = document.getElementById("letterPaper");
openLetter.addEventListener("click", () => {
  const isOpen = !letterPaper.hidden;
  letterPaper.hidden = isOpen;
  openLetter.setAttribute("aria-expanded", String(!isOpen));
  openLetter.querySelector(".envelope-hint").textContent = isOpen ? "TOCA PARA ABRIR" : "LA CARTA ESTÁ ABIERTA";
  if (!isOpen) setTimeout(() => letterPaper.scrollIntoView({behavior:"smooth", block:"center"}), 100);
});

// Aparición sutil al desplazarse.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Menú móvil y botón de regreso.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("backTop").addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
