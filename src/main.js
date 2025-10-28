import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createCube, createSphere } from './models.js';
import { loadGLTFModel } from './loaders.js';

const container = document.getElementById('canvas');
console.log('Container:', container);

// Crear Scene: el "mundo" donde están los objetos.
// contenedor raíz para todos los objetos, luces y cámaras.
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe0f0f0);
//const textureLoader = new THREE.TextureLoader();
//scene.background = textureLoader.load('textures/nubes.jpg');


// Camera: cómo vemos la escena.
// Camera: punto de vista. PerspectiveCamera(fov, aspect, near, far).
const camera = new THREE.PerspectiveCamera(55,
    container.clientWidth / container.clientHeight,
    0.1,
    100);
camera.position.set(2, // x rojo
    3, // y verde
    10 // z rojo
);

// Renderer: dibuja la escena 
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
console.log(container.clientWidth, container.clientHeight);
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);
console.log('Renderer domElement:', renderer.domElement);

// grid + axes for orientation
const grid = new THREE.GridHelper(10, 20, 0x666666, 0xdddddd);
scene.add(grid);
const axes = new THREE.AxesHelper(5);
scene.add(axes);
//axes.position.set(0, 1, 0);

// Mostrar la escena
renderer.render(scene, camera);

// OrbitControls permite rotación y zoom (mouse/trackpad/touch).
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;     // suave
controls.dampingFactor = 0.05;
controls.minDistance = 1;
controls.maxDistance = 20;

let cube = createCube(1, 0x1565c0);
let sphere = createSphere(0.6, 32, 32, 0xc62828);

// Modelo activo y se agrega a la escena
let activeMesh = cube;
scene.add(activeMesh);

const clock = new THREE.Clock();
function animate() {
    const dt = clock.getDelta();
    activeMesh.rotation.y += dt * 0.5; // velocidad de rotación
    controls.update();
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();


// iluminación
const ambient = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambient);

// luz direccional
const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(5, 10, 7.5);
dirLight.castShadow = true;
scene.add(dirLight);



// cambio de tamaño de la ventana
window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});



// Cambio de modelo
const toggleBtn = document.getElementById('toggle');
const cubeColorInput = document.getElementById('color-cubo');
const sphereColorInput = document.getElementById('color-esfera');

toggleBtn.addEventListener('click', () => {
    // remove current mesh
    scene.remove(activeMesh);

    // detección del modelo activo y cambio
    // if (activeMesh.name === 'cube') {
    //     activeMesh = sphere;
    //     toggleBtn.textContent = 'Mostrar cubo';
    // } else {
    //     activeMesh = cube;
    //     toggleBtn.textContent = 'Mostrar esfera';
    // }

    if (activeMesh === cube) {
        activeMesh = sphere;
        toggleBtn.textContent = 'Mostrar modelo GLTF';
    } else if (activeMesh === sphere) {
        if (gltfModel) {
            activeMesh = gltfModel;
            toggleBtn.textContent = 'Mostrar Cubo';
        } else {
            alert('GLTF model not loaded yet!');
            activeMesh = cube;
        }
    } else {
        activeMesh = cube;
        toggleBtn.textContent = 'Mostrar esfera';
    }


    // Color se obtiene del color picker
    if (activeMesh.name === 'cube') {
        activeMesh.material.color.set(cubeColorInput.value);
    } else if (activeMesh.name === 'sphere') {
        activeMesh.material.color.set(sphereColorInput.value);
    }

    scene.add(activeMesh);
});


// Color pickers para cambiar color de los modelos
cubeColorInput.addEventListener('input', (e) => {
    const color = e.target.value;
    cube.material.color.set(color);
    if (activeMesh.name === 'cube') cube.material.needsUpdate = true;
});

sphereColorInput.addEventListener('input', (e) => {
    const color = e.target.value;
    sphere.material.color.set(color);
    if (activeMesh.name === 'sphere') sphere.material.needsUpdate = true;
});


let gltfModel = null;
//https://sketchfab.com/3d-models/undertale-flowey-the-flower-594d999d494a43118b62243e15748805
loadGLTFModel('/models/undertale_flowey_the_flower.glb', { sceneScale: 1.2, position: [0, 0, 0] })
    .then(model => {
        gltfModel = model;
        console.log('Model loaded successfully!');
    })
    .catch(err => console.error('Error loading model:', err));
