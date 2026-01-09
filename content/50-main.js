// main.js - Entry point

console.log('LinkedUP: main module loaded - Extension fully initialized');

function init() {
  addCustomMenuItem();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}