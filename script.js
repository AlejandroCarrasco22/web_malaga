document.addEventListener('DOMContentLoaded', () => {
  const music = document.querySelector('#music');
  const booking = document.querySelector('.booking-card');

  if (booking) booking.innerHTML = '<img src="assets/hotel.jpeg" alt="Vuestro alojamiento en Málaga">';
  if (music) music.controls = false;

  document.querySelectorAll('[data-next]').forEach((button) => {
    button.addEventListener('click', () => {
      const current = button.closest('.step');
      const next = document.querySelector(`[data-step="${button.dataset.next}"]`);
      if (!current || !next) return;
      current.classList.remove('is-active');
      next.classList.add('is-active');
      next.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (button.dataset.next === '4' && music) {
        const playFromTwentyFive = () => { music.currentTime = 25; music.play().catch(() => {}); };
        if (music.readyState >= 1) playFromTwentyFive();
        else music.addEventListener('loadedmetadata', playFromTwentyFive, { once: true });
      }
    });
  });
});
