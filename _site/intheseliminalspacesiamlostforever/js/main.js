//Mobile Menu
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerButton = document.querySelector('.hamburger-button')
    const mobileMenu = document.querySelector('.mobile-menu')

    hamburgerButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('active')
    });
});

/* //Mouse Follower (for on hover album descriptions)
    const mouseFollower = document.getElementById('mouse-follower');

    document.addEventListener('mousemove', (e) => {
        // Update position based on mouse coordinates
        mouseFollower.style.left = e.clientX + 'px';
        mouseFollower.style.top = e.clientY + 'px';
    });

    // Example: Show when hovering over a specific element
    const hoverArea = document.getElementById('album-description'); // Replace with your target element

    hoverArea.addEventListener('mouseenter', () => {
        mouseFollower.style.display = 'block';
    });

    hoverArea.addEventListener('mouseleave', () => {
        mouseFollower.style.display = 'none';
    }); */

