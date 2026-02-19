// ─── MOBILE NAV TOGGLE ───
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu   = document.getElementById('mobileMenu');
const iconOpen     = document.getElementById('iconOpen');
const iconClose    = document.getElementById('iconClose');
mobileToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  iconOpen.style.display  = isOpen ? 'none'  : 'block';
  iconClose.style.display = isOpen ? 'block' : 'none';
});
// Close mobile menu when any link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    iconOpen.style.display  = 'block';
    iconClose.style.display = 'none';
  });
});
// ─── NAVBAR SHADOW ON SCROLL ───
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 2px 20px -4px hsl(28 20% 20% / 0.12)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
// ─── FADE-IN ON SCROLL ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
// ─── INJECT FADE-IN STYLE ───
const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
  .fade-in:nth-child(1) { transition-delay: 0s; }
  .fade-in:nth-child(2) { transition-delay: 0.1s; }
  .fade-in:nth-child(3) { transition-delay: 0.2s; }
`;
document.head.appendChild(style);