uniform float uTime;
varying vec2 vUv;
void main(){
    vec3 newPosition = position;
    //newPosition.z += cos(newPosition.x * 3.0 + uTime) * 3.0 ; 
    vec2 newUv = uv - 0.5;
    float dist = distance(uv,vec2(0.0));
    newPosition.z = sin(dist * 20.0 + uTime);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition,1.0);
    vUv = newUv;
}