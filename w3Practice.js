// Select the elements
const taskItem = document.getElementById('myTask');
const menuButton = taskItem.querySelector('.menu-button');
const customMenu = document.getElementById('taskMenu');

// Function to show/hide the menu
function toggleMenu(event) {
  event.preventDefault(); // Prevents default browser context menu on right-click

  // Toggle display
  if (customMenu.style.display === 'block') {
    customMenu.style.display = 'none';
  } else {
    customMenu.style.display = 'block';

    // Position the menu near the click location
    // The image seems to show a menu triggered by a general click on the task item or an ellipsis button
    // You would calculate the desired top/left positions based on the event or the button's position
    // Example using event coordinates (good for right-click):
    // customMenu.style.top = `${event.pageY}px`;
    // customMenu.style.left = `${event.pageX}px`;

    // Example positioning it relative to the button (image style):
    const rect = menuButton.getBoundingClientRect();
    customMenu.style.top = `${rect.bottom + window.scrollY}px`;
    customMenu.style.left = `${rect.left + window.scrollX}px`;
  }
}

// Event listener for showing the menu
// Use "click" for a normal tap/click or "contextmenu" for a right-click
menuButton.addEventListener('click', toggleMenu);

// Hide the menu when clicking anywhere else on the document
document.addEventListener('click', function(event) {
  if (!customMenu.contains(event.target) && !menuButton.contains(event.target)) {
    customMenu.style.display = 'none';
  }
});
