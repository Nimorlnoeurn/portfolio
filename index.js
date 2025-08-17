// Toggle mobile menu
const menuIcon = document.getElementById('icon-menu');
const navBar = document.querySelector('.nav-bar');

menuIcon.addEventListener('click', () => {
    navBar.classList.toggle('active');
    menuIcon.classList.toggle('bx-x');
});

// Close menu when clicking a nav link
document.querySelectorAll('.nav-bar a').forEach(link => {
    link.addEventListener('click', () => {
        navBar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
    });
});

// Sticky header on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    header.classList.toggle('sticky', window.scrollY > 100);
});

// Close menu when scrolling
window.addEventListener('scroll', () => {
    if (navBar.classList.contains('active')) {
        navBar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
    }
});
// Animation text
var typing = new Typed(".typing", {
    strings: ["Frontend", "Designer"],
    typeSpeed: 100,
    backSpeed: 50,
    loop: true
});
// Add hover effects for CV buttons
document.querySelectorAll('.cv-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-5px)';
        btn.style.boxShadow = '0 10px 20px rgba(0, 171, 240, 0.3)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
        btn.style.boxShadow = 'none';
    });
});