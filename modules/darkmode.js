// Dark mode functionality for LinkedUP

const DARK_MODE_KEY = 'linkedup-darkmode';
const STYLE_ID = 'linkedup-darkmode-style';

export function isDarkModeEnabled() {
  return localStorage.getItem(DARK_MODE_KEY) === 'true';
}

export function toggleDarkMode() {
  const currentMode = isDarkModeEnabled();
  const newMode = !currentMode;
  localStorage.setItem(DARK_MODE_KEY, newMode);
  
  if (newMode) {
    applyDarkMode();
  } else {
    removeDarkMode();
  }
  
  console.log('LinkedUP: Dark mode', newMode ? 'enabled' : 'disabled');
  return newMode;
}

export function applyDarkMode() {
  if (document.getElementById(STYLE_ID)) {
    return;
  }
  
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    /* Main background */
    body {
      background: #1a1a1a !important;
      color: #e4e4e4 !important;
    }
    
    /* Cards and containers */
    .scaffold-layout__main,
    .scaffold-layout__sidebar,
    .artdeco-card,
    .feed-shared-update-v2,
    .share-box-feed-entry__container,
    .msg-overlay-list-bubble,
    .msg-overlay-bubble-header,
    .msg-conversation-card__content,
    .search-results-container,
    .feed-shared-update-v2__content,
    .occludable-update {
      background: #2d2d2d !important;
      color: #e4e4e4 !important;
    }
    
    /* Text colors */
    .feed-shared-actor__description,
    .feed-shared-text,
    .update-components-text,
    .feed-shared-inline-show-more-text,
    .break-words {
      color: #e4e4e4 !important;
    }
    
    span:not(.artdeco-button__text):not(.t-bold):not(.t-black),
    p, div {
      color: #e4e4e4 !important;
    }
    
    /* Headers */
    h1, h2, h3, h4, h5, h6,
    strong, .t-bold, .t-black {
      color: #ffffff !important;
    }
    
    /* Input fields */
    input, textarea,
    .share-box-feed-entry__top-bar,
    .share-creation-state__text-editor {
      background: #3a3a3a !important;
      color: #e4e4e4 !important;
      border-color: #4a4a4a !important;
    }
    
    ::placeholder {
      color: #888 !important;
    }
    
    /* Borders */
    .artdeco-card,
    .feed-shared-update-v2,
    .scaffold-layout-container {
      border-color: #4a4a4a !important;
    }
    
    /* Navigation */
    .global-nav,
    .global-nav__content {
      background: #2d2d2d !important;
      border-color: #4a4a4a !important;
    }
    
    /* Search bar */
    .search-global-typeahead__input {
      background: #3a3a3a !important;
      color: #e4e4e4 !important;
    }
    
    /* Buttons */
    .artdeco-button--primary {
      background: #0a66c2 !important;
      color: #ffffff !important;
    }
    
    .artdeco-button--secondary {
      background: #3a3a3a !important;
      color: #e4e4e4 !important;
      border-color: #4a4a4a !important;
    }
    
    /* Links */
    a {
      color: #58a6ff !important;
    }
    
    /* Sidebar modules */
    .scaffold-layout__sidebar section,
    .news-module {
      background: #2d2d2d !important;
    }
    
    /* Dropdown menus */
    .artdeco-dropdown__content,
    #linkedup-dropdown {
      background: #2d2d2d !important;
      border-color: #4a4a4a !important;
    }
    
    #linkedup-dropdown h3 {
      color: #ffffff !important;
    }
    
    #linkedup-dropdown p {
      color: #b0b0b0 !important;
    }
    
    #linkedup-dropdown button {
      background: #2d2d2d !important;
      color: #e4e4e4 !important;
    }
    
    #linkedup-dropdown button:hover {
      background: #3a3a3a !important;
    }
    
    #linkedup-dropdown .linkedup-menu-item div {
      color: #e4e4e4 !important;
    }
    
    #linkedup-dropdown .linkedup-menu-item div div {
      color: #b0b0b0 !important;
    }
  `;
  
  document.head.appendChild(style);
}

export function removeDarkMode() {
  const style = document.getElementById(STYLE_ID);
  if (style) {
    style.remove();
  }
}

export function initDarkMode() {
  if (isDarkModeEnabled()) {
    applyDarkMode();
  }
}