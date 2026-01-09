// LinkedUP - LinkedIn Enhancement Extension
console.log('LinkedUP: Extension loaded');

// ============================================================================
// UTILITIES
// ============================================================================

function waitForElement(selector, callback, timeout = 5000) {
  const element = document.querySelector(selector);
  if (element) {
    callback(element);
    return;
  }
  
  const startTime = Date.now();
  const interval = setInterval(() => {
    const el = document.querySelector(selector);
    if (el) {
      clearInterval(interval);
      callback(el);
    } else if (Date.now() - startTime > timeout) {
      clearInterval(interval);
      console.warn('LinkedUP: Element not found:', selector);
    }
  }, 500);
}

function getIconURL(iconPath) {
  return chrome.runtime.getURL(iconPath);
}

// ============================================================================
// OFFICIAL DARK MODE TOGGLE (replaces custom CSS)
// ============================================================================

const THEME_COOKIE = 'li_theme';

function getCurrentTheme() {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === THEME_COOKIE) {
      return value || 'system'; // fallback to system if empty
    }
  }
  return 'system'; // default if no cookie
}

function isOfficialDarkMode() {
  const theme = getCurrentTheme();
  return theme === 'dark';
}

function toggleOfficialDarkMode() {
  const current = getCurrentTheme();
  const newTheme = (current === 'dark') ? 'system' : 'dark'; // toggle between forced dark and system

  // Helper to set the cookie for a specific domain
  const setCookie = (domain) => {
    document.cookie = `${THEME_COOKIE}=${newTheme}; path=/; domain=${domain}; secure; SameSite=None; max-age=31536000`;
  };

  // Set for both domains
  setCookie('.linkedin.com');      // root domain (with leading dot)
  setCookie('www.linkedin.com');   // explicit www subdomain

  console.log('LinkedUP: Official dark mode toggled to', newTheme);
  
  // Optional: refresh dropdown UI before reload to show correct toggle state
  if (dropdownState.dropdown) {
    handleDropdownRefresh();
  }

  location.reload(); // ensures full theme application
}


// ============================================================================
// DROPDOWN MENU
// ============================================================================

function createMenuItem(action, emoji, title, description, darkMode) {
  const bgColor = darkMode ? '#2d2d2d' : 'white';
  const textColor = darkMode ? '#e4e4e4' : '#000';
  const descColor = darkMode ? '#b0b0b0' : '#666';
  
  return `
    <button class="linkedup-menu-item" data-action="${action}" style="
      width: 100%;
      padding: 12px 16px;
      border: none;
      background: ${bgColor};
      text-align: left;
      cursor: pointer;
      font-size: 14px;
      color: ${textColor};
      display: flex;
      align-items: center;
      gap: 12px;
    ">
      <span style="font-size: 18px;">${emoji}</span>
      <div>
        <div style="font-weight: 500;">${title}</div>
        <div style="font-size: 12px; color: ${descColor};">${description}</div>
      </div>
    </button>
  `;
}

function createDarkModeToggle(darkMode) {
  const bgColor = darkMode ? '#2d2d2d' : 'white';
  const textColor = darkMode ? '#e4e4e4' : '#000';
  const descColor = darkMode ? '#b0b0b0' : '#666';
  
  return `
    <button class="linkedup-menu-item" data-action="dark-mode" style="
      width: 100%;
      padding: 12px 16px;
      border: none;
      background: ${bgColor};
      text-align: left;
      cursor: pointer;
      font-size: 14px;
      color: ${textColor};
      display: flex;
      align-items: center;
      justify-content: space-between;
    ">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span style="font-size: 18px;">🌙</span>
        <div>
          <div style="font-weight: 500;">Dark Mode</div>
          <div style="font-size: 12px; color: ${descColor};">Toggle dark theme</div>
        </div>
      </div>
      <div style="
        width: 44px;
        height: 24px;
        background: ${darkMode ? '#0a66c2' : '#ccc'};
        border-radius: 12px;
        position: relative;
        transition: background 0.3s;
      ">
        <div style="
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: ${darkMode ? '22px' : '2px'};
          transition: left 0.3s;
        "></div>
      </div>
    </button>
  `;
}

function handleMenuAction(action, onNeedsRefresh) {
  console.log('LinkedUP: Action triggered -', action);
  
  switch(action) {
    case 'saved-posts':
      alert('Saved Posts feature coming soon!');
      break;
    case 'text-formatter':
      alert('Text Formatter feature coming soon!');
      break;
    case 'dark-mode':
      toggleOfficialDarkMode();
      // No need for onNeedsRefresh since we're reloading
      break;
    case 'settings':
      alert('Settings coming soon!');
      break;
  }
}

function createDropdownMenu(onNeedsRefresh) {
  const darkMode = isOfficialDarkMode();
  
  const dropdown = document.createElement('div');
  dropdown.id = 'linkedup-dropdown';
  dropdown.style.cssText = `
    position: absolute;
    top: 52px;
    right: 0;
    width: 300px;
    background: ${darkMode ? '#2d2d2d' : 'white'};
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    display: none;
    z-index: 1000;
    overflow: hidden;
    border: 1px solid ${darkMode ? '#4a4a4a' : '#e0e0e0'};
  `;

  dropdown.innerHTML = `
    <div style="padding: 16px; border-bottom: 1px solid ${darkMode ? '#4a4a4a' : '#e0e0e0'};">
      <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: ${darkMode ? '#ffffff' : '#000'};">LinkedUP</h3>
      <p style="margin: 4px 0 0 0; font-size: 12px; color: ${darkMode ? '#b0b0b0' : '#666'};">Enhance your LinkedIn experience</p>
    </div>
    <div style="padding: 8px 0;">
      ${createMenuItem('saved-posts', '📌', 'Saved Posts', 'Quick access to your saved content', darkMode)}
      ${createMenuItem('text-formatter', '✨', 'Text Formatter', 'Unicode text formatting', darkMode)}
      ${createDarkModeToggle(darkMode)}
      ${createMenuItem('settings', '⚙️', 'Settings', 'Configure LinkedUP', darkMode)}
    </div>
  `;

  const hoverColor = darkMode ? '#3a3a3a' : '#f3f6f8';
  const normalColor = darkMode ? '#2d2d2d' : 'white';
  
  const menuItems = dropdown.querySelectorAll('.linkedup-menu-item');
  menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.background = hoverColor;
    });
    item.addEventListener('mouseleave', () => {
      item.style.background = normalColor;
    });
    item.addEventListener('click', (e) => {
      const action = e.currentTarget.getAttribute('data-action');
      handleMenuAction(action, onNeedsRefresh);
      dropdown.style.display = 'none';
    });
  });

  return dropdown;
}

// ============================================================================
// NAVIGATION
// ============================================================================

let dropdownState = {
  isOpen: false,
  customItem: null,
  dropdown: null
};

function handleDropdownRefresh() {
  dropdownState.isOpen = false;
  dropdownState.dropdown.style.display = 'none';
  dropdownState.dropdown.remove();
  
  dropdownState.dropdown = createDropdownMenu(handleDropdownRefresh);
  dropdownState.customItem.appendChild(dropdownState.dropdown);
  
  console.log('LinkedUP: Dropdown refreshed');
}

function createNavItem(navBar) {
  const customItem = document.createElement('li');
  customItem.className = navBar.firstElementChild.className;
  customItem.style.position = 'relative';
  
  const link = document.createElement('a');
  link.href = '#';
  link.className = 'app-aware-link';
  link.id = 'linkedin-enhancer-nav';
  link.style.padding = '0 12px';
  
  const div = document.createElement('div');
  div.className = 't-black--light t-normal flex-column display-flex justify-center align-items-center';
  
  const img = document.createElement('img');
  img.src = getIconURL('icons/icon48.png');
  img.width = 24;
  img.height = 24;
  img.alt = 'LinkedUP';
  
  const span = document.createElement('span');
  span.className = 't-12 break-word';
  span.textContent = 'LinkedUP';
  
  div.appendChild(img);
  div.appendChild(span);
  link.appendChild(div);
  customItem.appendChild(link);
  
  return customItem;
}

function attachClickHandlers() {
  const link = dropdownState.customItem.querySelector('a');
  
  link.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropdownState.isOpen = !dropdownState.isOpen;
    dropdownState.dropdown.style.display = dropdownState.isOpen ? 'block' : 'none';
    console.log('LinkedUP: Menu toggled', dropdownState.isOpen);
  });
  
  document.addEventListener('click', (e) => {
    if (!dropdownState.customItem.contains(e.target) && dropdownState.isOpen) {
      dropdownState.isOpen = false;
      dropdownState.dropdown.style.display = 'none';
      console.log('LinkedUP: Menu closed (click outside)');
    }
  });
}

function addCustomMenuItem() {
  const navBar = document.querySelector('nav[aria-label="Primary Navigation"] ul');
  
  if (!navBar) {
    setTimeout(addCustomMenuItem, 500);
    return;
  }
  
  if (document.getElementById('linkedin-enhancer-nav')) {
    return;
  }
  
  console.log('LinkedUP: Adding menu item');
  
  dropdownState.customItem = createNavItem(navBar);
  dropdownState.dropdown = createDropdownMenu(handleDropdownRefresh);
  dropdownState.customItem.appendChild(dropdownState.dropdown);
  
  const notificationsItem = Array.from(navBar.children).find(li => 
    li.textContent.includes('Notifications')
  );
  
  if (notificationsItem) {
    notificationsItem.after(dropdownState.customItem);
  } else {
    navBar.appendChild(dropdownState.customItem);
  }
  
  attachClickHandlers();
  
  console.log('LinkedUP: Menu item added successfully');
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function init() {
  addCustomMenuItem();
  initDarkMode();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}