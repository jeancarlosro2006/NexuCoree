/* ==========================================
   NEXU CORE - INTERACTIVE JAVASCRIPT
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav__link');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
    });
  }

  if (navClose) {
    navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  });

  // Category Filter for Products
  const filterBtns = document.querySelectorAll('.filter__btn');
  const productCards = document.querySelectorAll('.product__card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Contact Form Directing to WhatsApp
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const serviceType = document.getElementById('service-type').value;
      const message = document.getElementById('message').value;

      const phoneNumber = '51973362039';
      const formattedMessage = `Hola Nexu Core, mi nombre es ${encodeURIComponent(name)}.%0A%0A*Interés/Servicio:* ${encodeURIComponent(serviceType)}%0A*Mensaje:* ${encodeURIComponent(message)}`;

      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${formattedMessage}`;
      
      window.open(whatsappUrl, '_blank');
    });
  }

  // Active Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const sectionLink = document.querySelector(`.nav__list a[href*=${sectionId}]`);

      if (sectionLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          sectionLink.classList.add('active-link');
        } else {
          sectionLink.classList.remove('active-link');
        }
      }
    });
  });
});
