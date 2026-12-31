(() => {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'jt-portfolio-theme';
  let stored;
  try { stored = localStorage.getItem(key); } catch {}
  const isTheme = value => value === 'dark' || value === 'light';
  let preference = isTheme(stored) ? stored : null;
  const apply = theme => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      btn.setAttribute('aria-label', label);
      btn.title = label;
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      const symbol = btn.querySelector('.theme-symbol');
      if (symbol) symbol.textContent = theme === 'dark' ? '☀' : '☾';
    });
  };
  const systemTheme = () => media.matches ? 'dark' : 'light';
  apply(preference || systemTheme());
  media.addEventListener('change', () => { if (!preference) apply(systemTheme()); });
  document.addEventListener('DOMContentLoaded', () => {
    apply(preference || systemTheme());
    document.querySelectorAll('.theme-toggle').forEach(btn => btn.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, preference); } catch {}
      apply(preference);
    }));
  });
})();
