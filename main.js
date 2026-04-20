// Animasi muncul saat scroll
const fades = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
  fades.forEach(el => {
    const posisi = el.getBoundingClientRect().top;
    const layar = window.innerHeight;

    if (posisi < layar - 100) {
      el.classList.add('show');
    }
  });
});