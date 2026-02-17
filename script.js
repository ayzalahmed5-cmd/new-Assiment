
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');

  
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  
  window.addEventListener('scroll', () => {
    cards.forEach(card => {
      const position = card.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;
      if (position < screenHeight - 50) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }
    });
  });
});
// Animate service items on scroll
document.addEventListener('DOMContentLoaded', () => {
  const services = document.querySelectorAll('.services-list li');

  window.addEventListener('scroll', () => {
    services.forEach(service => {
      const position = service.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;
      if (position < screenHeight - 50) {
        service.style.opacity = '1';
        service.style.transform = 'translateY(0)';
      }
    });
  });
});

