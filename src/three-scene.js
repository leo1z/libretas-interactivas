import * as THREE from 'three';

let scene, camera, renderer, notebookGroup, cover, pages;

export function initThree(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // 1. Setup Scene
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // 3. Notebook Textures
    const textureLoader = new THREE.TextureLoader();
    const coverTex = textureLoader.load('./public/cover_flat.png');
    const interiorTex = textureLoader.load('./public/interior_flat.png');

    // 4. Create Notebook Model
    notebookGroup = new THREE.Group();
    scene.add(notebookGroup);

    // Pages Block (The thickness)
    const pageGeometry = new THREE.BoxGeometry(3, 4, 0.2);
    const pageMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffffff,
        map: interiorTex
    });
    pages = new THREE.Mesh(pageGeometry, pageMaterial);
    notebookGroup.add(pages);

    // Front Cover
    const coverGeometry = new THREE.BoxGeometry(3, 4, 0.05);
    const coverMaterial = new THREE.MeshStandardMaterial({ 
        map: coverTex,
        roughness: 0.5
    });
    cover = new THREE.Mesh(coverGeometry, coverMaterial);
    cover.position.z = 0.13;
    cover.position.x = 1.5; // Pivot from edge
    
    const coverPivot = new THREE.Group();
    coverPivot.position.x = -1.5;
    coverPivot.add(cover);
    notebookGroup.add(coverPivot);
    
    window.coverPivot = coverPivot; // Save for animation
    window.notebookGroup = notebookGroup;

    // 5. Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        renderer.render(scene, camera);
    }
    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

export function updateNotebookAnimation(progress, moveProgress) {
    if (!window.notebookGroup || !window.coverPivot) return;

    // Phase 1: Sliding & Tilting
    const xPos = moveProgress * -2;
    const rotY = moveProgress * -0.5;
    window.notebookGroup.position.x = xPos;
    window.notebookGroup.rotation.y = rotY;

    // Phase 2: Opening
    const openingRotation = progress * -Math.PI * 0.8;
    window.coverPivot.rotation.y = openingRotation;
}
