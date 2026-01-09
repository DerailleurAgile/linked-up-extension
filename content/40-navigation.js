// navigation.js - Nav bar injection and dropdown management

console.log('LinkedUP: navigation module loaded');

window.dropdownState = {
  isOpen: false,
  customItem: null,
  dropdown: null
};

window.handleDropdownRefresh = function() {
  dropdownState.isOpen = false;
  if (dropdownState.dropdown) {
    dropdownState.dropdown.style.display = 'none';
    dropdownState.dropdown.remove();
  }

  dropdownState.dropdown = createDropdownMenu(window.handleDropdownRefresh);
  dropdownState.customItem.appendChild(dropdownState.dropdown);

  console.log('LinkedUP: Dropdown refreshed');
};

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
    if (!dropdownState.customItem?.contains(e.target) && dropdownState.isOpen) {
      dropdownState.isOpen = false;
      dropdownState.dropdown.style.display = 'none';
    }
  });
}

function addCustomMenuItem() {
  const navBar = document.querySelector('nav[aria-label="Primary Navigation"] ul');

  if (!navBar) {
    setTimeout(addCustomMenuItem, 500);
    return;
  }

  if (document.getElementById('linkedin-enhancer-nav')) return;

  console.log('LinkedUP: Adding menu item');

  dropdownState.customItem = createNavItem(navBar);
  dropdownState.dropdown = createDropdownMenu(window.handleDropdownRefresh);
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