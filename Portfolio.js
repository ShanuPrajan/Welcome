// Typed.js
new Typed('#typed', {
  strings: ["Hello, I'm ShanuPrajan 🚀", "Full Stack Developer"],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true
});

// GSAP animations
gsap.from("#hero-title", { duration: 1, y: -50, opacity: 0, ease: "power3.out" });
gsap.from("#hero-subtitle", { duration: 1, y: 50, opacity: 0, ease: "power3.out", delay: 0.5 });

gsap.utils.toArray('section').forEach(section => {
  gsap.from(section, {
    opacity: 0, y: 50, duration: 1,
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse"
    }
  });
});

gsap.utils.toArray('.progress-fill').forEach(fill => {
  gsap.to(fill, {
    width: fill.getAttribute("style").match(/width:\s*([\d%]+)/)[1],
    duration: 2, ease: "power2.out",
    scrollTrigger: { trigger: fill, start: "top 80%" }
  });
});

// Particles.js
particlesJS('particles-js', {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: '#ffffff' },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: '#ffffff', opacity: 0.4, width: 1 },
    move: { enable: true, speed: 6 }
  },
  interactivity: {
    events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' } },
    modes: { repulse: { distance: 200, duration: 0.4 }, push: { particles_nb: 4 } }
  },
  retina_detect: true
});

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  icon.className = body.classList.contains('dark-mode') ? 'fas fa-sun' : 'fas fa-moon';
});

// Scroll-to-top
const scrollToTopBtn = document.getElementById('scroll-to-top');
window.addEventListener('scroll', () => {
  scrollToTopBtn.style.display = window.pageYOffset > 100 ? 'block' : 'none';
});
scrollToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});