import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';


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


function animate() {
    camera.lookAt(0, 0, 0);
    requestAnimationFrame(animate);
    //controls.update();
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

function animatev0() {
    //camera.position.x = Math.sin(Date.now() * 0.001) * 10;
    //camera.position.y = Math.cos(Date.now() * 0.001) * 10;
    //camera.position.z = Math.cos(Date.now() * 0.001) * 10;
    //orientar la cámara hacia el centro de la escena
    camera.lookAt(0, 0, 0);
    // requestAnimationFrame(animate); // no es necesario con setAnimationLoop
    renderer.render(scene, camera);
}
