// 70-feed-cleaner.js - Hide/Show Promoted (ads) posts in feed

console.log('LinkedUP: feed-cleaner module loaded');

const PROMOTED_HIDE_CLASS = 'linkedup-hide-promoted';
const PROMOTED_POST_CLASS = 'linkedup-promoted-post';
const STORAGE_KEY_PROMOTED = 'hidePromotedPosts';

let hidePromoted = false;
let observer = null;

// Apply state
function applyPromotedState(hide) {
  if (hide) {
    document.body.classList.add(PROMOTED_HIDE_CLASS);
  } else {
    document.body.classList.remove(PROMOTED_HIDE_CLASS);
  }
  hidePromoted = hide;
}

function getPromotedHideState() {
  return hidePromoted;
}

// Check if a post is promoted
function isPromotedPost(post) {
  // Check for "Promoted" text in sub-description spans
  const subDescSpans = post.querySelectorAll('.update-components-actor__sub-description span[aria-hidden="true"]');
  
  for (const span of subDescSpans) {
    if (span.textContent.trim() === 'Promoted') {
      return true;
    }
  }
  
  // Check for "Promoted" text in description spans (alternative location)
  const descSpans = post.querySelectorAll('.update-components-actor__description span[aria-hidden="true"]');
  
  for (const span of descSpans) {
    if (span.textContent.trim() === 'Promoted') {
      return true;
    }
  }
  
  return false;
}

// Mark promoted posts
function markPromotedPosts() {
  const posts = document.querySelectorAll('.feed-shared-update-v2');
  
  posts.forEach(post => {
    // Skip if already processed
    if (post.hasAttribute('data-linkedup-processed')) return;
    
    if (isPromotedPost(post)) {
      post.classList.add(PROMOTED_POST_CLASS);
      console.log('LinkedUP: Marked promoted post');
    }
    
    post.setAttribute('data-linkedup-processed', 'true');
  });
}

// Toggle from menu
function togglePromotedHide() {
  hidePromoted = !hidePromoted;
  applyPromotedState(hidePromoted);

  chrome.storage.sync.set({ [STORAGE_KEY_PROMOTED]: hidePromoted }, () => {
    console.log('LinkedUP: Promoted posts hide state saved:', hidePromoted ? 'hidden' : 'shown');
  });

  // Refresh menu so the label updates dynamically
  if (window.handleDropdownRefresh) {
    window.handleDropdownRefresh();
  }
}

// Load saved preference
function initPromotedHide() {
  chrome.storage.sync.get([STORAGE_KEY_PROMOTED], (result) => {
    const saved = result[STORAGE_KEY_PROMOTED] ?? false; // default: shown
    hidePromoted = saved;
    applyPromotedState(saved);
    console.log('LinkedUP: Promoted posts restored to', hidePromoted ? 'hidden' : 'shown');
  });
}

function injectPromotedCSS() {
  if (document.getElementById('linkedup-promoted-style')) return;

  const style = document.createElement('style');
  style.id = 'linkedup-promoted-style';
  style.textContent = `
    /* Hide promoted posts when toggle is active */
    body.${PROMOTED_HIDE_CLASS} .${PROMOTED_POST_CLASS} {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

// Set up mutation observer to detect new posts
function setupObserver() {
  if (observer) return;
  
  const feedContainer = document.querySelector('.scaffold-layout__list') || document.body;
  
  observer = new MutationObserver((mutations) => {
    markPromotedPosts();
  });
  
  observer.observe(feedContainer, {
    childList: true,
    subtree: true
  });
}

// Expose globally
window.togglePromotedHide = togglePromotedHide;
window.togglePromotedHide = togglePromotedHide;
window.getPromotedHideState = getPromotedHideState;

// Init
injectPromotedCSS();
initPromotedHide();

// Mark existing posts and set up observer for new ones
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    markPromotedPosts();
    setupObserver();
  });
} else {
  markPromotedPosts();
  setupObserver();
}

// Also mark posts when feed updates (backup for lazy loading)
setInterval(markPromotedPosts, 2000);