// menu-actions.js - Action handlers

console.log('LinkedUP: menu-actions module loaded');

function handleMenuAction(action, onNeedsRefresh) {
  console.log('LinkedUP: Action triggered -', action);

  switch (action) {
    case 'saved-posts':
      alert('Saved Posts feature coming soon!');
      break;
    case 'text-formatter':
      alert('Text Formatter feature coming soon!');
      break;
    case 'dark-mode':
      toggleOfficialDarkMode();
      break;
    case 'settings':
      alert('Settings coming soon!');
      break;
    case 'toggle-sidebar':
      window.toggleSidebar();
      break;
    case 'toggle-promoted':
      window.togglePromotedHide();
      break;
  }
}