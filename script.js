// Right-Click Context Menu Functionality

document.addEventListener('DOMContentLoaded', function() {
    const rightClickBox = document.getElementById('rightClickBox');
    const contextMenu = document.getElementById('contextMenu');

    if (!rightClickBox || !contextMenu) {
        return; // Exit if elements don't exist on this page
    }

    // Show context menu on right-click
    rightClickBox.addEventListener('contextmenu', function(e) {
        e.preventDefault(); // Prevent default browser context menu
        
        // Position the context menu at cursor location
        contextMenu.style.display = 'block';
        contextMenu.style.left = e.pageX + 'px';
        contextMenu.style.top = e.pageY + 'px';
    });

    // Hide context menu when clicking elsewhere
    document.addEventListener('click', function() {
        contextMenu.style.display = 'none';
    });

    // Hide context menu on right-click elsewhere
    document.addEventListener('contextmenu', function(e) {
        if (e.target !== rightClickBox && !contextMenu.contains(e.target)) {
            contextMenu.style.display = 'none';
        }
    });

    // Handle menu item clicks (optional - no actions needed per requirements)
    const menuItems = contextMenu.querySelectorAll('.context-menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Menu items don't need to perform actions per requirements
            contextMenu.style.display = 'none';
        });
    });

    // Adjust menu position if it goes off-screen
    rightClickBox.addEventListener('contextmenu', function(e) {
        setTimeout(function() {
            const menuRect = contextMenu.getBoundingClientRect();
            const windowWidth = window.innerWidth;
            const windowHeight = window.innerHeight;

            // Adjust horizontal position if menu goes off right edge
            if (menuRect.right > windowWidth) {
                contextMenu.style.left = (e.pageX - menuRect.width) + 'px';
            }

            // Adjust vertical position if menu goes off bottom edge
            if (menuRect.bottom > windowHeight) {
                contextMenu.style.top = (e.pageY - menuRect.height) + 'px';
            }
        }, 0);
    });
});

