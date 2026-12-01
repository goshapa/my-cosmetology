const bookingCopy = document.querySelector('#booking-copy');

document.querySelectorAll('.book').forEach((link) => {
  link.addEventListener('click', () => {
    bookingCopy.textContent = `При звонке назовите выбранное направление: «${link.dataset.service}». В клинике помогут подобрать время и уточнить стоимость.`;
  });
});
