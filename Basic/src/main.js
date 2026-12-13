import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import GUI from 'lil-gui'
import { color } from 'three/src/nodes/tsl/TSLCore.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
// import { float } from 'three/src/nodes/tsl/TSLCore.js';

const timer = new THREE.Timer();
const gui = new GUI();
//textures 
const textureLoader = new THREE.TextureLoader();
const matcapImage = textureLoader.load(
'./image.png',(()=>{
     console.log("texture Loaded");
}),(() =>{
    console.log("proccess");
}),
(() => {
    console.log("error");
}));

// matcapImage.colorSpace = THREE.NoColorSpace;
// //scene 
// const timer = new THREE.Timer();
const scene = new THREE.Scene();
scene.background = new THREE.Color("#3d3e3d");
//resize
const size = {
    width: window.innerWidth,
    height: window.innerHeight,
}

//light 

//color
const property = {
    color : "#00ff00"
}


//lighting
const ambientLight = new THREE.AmbientLight("#ffffff",0.5);
scene.add(ambientLight);
/*
const directionalLight = new THREE.DirectionalLight("#ffffff",2);
directionalLight.position.set(-2,0,0);
scene.add(directionalLight);
const directionalLightHelper  = new THREE.DirectionalLightHelper(directionalLight);
scene.add(directionalLightHelper);


const directionalLightFolder  = gui.addFolder("position");
directionalLightFolder.add(directionalLight.position,'x').min(-3).max(3).name("lightposition x");
directionalLightFolder.add(directionalLight.position,'y').min(-3).max(3).name("lightposition y");
directionalLightFolder.add(directionalLight.position,'z').min(-3).max(3).name("lightposition z");*/

const pointLight = new THREE.PointLight("#00ff00",2,10);
pointLight.position.set(2,2,2);
scene.add(pointLight);
// const pointLightHelper = new THREE.PointLightHelper(pointLight);
// scene.add(pointLightHelper);

// const pointLightRotationFolder  = gui.addFolder("pointLightRotation");
// pointLightRotationFolder.add(pointLight.rotation,'x').min(-3).max(3).name("lightrotation x");
// pointLightRotationFolder.add(pointLight.rotation,'y').min(-3).max(3).name("lightrotation y");
// pointLightRotationFolder.add(pointLight.rotation,'z').min(-3).max(3).name("lightrotation z");
// const pointLightFolder  = gui.addFolder("position");
// pointLightFolder.add(pointLight.position,'x').min(-3).max(3).name("lightposition x");
// pointLightFolder.add(pointLight.position,'y').min(-3).max(3).name("lightposition y");
// pointLightFolder.add(pointLight.position,'z').min(-3).max(3).name("lightposition z");
// //3-D object - mesh (geometry,material);

//envirmental map;
const hdrLoader = new HDRLoader();
hdrLoader.load("./envMap.hdr",(envMap) =>{
    envMap.mapping =  THREE.EquirectangularReflectionMapping;
    scene.environment = envMap;
    // scene.background = envMap;
});
//geomatry 
const geometry = new THREE.BoxGeometry(1,1,1);
// const geometry = new THREE.SphereGeometry( 15, 32, 16 );
//custom geometry 
// const geometry = new THREE.BufferGeometry();
// const count = 50;

// const positionArray = new Float32Array(count*3*3);
// for (let i = 0; i < count*3*3; i++){
//     positionArray[i] = (Math.random() - 0.5) * 4;
// };
// geometry.setAttribute("position",new THREE.BufferAttribute(positionArray,3))
// //material 
// const material = new THREE.MeshStandardMaterial({
// color:"rgb(255, 6, 6)",
//   roughness:0.1,
//   metalness:0.9,
// });

// //mesh 
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);



// //Camera 
const camera = new THREE.PerspectiveCamera(
    60,
    size.width / size.height,
    0.1,
    100);
// //render(projector);
camera.position.z = 3;


// gui contorls
// gui.add(cube.position,'x').min(-3).max(3).name("position x");
// gui.add(cube.position,'y').min(-3).max(3).name("position y");
// gui.add(cube.position,'z').min(-3).max(3).name("position z");



//gui folder
const positonFolder  = gui.addFolder("position");
positonFolder.add(cube.position,'x').min(-3).max(3).name("position x");
positonFolder.add(cube.position,'y').min(-3).max(3).name("position y");
positonFolder.add(cube.position,'z').min(-3).max(3).name("position z");

const rotationFolder  = gui.addFolder("rotation");
rotationFolder.add(cube.rotation,'x').min(-3).max(3).name("rotation x");
rotationFolder.add(cube.rotation,'y').min(-3).max(3).name("rotation y");
rotationFolder.add(cube.rotation,'z').min(-3).max(3).name("rotation z");
gui.add(cube,"visible");
gui.add(material,'wireframe');

//ligh folder
// const lightFolder = gui.addFolder("light");
// lightFolder.add(light.position,"x").min(-3).max(3).step(0.1).name("position x");
// lightFolder.add(light.position,"y").min(-3).max(3).name("position y");
// lightFolder.add(light.position,"z").min(-3).max(3).name("position z");



gui.addColor(property,"color").onChange(() => {
   material.color.set(property.color);
});


camera.lookAt(0, 0, 0);
const canvas = document.querySelector("#webgl");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(size.width, size.height);

// //orbitcotrol
const controls = new OrbitControls(camera, renderer.domElement);
controls.dampingFactor = 1;
window.addEventListener("resize", () => {
    size.width = window.innerWidth;
    size.height = window.innerHeight;
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();

    renderer.setSize(size.width, size.height);
});




function animate() {
    timer.update();
    const delta = timer.getDelta();
    // cube.rotation.x += delta * 1;
    // cube.rotation.y += delta * 1;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
};
animate();

