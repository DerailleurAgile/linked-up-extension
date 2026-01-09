// utils.js - Shared utilities

console.log('LinkedUP: utils loaded');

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