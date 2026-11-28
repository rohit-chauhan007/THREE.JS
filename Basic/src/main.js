import './style.css'

import * as THREE from 'three'

//scene 
const scene = new THREE.Scene();

//3-D object - mesh (geometry,material);
//geomatry
const geometry = new THREE.BoxGeometry(1,1,1);
//material 
const material = new THREE.MeshBasicMaterial({color:0xff0000});
//mesh 
const cube = new THREE.Mesh(geometry,material);
scene.add(cube);


//Camera 
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100);
//render(projector);
camera.position.z=3;
const canvas = document.querySelector("#webgl");
const renderer = new THREE.WebGLRenderer({canvas:canvas});
renderer.setSize(window.innerWidth,window.innerHeight);

renderer.render(scene,camera);
