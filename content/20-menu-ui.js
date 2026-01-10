// menu-ui.js - UI builders for dropdown

console.log('LinkedUP: menu-ui module loaded');

function createMenuItem(action, emoji, title, description, darkMode) {
  const bgColor = darkMode ? '#2d2d2d' : 'white';
  const textColor = darkMode ? '#e4e4e4' : '#000';
  const descColor = darkMode ? '#b0b0b0' : '#666';

  return `
    <button class="linkedup-menu-item" data-action="${action}" style="width:100%;padding:12px 16px;border:none;background:${bgColor};text-align:left;cursor:pointer;font-size:14px;color:${textColor};display:flex;align-items:center;gap:12px;">
      <span style="font-size:18px;">${emoji}</span>
      <div>
        <div style="font-weight:500;">${title}</div>
        <div style="font-size:12px;color:${descColor};">${description}</div>
      </div>
    </button>
  `;
}

function createToggleItem(action, emoji, title, description, isEnabled, darkMode) {
  const bgColor = darkMode ? '#2d2d2d' : 'white';
  const textColor = darkMode ? '#e4e4e4' : '#000';
  const descColor = darkMode ? '#b0b0b0' : '#666';

  return `
    <button class="linkedup-menu-item" data-action="${action}" style="width:100%;padding:12px 16px;border:none;background:${bgColor};text-align:left;cursor:pointer;font-size:14px;color:${textColor};display:flex;align-items:center;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:12px;">
        <span style="font-size:18px;">${emoji}</span>
        <div>
          <div style="font-weight:500;">${title}</div>
          <div style="font-size:12px;color:${descColor};">${description}</div>
        </div>
      </div>
      <div style="width:44px;height:24px;background:${isEnabled ? '#0a66c2' : '#ccc'};border-radius:12px;position:relative;transition:background 0.3s;">
        <div style="width:20px;height:20px;background:white;border-radius:50%;position:absolute;top:2px;left:${isEnabled ? '22px' : '2px'};transition:left 0.3s;"></div>
      </div>
    </button>
  `;
}

function createDarkModeToggle(darkMode) {
  return createToggleItem('dark-mode', '🌙', 'Dark Mode', 'Toggle dark theme', darkMode, darkMode);
}

function createPromotedToggle(hidePromoted, darkMode) {
  return createToggleItem('toggle-promoted', '🛡️', 'Hide Promoted Posts', 'Remove ads from feed', hidePromoted, darkMode);
}

function createDropdownMenu(onNeedsRefresh) {
  const darkMode = isOfficialDarkMode();
  
  // Get current promoted posts state
  let hidePromoted = false;
  if (typeof window.getPromotedHideState === 'function') {
    hidePromoted = window.getPromotedHideState();
  }

  const dropdown = document.createElement('div');
  dropdown.id = 'linkedup-dropdown';
  dropdown.style.cssText = `
    position:absolute;top:52px;right:0;width:300px;background:${darkMode?'#2d2d2d':'white'};
    border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.15);display:none;z-index:1000;overflow:hidden;
    border:1px solid ${darkMode?'#4a4a4a':'#e0e0e0'};
  `;

  dropdown.innerHTML = `
    <div style="padding:16px;border-bottom:1px solid ${darkMode?'#4a4a4a':'#e0e0e0'};">
      <h3 style="margin:0;font-size:16px;font-weight:600;color:${darkMode?'#ffffff':'#000'};">LinkedUP</h3>
      <p style="margin:4px 0 0 0;font-size:12px;color:${darkMode?'#b0b0b0':'#666'};">Enhance your LinkedIn experience</p>
    </div>
    <div style="padding:8px 0;">
      ${createDarkModeToggle(darkMode)}
      ${createPromotedToggle(hidePromoted, darkMode)}
      ${createMenuItem('saved-posts', '📌', 'Saved Posts', 'Quick access to your saved content', darkMode)}
      ${createMenuItem('text-formatter', '✨', 'Text Formatter', 'Unicode text formatting', darkMode)}
      ${createMenuItem('toggle-sidebar', '⬅️', 'Toggle Navbars', 'Collapse both nav bars', darkMode)}
      ${createMenuItem('settings', '⚙️', 'Settings', 'Configure LinkedUP', darkMode)}
    </div>
  `;

  const hoverColor = darkMode ? '#3a3a3a' : '#f3f6f8';
  const normalColor = darkMode ? '#2d2d2d' : 'white';

  dropdown.querySelectorAll('.linkedup-menu-item').forEach(item => {
    item.addEventListener('mouseenter', () => item.style.background = hoverColor);
    item.addEventListener('mouseleave', () => item.style.background = normalColor);
    item.addEventListener('click', (e) => {
      const action = e.currentTarget.getAttribute('data-action');
      window.handleMenuAction(action, onNeedsRefresh);
      dropdown.style.display = 'none';
    });
  });

  return dropdown;
}