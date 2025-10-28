import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

/**
 * Carga un modelo GLB usando GLTFLoader.
 * Retorna una Promesa que resuelve con el objeto 3D listo para usar.
 */
export async function loadGLTFModel(path, options = {}) {
    const { sceneScale = 1, position = [0, 0, 0] } = options;

    return new Promise((resolve, reject) => {
        const loader = new GLTFLoader();
        loader.load(
            path,
            (gltf) => {
                const model = gltf.scene;
                model.scale.set(sceneScale, sceneScale, sceneScale);
                model.position.set(...position);
                model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                        if (child.material) {
                            child.material.side = THREE.DoubleSide;
                        }
                    }
                });
                resolve(model);
            },
            (xhr) => {
                console.log(`Loading model: ${(xhr.loaded / xhr.total * 100).toFixed(1)}%`);
            },
            (error) => reject(error)
        );
    });
}
