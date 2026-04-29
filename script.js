const body = document.body;
const themeToggleButton = document.getElementById('theme-toggle');
const themeText = themeToggleButton?.querySelector('.theme-text');
const themeIcon = themeToggleButton?.querySelector('.theme-icon');
const THEME_KEY = 'preferred-theme';

function updateThemeButton(isDark) {
  if (!themeText || !themeIcon) return;
  themeText.textContent = isDark ? '浅色模式' : '深色模式';
  themeIcon.textContent = isDark ? '☀️' : '🌙';
}

function applyTheme(theme) {
  const isDark = theme === 'dark';
  body.classList.toggle('dark-mode', isDark);
  updateThemeButton(isDark);
}

function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return systemPrefersDark ? 'dark' : 'light';
}

function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
  const nextTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
  applyTheme(nextTheme);
  saveTheme(nextTheme);
}

function setupTheme() {
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme);

  themeToggleButton?.addEventListener('click', toggleTheme);
}

function setupSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function setupSystemThemeListener() {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  mediaQuery.addEventListener('change', (event) => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') return;

    applyTheme(event.matches ? 'dark' : 'light');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupTheme();
  setupSmoothScroll();
  setupSystemThemeListener();
});
