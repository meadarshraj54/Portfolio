// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.add('light-mode');
  themeIcon.classList.replace('ri-sun-line', 'ri-moon-line');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  
  if (isLight) {
    themeIcon.classList.replace('ri-sun-line', 'ri-moon-line');
    localStorage.setItem('theme', 'light');
  } else {
    themeIcon.classList.replace('ri-moon-line', 'ri-sun-line');
    localStorage.setItem('theme', 'dark');
  }
});

// Mobile menu toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const header = document.querySelector('header');

if (mobileMenu) {
  mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenu.querySelector('i');
    icon.classList.toggle('ri-menu-line');
    icon.classList.toggle('ri-close-line');
  });
}

// Header scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100, // Offset for sticky header
        behavior: 'smooth'
      });
    }

    // Update active class
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    this.classList.add('active');

    // Close mobile menu after clicking
    if (navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      const icon = mobileMenu.querySelector('i');
      icon.classList.add('ri-menu-line');
      icon.classList.remove('ri-close-line');
    }
  });
});

// Intersection Observer for scroll animations
const revealOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));

// Active link highlighting on scroll
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('header nav a');

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 150) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});

// Contact form handling with EmailJS
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Message...';

    const params = {
      name: this.elements['name'].value,
      email: this.elements['email'].value,
      message: this.elements['message'].value,
    };

    emailjs.send("service_su8fxe9", "template_2mizeno", params)
      .then(() => {
        alert("Thank you! Your message has been sent successfully.");
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      })
      .catch(err => {
        console.error("EmailJS Error:", err);
        alert("Oops! Something went wrong. Please try again later.");
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
  });
}
