import * as THREE from 'three';
import { OrbitControls } from 'jsm/controls/OrbitControls.js';

// Creating Renderer:

const w = window.innerWidth;
const h = window.innerHeight;
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(w, h)
document.body.appendChild(renderer.domElement);

// Creating Scene:

const scene = new THREE.Scene()

// Creating Meshes:

const RED = new THREE.MeshBasicMaterial({color: 0xFC4C4C});
const ORANGE = new THREE.MeshBasicMaterial({color: 0xFCB34C});
const BLUE = new THREE.MeshBasicMaterial({color: 0x4C87FC});
const GREEN = new THREE.MeshBasicMaterial({color: 0x8EED5A});
const YELLOW = new THREE.MeshBasicMaterial({color: 0xFAE869});
const WHITE = new THREE.MeshBasicMaterial({color: 0xF2EBEB});

const cubeGeometry = new THREE.BoxGeometry(1.9, 1.9, 1.9);
const cubeMaterial = new THREE.MeshStandardMaterial({color: 0xffffff});

const cubes = [];
for (var x = -1; x <= 1; x += 2) {
    for (var y = -1; y <= 1; y += 2) {
        for (var z = -1; z <= 1; z += 2) {
            const cubeMesh = new THREE.Mesh(cubeGeometry, [RED, ORANGE, BLUE, GREEN, YELLOW, WHITE]);
            cubeMesh.position.set(x, y, z);
            cubes.push(cubeMesh);
            scene.add(cubeMesh);
        }
    }
}


// Creating Camera:

const fov = 75;
const aspect = w / h;
const near = 0.1;
const far = 20;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 10;

// Creating Controls:

const controls = new OrbitControls(camera, renderer.domElement);

// Creating Light:

const Light = new THREE.HemisphereLight(0xffffff, 0x000000);
scene.add(Light);

// Creating Animation Loop:

const ROTATION_RATE = 0.78539816339;

let key = '';
document.addEventListener('keydown', (event) => {
    key = event.key;
})

function rotateCube(axis, direction) {
    const pivotGroup = new THREE.Group();
        switch(axis) {
            case 'U':
                cubes.forEach(cube => {
                    if (cube.position.y > 0) {
                        pivotGroup.add(cube);
                    }
                });
                pivotGroup.rotation.y += ROTATION_RATE * direction;
                break;
            case 'D':
                cubes.forEach(cube => {
                    if (cube.position.y < 0) {
                        pivotGroup.add(cube);
                    }
                });
                pivotGroup.rotation.y += ROTATION_RATE * direction;
                break;
            case 'L':
                cubes.forEach(cube => {
                    if (cube.position.x < 0) {
                        pivotGroup.add(cube);
                    }
                });
                pivotGroup.rotation.x += ROTATION_RATE * direction;
                break;
            case 'R':
                cubes.forEach(cube => {
                    if (cube.position.x > 0) {
                        pivotGroup.add(cube);
                    }
                });
                pivotGroup.rotation.x += ROTATION_RATE * direction;
                break;
            case 'F':
                cubes.forEach(cube => {
                    if (cube.position.z > 0) {
                        pivotGroup.add(cube);
                    }
                });
                pivotGroup.rotation.z += ROTATION_RATE * direction;
                break;
            case 'B':
                cubes.forEach(cube => {
                    if (cube.position.z < 0) {
                        pivotGroup.add(cube);
                    }
                });
                pivotGroup.rotation.z += ROTATION_RATE * direction;
                break;
        }
        
}

function animate() {
    requestAnimationFrame(animate);

    switch (key) {
        case 'i': 
            rotateCube('U', 1);
            break;
        case 'u': 
            rotateCube('U', -1);
            break;
        case 'k': 
            rotateCube('D', 1);
            break;
        case 'j': 
            rotateCube('D', -1);
            break;
        case 'r': 
            rotateCube('R', 1);
            break;
        case 'e': 
            rotateCube('R', -1);
            break;
        case 'f': 
            rotateCube('L', 1);
            break;
        case 'd': 
            rotateCube('L', -1);
            break;
        case 'm': 
            rotateCube('F', 1);
            break;
        case ',': 
            rotateCube('F', -1);
            break;
        case 'v': 
            rotateCube('B', 1);
            break;
        case 'c': 
            rotateCube('B', -1);
            break;
    }

    cubes.forEach(cube => {
        cube.parent.updateWorldMatrix(true, false);
        scene.attach(cube);
    });

    renderer.render(scene, camera);
    key = '';
}

animate();
