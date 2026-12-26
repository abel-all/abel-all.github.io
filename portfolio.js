const root = document.documentElement;
const header = document.querySelector('.site-header');
const nav = document.querySelector('nav');
const menu = document.getElementById('menuToggle');
const language = document.getElementById('languageToggle');
const palette = document.getElementById('themeToggle');
const projectList = document.getElementById('projectList');
const projectCards = Array.from(projectList.children);
const previousProject = document.getElementById('previousProject');
const nextProject = document.getElementById('nextProject');
const copyEmail = document.getElementById('copyEmail');

// Keep the page usable when storage or JavaScript is unavailable.
function savePreference(name, value) {
  try { localStorage.setItem(name, value); } catch {}
}

const translations = Array.from(document.querySelectorAll('[data-fr], [data-fr-label]'), element => {
  const attribute = element.hasAttribute('data-fr-label') ? 'aria-label' :
    element.tagName === 'META' ? 'content' : null;
  const en = attribute ? element.getAttribute(attribute) : element.textContent;
  return { element, attribute, en, fr: element.dataset.frLabel || element.dataset.fr };
});

function setLanguage(lang) {
  root.lang = lang;
  for (const entry of translations) {
    if (entry.attribute) entry.element.setAttribute(entry.attribute, entry[lang]);
    else entry.element.textContent = entry[lang];
  }
}

try {
  if (localStorage.getItem('portfolio-language') === 'fr') setLanguage('fr');
} catch {}

language.addEventListener('click', () => {
  setLanguage(root.lang === 'en' ? 'fr' : 'en');
  savePreference('portfolio-language', root.lang);
});

palette.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  savePreference('portfolio-theme', root.dataset.theme);
});

let activeProject = projectCards[0];

function showProject(card, behavior = 'auto') {
  if (!card) return;
  activeProject = card;
  projectList.scrollTo({ left: card.offsetLeft - projectCards[0].offsetLeft, behavior });
}

function updateProjectControls() {
  previousProject.disabled = projectList.scrollLeft <= 1;
  nextProject.disabled = projectList.scrollLeft + projectList.clientWidth >= projectList.scrollWidth - 1;

  // Sync swipes at snap points without losing the destination during rapid clicks.
  const position = projectCards[0].offsetLeft + projectList.scrollLeft;
  // At the end, step back from the first fully visible card, even when several fit.
  const snapped = nextProject.disabled
    ? projectCards.find(card => card.offsetLeft >= position - 1)
    : projectCards.find(card => Math.abs(card.offsetLeft - position) <= 1);
  if (snapped) activeProject = snapped;
}

previousProject.addEventListener('click', () => showProject(activeProject.previousElementSibling));
nextProject.addEventListener('click', () => showProject(activeProject.nextElementSibling));
projectList.addEventListener('scroll', updateProjectControls, { passive: true });
new ResizeObserver(() => {
  // Let the browser finish snapping a swipe before realigning the resized cards.
  const card = activeProject;
  requestAnimationFrame(() => {
    showProject(card, 'instant');
    updateProjectControls();
  });
}).observe(projectList);
projectList.addEventListener('focusin', event => {
  if (event.target.matches(':focus-visible')) showProject(event.target.closest('.project'));
});
projectList.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const card = event.target.closest('.project');
  if (!card || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const target = event.key === 'ArrowRight' ? card.nextElementSibling : card.previousElementSibling;
  const action = event.target.matches('.demo') ? '.demo' : '.repo';
  target?.querySelector(action).focus();
});

for (const control of [language, palette, menu, document.querySelector('.project-controls')]) control.hidden = false;

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
matchMedia('(max-width: 60rem)').addEventListener('change', closeMenu);

// Highlight the section at the top, including the short contact section at the end.
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));
function updateLocation() {
  const threshold = header.offsetHeight + 45;
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
    // On tall displays several anchors can share the same final scroll position.
    const target = links.findIndex(link => link.hash === location.hash);
    if (target >= 0 && sections[target].getBoundingClientRect().top >= header.offsetHeight - 2) index = target;
    else if (window.scrollY > 0) index = links.length - 1;
  }
  const current = nav.querySelector('[aria-current]');
  if (current === links[index]) return;
  current?.removeAttribute('aria-current');
  links[index]?.setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', updateLocation, { passive: true });
window.addEventListener('hashchange', updateLocation);
new ResizeObserver(updateLocation).observe(document.body);
updateLocation();

if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  const status = document.getElementById('copyStatus');
  let timer;
  copyEmail.addEventListener('click', async () => {
    const email = document.getElementById('email');
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = root.lang === 'fr' ? 'Adresse copiée' : 'Email copied';
    } catch {
      window.getSelection().selectAllChildren(email.querySelector('span'));
      status.textContent = root.lang === 'fr' ? 'Adresse sélectionnée' : 'Email selected';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 2500);
  });
}
