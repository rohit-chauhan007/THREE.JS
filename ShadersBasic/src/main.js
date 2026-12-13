import './style.css'
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const timer = new THREE.Timer();
const scene = new THREE.Scene();
scene.background = new THREE.Color("rgb(252, 254, 255)");
const geometry = new THREE.PlaneGeometry(1,1,32,32);
// const material = new THREE.MeshBasicMaterial({color:"#00ffff"});

const textureLoader = new THREE.TextureLoader();
  
textureLoader.load("./image.jpg",(texture) => {
   material.uniforms.uTexture.value = texture;
   console.log("texture load");
});
//shaders

import vertexShader from './shader/vertexShader.glsl';
import fragmentShader from './shader/fragmentShader.glsl'

const material  = new THREE.ShaderMaterial({
  vertexShader : vertexShader,
  fragmentShader : fragmentShader,
  uniforms:{
    uTime:{value:1.0},
    uTexture:{value:''},
  },
  side:THREE.DoubleSide,
})
const cube = new THREE.Mesh(geometry,material);
scene.add(cube);

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 3;
const canvas = document.querySelector("#webgl");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.render(scene,camera);

const controls = new OrbitControls(camera,renderer.domElement);

function animate(){
  timer.update();
  const delta = timer.getDelta();
  
  if(material){
    material.uniforms.uTime.value += delta;
  }
  // cube.rotation.x += 0.01,
  // cube.rotation.y += 0.01,


  
  controls.update();
  renderer.render(scene,camera);
  requestAnimationFrame(animate);
};
animate();