// ===== MENU HAMBÚRGUER =====

/* =========================================================
   MENU HAMBÚRGUER
========================================================= */

const menuToggle = document.querySelector(".menu-toggle");
const closeMenu = document.querySelector(".close-menu");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");

function abrirMenu() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function fecharMenu() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
}

if (menuToggle) {
    menuToggle.addEventListener("click", abrirMenu);
}

if (closeMenu) {
    closeMenu.addEventListener("click", fecharMenu);
}

if (overlay) {
    overlay.addEventListener("click", fecharMenu);
}


/* Fecha o menu quando clicar num link */

document.querySelectorAll(".sidebar-link").forEach(link => {
    link.addEventListener("click", fecharMenu);
});


  const slides = document.querySelectorAll('.slide');
  const bgs = document.querySelectorAll('.hero-bg');
  const dotsWrap = document.getElementById('carouselDots');
  const total = slides.length;
  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', 'Ir para o destaque ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('button');

  function goTo(index){
    slides[current].classList.remove('active');
    bgs[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + total) % total;
    slides[current].classList.add('active');
    bgs[current].classList.add('active');
    dots[current].classList.add('active');
    resetTimer();
  }

  function next(){ goTo(current + 1); }
  function prev(){ goTo(current - 1); }

  function resetTimer(){
    clearInterval(timer);
    timer = setInterval(next, 6000);
  }

  document.getElementById('nextSlide').addEventListener('click', next);
  document.getElementById('prevSlide').addEventListener('click', prev);

  const carousel = document.getElementById('heroCarousel');
  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', resetTimer);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) resetTimer();