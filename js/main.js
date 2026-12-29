const nav = document.querySelector('nav');
const menu = document.querySelector('.menu-toggle');
const links = document.querySelectorAll('.nav-links a');

menu.hidden = false;
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
  }
});

nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const sections = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of links) {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-25% 0px -65% 0px' });

document.querySelectorAll('main section').forEach(section => sections.observe(section));

const ticker = document.querySelector('.ticker-track');
ticker.after(ticker.cloneNode(true));

const typed = document.getElementById('typed');
const roles = [typed.textContent, 'UI Designer', 'React Engineer', 'Frontend Dev'];
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let timer;

function rotateRoles() {
  clearTimeout(timer);
  typed.textContent = roles[0];
  if (!motion.matches) return;

  let index = 0;
  let deleting = true;
  function type() {
    const length = typed.textContent.length + (deleting ? -1 : 1);
    typed.textContent = roles[index].slice(0, length);
    if (length === 0) {
      index = (index + 1) % roles.length;
      deleting = false;
    } else if (length === roles[index].length) {
      deleting = true;
      timer = setTimeout(type, 2200);
      return;
    }
    timer = setTimeout(type, deleting ? 45 : 90);
  }
  timer = setTimeout(type, 2200);
}

rotateRoles();
motion.addEventListener('change', rotateRoles);
