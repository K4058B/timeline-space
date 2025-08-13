import * as THREE from 'three';

const budgetsCanvas = document.getElementById('budgetsCanvas');
const countryList = document.getElementById('countryList');

let scene, camera, renderer, budgetData;
let planetMesh;
const planetMaterial = new THREE.MeshStandardMaterial({ color: 0x5da8ff, roughness: 0.8, metalness: 0.2 });

const setupBudgetScene = async () => {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, budgetsCanvas.clientWidth / budgetsCanvas.clientHeight, 0.1, 1000);
    camera.position.z = 30;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(budgetsCanvas.clientWidth, budgetsCanvas.clientHeight);
    budgetsCanvas.appendChild(renderer.domElement);

    const light = new THREE.HemisphereLight(0xffffff, 0x444444);
    scene.add(light);

    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Create the initial planet
    const planetGeometry = new THREE.SphereGeometry(1, 32, 32);
    planetMesh = new THREE.Mesh(planetGeometry, planetMaterial);
    scene.add(planetMesh);

    // Load data and setup list
    budgetData = await fetch('./data/budgets.json').then(res => res.json());
    createBudgetList();
    
    window.addEventListener('resize', onBudgetResize, false);
    animateBudgets();
};

const createBudgetList = () => {
    countryList.innerHTML = '';
    const maxBudget = Math.max(...budgetData.map(d => d.budget));

    budgetData.forEach(data => {
        const li = document.createElement('li');
        li.textContent = `${data.country}: ${data.budget.toFixed(1)} Mrd. €`;
        li.dataset.budget = data.budget;

        li.addEventListener('mouseenter', () => {
            const budget = parseFloat(li.dataset.budget);
            const radius = Math.sqrt(budget) * 2;
            gsap.to(planetMesh.scale, { x: radius, y: radius, z: radius, duration: 1.5, ease: "elastic.out(1, 0.3)" });
            
            planetMaterial.color.set(0x5DA8FF); // Reset color
        });

        li.addEventListener('mouseleave', () => {
            gsap.to(planetMesh.scale, { x: 1, y: 1, z: 1, duration: 0.5, ease: "power2.inOut" });
            planetMaterial.color.set(0x5da8ff);
        });

        countryList.appendChild(li);
    });
};

const onBudgetResize = () => {
    camera.aspect = budgetsCanvas.clientWidth / budgetsCanvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(budgetsCanvas.clientWidth, budgetsCanvas.clientHeight);
};

const animateBudgets = () => {
    requestAnimationFrame(animateBudgets);
    planetMesh.rotation.y += 0.005;
    renderer.render(scene, camera);
};

setupBudgetScene();