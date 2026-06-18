// YEAR
document.getElementById('year').textContent = new Date().getFullYear();

// THEME TOGGLE
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
function applyTheme(theme){
  root.setAttribute('data-theme', theme);
  themeToggle.innerHTML = theme === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  localStorage.setItem('portfolio-theme', theme);
}
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);
themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(current);
});

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// SCROLL PROGRESS + BACK TO TOP + ACTIVE NAV
const progressArrow = document.querySelector('#scroll-progress .arrow');
const backToTop = document.getElementById('back-to-top');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressArrow.style.left = (scrollTop / docHeight * 100) + '%';

  backToTop.classList.toggle('show', scrollTop > 400);

  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (scrollTop >= top) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// REVEAL ON SCROLL
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.15});
revealEls.forEach(el => revealObserver.observe(el));

// TYPING ANIMATION
const typingPhrases = [
  "Software Engineer",
  "Cybersecurity Enthusiast",
  "Full-Stack Developer",
  "Network & Security Learner"
];
const typingEl = document.getElementById('typing-text');
let phraseIndex = 0, charIndex = 0, deleting = false;

function typeLoop(){
  const phrase = typingPhrases[phraseIndex];
  if (!deleting){
    charIndex++;
    typingEl.textContent = phrase.slice(0, charIndex);
    if (charIndex === phrase.length){
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = phrase.slice(0, charIndex);
    if (charIndex === 0){
      deleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

// ANIMATED COUNTERS
const counters = document.querySelectorAll('.stat-card .num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      let count = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const update = () => {
        count += step;
        if (count >= target){ el.textContent = target + '+'; return; }
        el.textContent = count;
        requestAnimationFrame(update);
      };
      update();
      counterObserver.unobserve(el);
    }
  });
}, {threshold:0.4});
counters.forEach(c => counterObserver.observe(c));

// CONTACT FORM (placeholder submission)
document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  alert("Thanks for reaching out! This form is a placeholder — connect it to a backend or service like Formspree to receive messages.");
  this.reset();
});