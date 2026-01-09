// Wait for the nav bar to load
function addCustomMenuItem() {
  const navBar = document.querySelector('nav[aria-label="Primary Navigation"] ul');
  
  if (!navBar) {
    // Nav not loaded yet, try again
    setTimeout(addCustomMenuItem, 500);
    return;
  }
  
  // Check if we already added it
  if (document.getElementById('linkedin-enhancer-nav')) {
    return;
  }
  
  // Create your custom nav item using DOM methods (not innerHTML)
  const customItem = document.createElement('li');
  customItem.className = navBar.firstElementChild.className; // Copy classes from existing items
  
  const link = document.createElement('a');
  link.href = '#';
  link.className = 'app-aware-link';
  link.id = 'linkedin-enhancer-nav';
  
  const div = document.createElement('div');
  div.className = 't-black--light t-normal flex-column display-flex justify-center align-items-center';
  
  // Create image with rocket icon (red stroke)
  const img = document.createElement('img');
  img.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9InJlZCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXJvY2tldC1pY29uIGx1Y2lkZS1yb2NrZXQiPjxwYXRoIGQ9Ik00LjUgMTYuNWMtMS41IDEuMjYtMiA1LTIgNXMzLjc0LS41IDUtMmMuNzEtLjg0LjctMi4xMy0uMDktMi45MWEyLjE4IDIuMTggMCAwIDAtMi45MS0uMDl6Ii8+PHBhdGggZD0ibTEyIDE1LTMtM2EyMiAyMiAwIDAgMSAyLTMuOTVBMTIuODggMTIuODggMCAwIDEgMjIgMmMwIDIuNzItLjc4IDcuNS02IDExYTIyLjM1IDIyLjM1IDAgMCAxLTQgMnoiLz48cGF0aCBkPSJNOSAxMkg0cy41NS0zLjAzIDItNGMxLjYyLTEuMDggNSAwIDUgMCIvPjxwYXRoIGQ9Ik0xMiAxNXY1czMuMDMtLjU1IDQtMmMxLjA4LTEuNjIgMC01IDAtNSIvPjwvc3ZnPg==';
  img.width = 24;
  img.height = 24;
  img.alt = 'LinkedUP';
  
  const span = document.createElement('span');
  span.className = 't-12 break-word';
  span.textContent = 'LinkedUP';
  
  // Assemble the structure
  div.appendChild(img);
  div.appendChild(span);
  link.appendChild(div);
  customItem.appendChild(link);
  
  // Insert after Notifications
  const notificationsItem = Array.from(navBar.children).find(li => 
    li.textContent.includes('Notifications')
  );
  
  if (notificationsItem) {
    notificationsItem.after(customItem);
  } else {
    navBar.appendChild(customItem); // Fallback
  }
  
  // Add click handler
  link.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('LinkedUP clicked!');
    // openYourCustomPanel();
  });
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addCustomMenuItem);
} else {
  addCustomMenuItem();
}