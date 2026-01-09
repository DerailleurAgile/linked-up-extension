// darkmode.js - Official LinkedIn dark mode toggle

console.log('LinkedUP: darkmode module loaded');

const THEME_COOKIE = 'li_theme';

function getCurrentTheme() {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === THEME_COOKIE) {
      return value || 'system';
    }
  }
  return 'system';
}

function isOfficialDarkMode() {
  return getCurrentTheme() === 'dark';
}

function toggleOfficialDarkMode() {
  const current = getCurrentTheme();
  const newTheme = current === 'dark' ? 'system' : 'dark';

  const setCookie = (domain) => {
    document.cookie = `${THEME_COOKIE}=${newTheme}; path=/; domain=${domain}; secure; SameSite=None; max-age=31536000`;
  };

  setCookie('.linkedin.com');
  setCookie('www.linkedin.com');

  console.log('LinkedUP: Official dark mode toggled to', newTheme);

  // Refresh dropdown before reload so toggle visually updates
  if (window.dropdownState?.dropdown) {
    window.handleDropdownRefresh();
  }

  location.reload();
}