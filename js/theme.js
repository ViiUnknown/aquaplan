const STORAGE_KEY = 'aquaplan-theme';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function currentTheme() {
  return document.documentElement.dataset.theme ?? (systemDark.matches ? 'dark' : 'light');
}

function save(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // storage blocked (private mode): the choice lasts until the page is closed
  }
}

export function initThemeToggle(button) {
  if (!button) return;

  function showState() {
    const dark = currentTheme() === 'dark';
    button.setAttribute('aria-checked', String(dark));
    button.title = dark ? 'Dark mode (click for light)' : 'Light mode (click for dark)';
  }

  button.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    save(next);
    showState();
  });
  systemDark.addEventListener('change', showState);  
  showState();
}
