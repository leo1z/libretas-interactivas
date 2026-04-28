import { initThree, updateNotebookAnimation } from './three-scene.js';

const chunks = document.querySelectorAll('.story-chunk');

// Initialize 3D Scene
initThree('three-container');

// 1. Precise Scroll Control for 3D Notebook
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const windowH = window.innerHeight;
    
    // FASE 1: Desplazamiento inicial
    const moveProgress = Math.min(Math.max(scrollY / windowH, 0), 1);
    
    // FASE 2: Apertura
    const openDuration = windowH * 1.5;
    const openProgress = Math.min(Math.max((scrollY - windowH) / openDuration, 0), 1);
    
    // Drive Three.js Animation
    updateNotebookAnimation(openProgress, moveProgress);
});

// 2. Intersection Observer for Story Chunks
const observerOptions = {
    threshold: 0.5
};

const chunkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            // entry.target.classList.remove('active'); // Opcional: ocultar si sale
        }
    });
}, observerOptions);

chunks.forEach(chunk => chunkObserver.observe(chunk));

// 3. Smooth Appearance of Logo
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.main-header');
    header.style.opacity = 0;
    header.style.transition = 'opacity 1s ease';
    setTimeout(() => header.style.opacity = 1, 500);
});
