import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import GUI from 'lil-gui'

const textureLoader = new THREE.TextureLoader();
const diffTexture = textureLoader.load("./white_stucco_diff_4k.jpg");
const dispTexture = textureLoader.load("./white_stucco_disp_4k.png");
const rockTexture = textureLoader.load("./rock.jpg");
const matCap = textureLoader.load("./image.png");


rockTexture.colorSpace =  THREE.SRGBColorSpace


const gui =new GUI();
const scene = new THREE.Scene();

const ambientLight = new THREE.AmbientLight("#ffffff",0.5);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight("#ffffff",2);
directionalLight.position.set(2,2,2);
const directionLightHelper = new THREE.DirectionalLightHelper(directionalLight);
scene.add(directionalLight);
scene.add(directionLightHelper);

//light position folder
const lightPositionFolder = gui.addFolder("light position");
lightPositionFolder.add(directionalLight.position,"x").min(-3).max(3).name("directionLight Position x");
lightPositionFolder.add(directionalLight.position,"y").min(-3).max(3).name("directionLight Position y")
lightPositionFolder.add(directionalLight.position,"z").min(-3).max(3).name("directionLight Position z")


textureLoader.load(
  "./backgroun.jpg",
  (bgTexture) => {
    bgTexture.colorSpace = THREE.SRGBColorSpace;
    scene.background = bgTexture;
  },
  undefined,
  () => console.error("Could not load background.jpg")
);
scene.fog = new THREE.Fog(
  "#6f6c6c",
  2,
  8
)
const geometry = new THREE.SphereGeometry(0.6, 32, 16);
const material = new THREE.MeshMatcapMaterial({color:"#ffffff",
matcap:diffTexture,
roughness:0.1,

  
});

const ball = new THREE.Mesh(geometry,material);

scene.add(ball);
ball.position.set(0,0.6,0);

const groundGeometry = new THREE.PlaneGeometry(6,12);
const groundMaterial = new THREE.MeshStandardMaterial({color:"#ffffff",
    // map:diffTexture,
    // normalMap:dispTexture,
   
    roughness:0.8,
});
const ground = new THREE.Mesh(groundGeometry,groundMaterial);
// scene.add(ground);
ground.rotation.x = -Math.PI /2.2;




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

renderer.shadowMap.enabled = true;
directionalLight.castShadow = true;
ball.castShadow = true;
ground.receiveShadow = true;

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