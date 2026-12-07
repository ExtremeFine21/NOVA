// IntersectionObserver відстежує появу блоків у видимій області.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reduced.matches) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
// Кожен шар зміщується з власним коефіцієнтом швидкості.
const layers = document.querySelectorAll('[data-speed]');
let scheduled = false;
function updateParallax() {
  layers.forEach(layer => {
    const scene = layer.closest('.scene');
    const offset = -scene.getBoundingClientRect().top;
    layer.style.transform = reduced.matches ? 'none' : `translateY(${offset * Number(layer.dataset.speed)}px)`;
  });
  scheduled = false;
}
// requestAnimationFrame обмежує оновлення до одного кадру.
function schedule() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateParallax);
  }
}
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
schedule();
// Натискання та клавіатура відкривають інформацію про планету.
document.querySelectorAll('.cards article').forEach(card=>{function toggle(){const active=card.classList.toggle('active');card.setAttribute('aria-expanded',String(active));}card.addEventListener('click',toggle);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});});