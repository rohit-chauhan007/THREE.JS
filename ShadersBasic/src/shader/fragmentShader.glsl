varying vec2 vUv;
uniform float uTime;
uniform sampler2D uTexture;
void main(){
   //float strength = sin(vUv.x * 30.0 + ( uTime * 2.0)) * 1.5 + 1.5;
   vec4 textureColor = texture2D(uTexture,vUv);
   gl_FragColor = vec4(textureColor);
}