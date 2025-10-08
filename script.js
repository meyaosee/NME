// Initialiser AOS
AOS.init({
  duration: 1000,
  once: true
});

// Navbar dynamique au scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Slider Hero
const slides = document.querySelectorAll(".background-slide");
let currentSlide = 0;
function nextSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}
setInterval(nextSlide, 6000);

// Animation des chiffres dans la section énergie
function animateValue(id, start, end, duration) {
  const obj = document.getElementById(id);
  let startTime = null;
  function step(time) {
    if (!startTime) startTime = time;
    const progress = Math.min((time - startTime) / duration, 1);
    obj.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
window.addEventListener("scroll", () => {
  const stats = document.getElementById("energie");
  const pos = stats.getBoundingClientRect().top;
  if (pos < window.innerHeight - 100) {
    animateValue("stat1", 20, 75, 2500); // Animation de 20 à 75
    animateValue("stat2", 30, 90, 2500); // Exemple pour un autre élément
    animateValue("stat3", 10, 50, 2500); // Exemple pour un autre élément
    animateValue("stat4", 40, 85, 2500); // Exemple pour un autre élément
  }
}, { once: true });

function animateValue(id, start, end, duration) {
  const obj = document.getElementById(id);
  let current = start;
  const range = end - start;
  const increment = range / (duration / 16); // 16ms = 60fps
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    obj.innerText = Math.round(current) + "%"; // Afficher le pourcentage
  }, 16);
}


// Galerie automatique
const galleryTrack = document.getElementById("galleryTrack");
let galleryIndex = 0;
setInterval(() => {
  galleryIndex = (galleryIndex + 1) % galleryTrack.children.length;
  galleryTrack.style.transform = `translateX(-${galleryIndex * 100}%)`;
}, 5000);

// A propos — image rotative
const aproposImgs = [
  { src: "pn.jpg" },
  { src: "om.jpg" },
  { src: "m.jpg" }
];
let aproposIndex = 0;
setInterval(() => {
  aproposIndex = (aproposIndex + 1) % aproposImgs.length;
  document.getElementById("aproposImg").src = aproposImgs[aproposIndex].src;
  document.getElementById("aproposTitle").textContent = aproposImgs[aproposIndex].title;
}, 5000);

// Actualités — fond dynamique
const newsBgs = document.querySelectorAll(".news-bg");
let newsIndex = 0;
setInterval(() => {
  newsBgs[newsIndex].classList.remove("active");
  newsIndex = (newsIndex + 1) % newsBgs.length;
  newsBgs[newsIndex].classList.add("active");
}, 6000);
  document.getElementById('devis-btn').addEventListener('click', function(e){
    e.preventDefault(); // empêche le comportement normal du lien
    alert("Veuillez créer un compte pour demander un devis."); 
    // ou rediriger vers une page de création de compte
    // window.location.href = "creer-compte.html";
  });
  document.addEventListener("DOMContentLoaded", function() {
    const scrollBtn = document.getElementById("scrollTopBtn");

    window.addEventListener("scroll", () => {
      if (window.scrollY > 200) {
        scrollBtn.style.display = "block";
      } else {
        scrollBtn.style.display = "none";
      }
    });

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  // --- Slider automatique des images ---
  const imgs = document.querySelectorAll("#presentation .about-images img");
  let current = 0;

  setInterval(() => {
    imgs[current].classList.remove("active");
    current = (current + 1) % imgs.length;
    imgs[current].classList.add("active");
  }, 4000); // Change d’image toutes les 4 secondes


  

    