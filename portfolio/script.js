// Background images array
const backgrounds = [
    'url(https://plus.unsplash.com/premium_photo-1714618828448-abf8732500c6?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
    'url(https://images.unsplash.com/photo-1661669999755-1e5b36d9e9ba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
    'url(https://plus.unsplash.com/premium_photo-1733317290375-d39da9fcc8e3?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
    'url(https://images.unsplash.com/photo-1607431067517-fda93b3e0aee?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
    'url(https://plus.unsplash.com/premium_photo-1661882403999-46081e67c401?q=80&w=1129&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)'
];

let hero = document.querySelector('.hero');
let index = Math.floor(Math.random() * backgrounds.length); // Random first load

function changeBackground() {
    hero.style.backgroundImage = backgrounds[index];
    index = (index + 1) % backgrounds.length;
}

// Set initial background
changeBackground();
// Change every 5 seconds
setInterval(changeBackground, 5000);
