import './style.css'
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const scene = new THREE.Scene();
const geometry = new THREE.PlaneGeometry(1,1,8,8);
// const material = new THREE.MeshBasicMaterial({color:"#00ffff"});

//shaders
const vertex = `
void main(){
    vec3 newPosition = position;
    newPosition.x += newPosition.x ; 
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition,1.0);
}`;
const fragment = `
void main(){
   gl_FragColor = vec4(1.0,0.0,0.0,1.0);
}`;

const material  = new THREE.ShaderMaterial({
  vertexShader : vertex,
  fragmentShader : fragment,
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
  
  // cube.rotation.x += 0.01,
  // cube.rotation.y += 0.01,
  controls.update();
  renderer.render(scene,camera);
  requestAnimationFrame(animate);
};
animate();