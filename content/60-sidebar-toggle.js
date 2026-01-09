// 60-sidebar-toggle.js - Collapse/expand left sidebar for more feed space

console.log('LinkedUP: sidebar-toggle module loaded');

const SIDEBAR_SELECTOR = '[aria-label="Primary Navigation"], #global-nav [role="navigation"]'; // robust for current LinkedIn
const COLLAPSE_CLASS = 'linkedup-sidebar-collapsed';
const RIGHT_COLLAPSE_CLASS = 'linkedup-right-sidebar-collapsed';
const STORAGE_KEY = 'sidebarCollapsed';

let isCollapsed = false;

// Apply the collapsed state by adding a class to body (easier than modifying LinkedIn's complex layout)
function applySidebarState(collapsed) {
  if (collapsed) {
    document.body.classList.add(COLLAPSE_CLASS);
  } else {
    document.body.classList.remove(COLLAPSE_CLASS);
  }
  isCollapsed = collapsed;
}

// Toggle function called from menu
function toggleSidebar() {
  isCollapsed = !isCollapsed;
  applySidebarState(isCollapsed);

  // Save preference
  chrome.storage.sync.set({ [STORAGE_KEY]: isCollapsed }, () => {
    console.log('LinkedUP: Sidebar state saved:', isCollapsed ? 'collapsed' : 'expanded');
  });

  // Optional: refresh dropdown to update toggle text/icon if you want
  if (window.handleDropdownRefresh) {
    window.handleDropdownRefresh();
  }
}

// Load saved preference on init
function initSidebarToggle() {
  chrome.storage.sync.get([STORAGE_KEY], (result) => {
    const savedState = result[STORAGE_KEY] ?? false; // default expanded
    isCollapsed = savedState;
    applySidebarState(isCollapsed);
    console.log('LinkedUP: Sidebar restored to', isCollapsed ? 'collapsed' : 'expanded');
  });
}

// Inject CSS for collapsed state
function injectSidebarCSS() {
  if (document.getElementById('linkedup-sidebar-style')) return;

  const style = document.createElement('style');
  style.id = 'linkedup-sidebar-style';
  style.textContent = `
    /* Hide left sidebar */
    body.${COLLAPSE_CLASS} .scaffold-layout__sidebar {
      display: none !important;
    }

    /* Hide right sidebar */
    body.${COLLAPSE_CLASS} .scaffold-layout__aside {
      display: none !important;
    }

    /* Collapse both side columns - full-width feed */
    body.${COLLAPSE_CLASS} .scaffold-layout-container,
    body.${COLLAPSE_CLASS} .scaffold-layout__row {
      grid-template-columns: 0 minmax(0, 1fr) 0 !important;
    }

    /* Ensure main content fills everything */
    body.${COLLAPSE_CLASS} .scaffold-layout__main-container {
      max-width: none !important;
      width: 100% !important;
    }
  `;
  document.head.appendChild(style);
}

// Expose toggle function globally for menu
window.toggleSidebar = toggleSidebar;

// Initialize
injectSidebarCSS();
initSidebarToggle();