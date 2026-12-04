import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import GUI from 'lil-gui'

const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load("./white_stucco_diff_4k.jpg")

const gui =new GUI();
const scene = new THREE.Scene();
scene.background = new THREE.Color("#6d6c6c")
const geometry = new THREE.SphereGeometry(0.6, 32, 16);
const material = new THREE.MeshBasicMaterial({color:"#00ff00"});
const ball = new THREE.Mesh(geometry,material);
scene.add(ball);
ball.position.set(0,0.6,0);

const groundGeometry = new THREE.PlaneGeometry(6,12);
const groundMaterial = new THREE.MeshBasicMaterial({color:"#ffffff",
    map:texture
});
const ground = new THREE.Mesh(groundGeometry,groundMaterial);
scene.add(ground);
ground.rotation.x = -Math.PI /2.1;

const camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);
camera.position.z = 3;





const groundRotation = gui.addFolder(" ground rotation");
groundRotation.add(ground.rotation,"x").min(-3).max(3).step(0.1).name("rotation x");
groundRotation.add(ground.rotation,"y").min(-3).max(3).step(0.1).name("rotation y");
groundRotation.add(ground.rotation,"z").min(-3).max(3).step(0.1).name("rotation z");

const groundPosition = gui.addFolder(" ground rotation");
groundPosition.add(ground.position,"x").min(-3).max(3).step(0.1).name("position x");
groundPosition.add(ground.position,"y").min(-3).max(3).step(0.1).name("position y");
groundPosition.add(ground.position,"z").min(-3).max(3).step(0.1).name("position z");

const positionFolder = gui.addFolder("position");
positionFolder.add(ball.position,"x").min(-3).max(3).step(0.1).name("position x");
positionFolder.add(ball.position,"y").min(-3).max(3).step(0.1).name("position y");
positionFolder.add(ball.position,"z").min(-3).max(3).step(0.1).name("position z");


const canvas = document.querySelector("#webgl");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.render(scene,camera);

const controls = new OrbitControls(camera, renderer.domElement);
controls.dampingFactor = 1;
function animate() {
    // timer.update();
    // const delta = timer.getDelta();
    // cube.rotation.x += delta * 1;
    // cube.rotation.y += delta * 1;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
};
animate();