import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import GUI from 'lil-gui'

const textureLoader = new THREE.TextureLoader();
const diffTexture = textureLoader.load("./white_stucco_diff_4k.jpg");
const dispTexture = textureLoader.load("./white_stucco_disp_4k.png");
const rockTexture = textureLoader.load("./rock.jpg");
const matCap = textureLoader.load("./image.png");

const timer = new THREE.Timer();

rockTexture.colorSpace =  THREE.SRGBColorSpace


const gui =new GUI();
const scene = new THREE.Scene();

const ambientLight = new THREE.AmbientLight("#ffffff",0.5);
scene.add(ambientLight);
// const directionalLight = new THREE.DirectionalLight("#ffffff",2);
// directionalLight.position.set(2,2,2);
// const directionLightHelper = new THREE.DirectionalLightHelper(directionalLight);
// scene.add(directionalLight);
// scene.add(directionLightHelper);

//light position folder
/*
const lightPositionFolder = gui.addFolder("light position");
lightPositionFolder.add(directionalLight.position,"x").min(-3).max(3).name("directionLight Position x");
lightPositionFolder.add(directionalLight.position,"y").min(-3).max(3).name("directionLight Position y")
lightPositionFolder.add(directionalLight.position,"z").min(-3).max(3).name("directionLight Position z")*/


// textureLoader.load(
//   "./image.png",
//   (bgTexture) => {
//     bgTexture.colorSpace = THREE.SRGBColorSpace;
//     scene.background = bgTexture;
//   },
//   undefined,
//   () => console.error("Could not load background.jpg")
// );
// scene.fog = new THREE.Fog(
//   "#6f6c6c",
//   2,
//   8
// )

//envirmental map;
const hdrLoader = new HDRLoader();
hdrLoader.load("./envMap.hdr",(envMap) => {
  envMap.mapping =  THREE.EquirectangularReflectionMapping;
  scene.environment = envMap;
  scene.background = envMap;
})

const gltfLoader = new GLTFLoader();

// gltfLoader.load(
//   '/moon.glb',
//   (gltf) => {
//     scene.add(gltf.scene)
//     scene.colorSpace = new THREE.SRGBColorSpace;
//     console.log('Model loaded')
//   },
//   (progress) => {
//     console.log('Loading model...')
//   },
//   (error) => {
//     console.error('Model failed to load:', error)
//   }
// )

//envirmental map


const danceBtn = document.querySelector("#dance");
const deathBtn = document.querySelector("#death");
const runningBtn  = document.querySelector("#running");
const WalkJumpBtn = document.querySelector("#WalkJump");
const jumpbtn = document.querySelector("#jump");
const pauseBtn  =  document.querySelector("#pause");


console.log(danceBtn,deathBtn,runningBtn,WalkJumpBtn,jumpbtn);
let mixer;

gltfLoader.load("/model.glb",(gltf) => {
  const  model = gltf.scene;
  scene.add(model);
  console.log(gltf.animations);
   model.position.set(0,-0.72,0);
   model.scale.set(0.5,0.3,0.5);
   //model scaling gui folder
const modelpositionFolder = gui.addFolder("model position");
modelpositionFolder.add(model.position,"x").min(-3).max(3).name("position x");
modelpositionFolder.add(model.position,"y").min(-3).max(3).name("position y");
modelpositionFolder.add(model.position,"z").min(-3).max(3).name("position z");
   //model scaling gui folder
const modelScaleFolder = gui.addFolder("model scale");
modelScaleFolder.add(model.scale,"x").min(-3).max(3).name("scale x");
modelScaleFolder.add(model.scale,"y").min(-3).max(3).name("scale y");
modelScaleFolder.add(model.scale,"z").min(-3).max(3).name("scale z");
   danceBtn.addEventListener("click",()=>{
      if(gltf.animations && gltf.animations.length){
    console.log("action")
    
    mixer = new THREE.AnimationMixer(model);
    const action  = mixer.clipAction(gltf.animations[0]);
    action.play();

  }
   });
   deathBtn.addEventListener("click",()=>{
      if(gltf.animations && gltf.animations.length){
    console.log("action")
    
    mixer = new THREE.AnimationMixer(model);
    const action  = mixer.clipAction(gltf.animations[1]);
    action.play();

  }
   });
    runningBtn.addEventListener("click",()=>{
      if(gltf.animations && gltf.animations.length){
    console.log("action")
    
    mixer = new THREE.AnimationMixer(model);
    const action  = mixer.clipAction(gltf.animations[6]);
    action.play();

  }
   });
    WalkJumpBtn.addEventListener("click",()=>{
      if(gltf.animations && gltf.animations.length){
    console.log("action")
    
    mixer = new THREE.AnimationMixer(model);
    const action  = mixer.clipAction(gltf.animations[11]);
    action.play();

  }
   });
    jumpbtn.addEventListener("click",()=>{
      if(gltf.animations && gltf.animations.length){
    console.log("action")
    
    mixer = new THREE.AnimationMixer(model);
    const action  = mixer.clipAction(gltf.animations[3]);
    action.play();

  }
   });
    pauseBtn.addEventListener("click",()=>{
      if(gltf.animations && gltf.animations.length){
    console.log("action")
    
    mixer = new THREE.AnimationMixer(model);
    // action.paused();

  }
   });
      
  if(gltf.animations && gltf.animations.length){
    console.log("lenght found")
  };

     console.log("Model loaded");
 
},(progress)=>{
  console.log("model proccessing...",progress);
},(error)=>{
console.log("model error.",error);
})


const geometry = new THREE.SphereGeometry(0.6, 32, 16);
const material = new THREE.MeshMatcapMaterial({color:"#ffffff",
matcap:diffTexture,


});

const ball = new THREE.Mesh(geometry,material);

// scene.add(ball);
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
    60,
    window.innerWidth / window.innerHeight,
    0.01,
    1000
);
camera.position.set(0,0,3);
const cameraPositionFolder = gui.addFolder("camera positio");
cameraPositionFolder.add(camera.position,"x").step(0.1).min(-3).max(3).name("cameraPosition x");
cameraPositionFolder.add(camera.position,"y").step(0.1).min(-3).max(3).name("cameraPosition y");
cameraPositionFolder.add(camera.position,"z").step(0.1).min(-3).max(3).name("cameraPosition z");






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

// renderer.shadowMap.enabled = true;
// directionalLight.castShadow = true;
// ball.castShadow = true;
// ground.receiveShadow = true;

const controls = new OrbitControls(camera, renderer.domElement);
controls.dampingFactor = 1;
function animate() {
    timer.update();
    const delta = timer.getDelta();
    if( mixer){
      mixer.update(delta);
    }
    // cube.rotation.x += delta * 1;
    // cube.rotation.y += delta * 1;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
};
animate();