// Toggle menú hamburguesa
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');

navToggle.addEventListener('click', () => {
  navList.classList.toggle('open');
  navToggle.classList.toggle('active');
});

// Cerrar menú al hacer clic en enlace (móvil)
const navLinks = navList.querySelectorAll('a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navList.classList.contains('open')) {
      navList.classList.remove('open');
      navToggle.classList.remove('active');
    }
  });
});
