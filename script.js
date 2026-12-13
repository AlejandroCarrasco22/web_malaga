document.addEventListener('DOMContentLoaded', () => {
  const music = document.querySelector('#music');
  const booking = document.querySelector('.booking-card');
  const beachPhoto = document.querySelector('.photo-wrap img');
  const lead = document.querySelector('.lead');
  const seaTitle = document.querySelector('.clue-sea h2');
  const seaCopy = document.querySelector('.clue-sea .clue-copy > p:not(.eyebrow)');

  if (booking) booking.innerHTML = '<img src="assets/hotel.jpeg" alt="Vuestro alojamiento en Málaga">';
  if (beachPhoto) beachPhoto.src = 'https://mediaim.expedia.com/destination/1/22a9a095cfe04a080a4ff5efa6996cf1.jpg?h=580&impolicy=fcrop&q=mediumHigh&w=1040';
  if (lead) lead.textContent = 'Un regalo de vuestros hijos para devolveros, aunque sea por unos días, un poquito de todo lo que nos habéis dado: tiempo juntos, risas y recuerdos para siempre.';
  if (seaTitle) seaTitle.innerHTML = 'Hay lugares que<br>no se visitan:<br>se quedan a vivir<br>en el <em>alma.</em>';
  if (seaCopy) seaCopy.textContent = 'El rumor del mar, la luz dorada sobre la arena y una brisa que sabe a calma. Un rincón pensado para regalaros tiempo, sin mirar el reloj.';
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
