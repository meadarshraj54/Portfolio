// Smooth nav scroll
document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('nav a').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
    const id = a.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  });
});

// Reveal animation on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Contact form
const form = document.getElementById('contact-form');
const textarea = form.querySelector('textarea[name="message"]');
const count = document.getElementById('char-count');

textarea.addEventListener('input', () => {
  const len = textarea.value.length;
  count.textContent = `${len}/500`;
  count.style.color = len > 500 ? 'salmon' : '';
});

form.addEventListener('submit', e => {
  e.preventDefault();

  if (textarea.value.length > 500) {
    alert('Message too long!');
    return;
  }

  const btn = form.querySelector('button');
  btn.disabled = true;
  btn.textContent = 'Sending...';

  // Call sendEmail and wait for promise to resolve
  sendEmail().then(() => {
    alert("Thank you! I'll get back to you soon.");
    form.reset();
    count.textContent = '0/500';
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }).catch(err => {
    console.error(err);
    alert('Failed to send the message. Please try again later.');
    btn.disabled = false;
    btn.textContent = 'Send Message';
  });
});

function sendEmail() {
  // Use form.elements to get values by name
  const params = {
    name: form.elements['name'].value,
    email: form.elements['email'].value,
    message: form.elements['message'].value,
  };

  // Send email via EmailJS - replace service ID and template ID with your own
  return emailjs.send("service_su8fxe9", "template_2mizeno", params);
}
