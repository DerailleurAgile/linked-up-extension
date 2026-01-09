// LinkedUP - LinkedIn Enhancement Extension
console.log('LinkedUP: Extension loaded');

// Create the dropdown menu
function createDropdownMenu() {
  const dropdown = document.createElement('div');
  dropdown.id = 'linkedup-dropdown';
  dropdown.style.cssText = `
    position: absolute;
    top: 52px;
    right: 0;
    width: 300px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    display: none;
    z-index: 1000;
    overflow: hidden;
  `;

  dropdown.innerHTML = `
    <div style="padding: 16px; border-bottom: 1px solid #e0e0e0;">
      <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: #000;">LinkedUP</h3>
      <p style="margin: 4px 0 0 0; font-size: 12px; color: #666;">Enhance your LinkedIn experience</p>
    </div>
    <div style="padding: 8px 0;">
      <button class="linkedup-menu-item" data-action="saved-posts" style="
        width: 100%;
        padding: 12px 16px;
        border: none;
        background: white;
        text-align: left;
        cursor: pointer;
        font-size: 14px;
        color: #000;
        display: flex;
        align-items: center;
        gap: 12px;
      ">
        <span style="font-size: 18px;">📌</span>
        <div>
          <div style="font-weight: 500;">Saved Posts</div>
          <div style="font-size: 12px; color: #666;">Quick access to your saved content</div>
        </div>
      </button>
      <button class="linkedup-menu-item" data-action="text-formatter" style="
        width: 100%;
        padding: 12px 16px;
        border: none;
        background: white;
        text-align: left;
        cursor: pointer;
        font-size: 14px;
        color: #000;
        display: flex;
        align-items: center;
        gap: 12px;
      ">
        <span style="font-size: 18px;">✨</span>
        <div>
          <div style="font-weight: 500;">Text Formatter</div>
          <div style="font-size: 12px; color: #666;">Unicode text formatting</div>
        </div>
      </button>
      <button class="linkedup-menu-item" data-action="settings" style="
        width: 100%;
        padding: 12px 16px;
        border: none;
        background: white;
        text-align: left;
        cursor: pointer;
        font-size: 14px;
        color: #000;
        display: flex;
        align-items: center;
        gap: 12px;
      ">
        <span style="font-size: 18px;">⚙️</span>
        <div>
          <div style="font-weight: 500;">Settings</div>
          <div style="font-size: 12px; color: #666;">Configure LinkedUP</div>
        </div>
      </button>
    </div>
  `;

  // Add hover effects
  const menuItems = dropdown.querySelectorAll('.linkedup-menu-item');
  menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.background = '#f3f6f8';
    });
    item.addEventListener('mouseleave', () => {
      item.style.background = 'white';
    });
    item.addEventListener('click', (e) => {
      const action = e.currentTarget.getAttribute('data-action');
      handleMenuAction(action);
      dropdown.style.display = 'none';
    });
  });

  return dropdown;
}

// Handle menu item clicks
function handleMenuAction(action) {
  console.log('LinkedUP: Action triggered -', action);
  
  switch(action) {
    case 'saved-posts':
      // TODO: Open saved posts panel
      alert('Saved Posts feature coming soon!');
      break;
    case 'text-formatter':
      // TODO: Open text formatter
      alert('Text Formatter feature coming soon!');
      break;
    case 'settings':
      // TODO: Open settings
      alert('Settings coming soon!');
      break;
  }
}

// Wait for the nav bar to load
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
  
  const customItem = document.createElement('li');
  customItem.className = navBar.firstElementChild.className;
  customItem.style.position = 'relative'; // For dropdown positioning
  
  const link = document.createElement('a');
  link.href = '#';
  link.className = 'app-aware-link';
  link.id = 'linkedin-enhancer-nav';
  link.style.padding = '0 12px';
  
  const div = document.createElement('div');
  div.className = 't-black--light t-normal flex-column display-flex justify-center align-items-center';
  
  const img = document.createElement('img');
  img.src = chrome.runtime.getURL('icons/icon48.png');
  img.width = 24;
  img.height = 24;
  img.alt = 'LinkedUP';
  img.style.marginBottom = '4px';
  
  const span = document.createElement('span');
  span.className = 't-12 break-word';
  span.textContent = 'LinkedUP';
  
  div.appendChild(img);
  div.appendChild(span);
  link.appendChild(div);
  customItem.appendChild(link);
  
  // Create and add dropdown
  const dropdown = createDropdownMenu();
  customItem.appendChild(dropdown);
  
  // Insert after Notifications
  const notificationsItem = Array.from(navBar.children).find(li => 
    li.textContent.includes('Notifications')
  );
  
  if (notificationsItem) {
    notificationsItem.after(customItem);
  } else {
    navBar.appendChild(customItem);
  }
  
  // Toggle dropdown on click
  let isOpen = false;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    isOpen = !isOpen;
    dropdown.style.display = isOpen ? 'block' : 'none';
    console.log('LinkedUP: Menu toggled', isOpen);
  });
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!customItem.contains(e.target) && isOpen) {
      isOpen = false;
      dropdown.style.display = 'none';
    }
  });
  
  console.log('LinkedUP: Menu item added successfully');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addCustomMenuItem);
} else {
  addCustomMenuItem();
}