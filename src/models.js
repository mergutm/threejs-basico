
import * as THREE from 'three';

/**
 * Funciones para crear mallas 3D comunes.
 * Mantener la creación de geometría/material dentro de la fábrica para permitir intercambios fácilmente.
 */

export function createCube(size = 1, color = 0x1565c0) {
    const geometry = new THREE.BoxGeometry(size, size, size);
    const material = new THREE.MeshStandardMaterial({ color });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = 'cube';
    return mesh;
}

export function createSphere(radius = 0.6, widthSegments = 32,
    heightSegments = 32, color = 0xc62828) {
    const geometry = new THREE.SphereGeometry(radius,
        widthSegments, heightSegments);
    const material = new THREE.MeshStandardMaterial(
        { color, metalness: 0.3, roughness: 0.6 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = 'sphere';
    return mesh;
}

//MeshStandardMaterial