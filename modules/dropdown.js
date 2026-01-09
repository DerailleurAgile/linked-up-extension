// Dropdown menu for LinkedUP

import { isDarkModeEnabled, toggleDarkMode } from './darkmode.js';

export function createDropdownMenu(onNeedsRefresh) {
  const darkMode = isDarkModeEnabled();
  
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

  attachMenuListeners(dropdown, darkMode, onNeedsRefresh);
  return dropdown;
}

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

function attachMenuListeners(dropdown, darkMode, onNeedsRefresh) {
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
      // Always close dropdown after any action
      dropdown.style.display = 'none';
    });
  });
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
      toggleDarkMode();
      // Notify that we need to refresh the dropdown
      if (onNeedsRefresh) {
        onNeedsRefresh();
      }
      break;
    case 'settings':
      alert('Settings coming soon!');
      break;
  }
}