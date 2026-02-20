export class DestShader {
  public uniforms:any = {
    tDiffuse:{value: null},
    mosaic: {value: 1},
    mosaicSize: {value: 20.0},
  };

  public vertexShader: string = /* glsl */ `
    varying vec2 vUv;

    void main(){
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`;

  public fragmentShader: string = /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float mosaic;
    uniform float mosaicSize;

    varying vec2 vUv;

    void main(void) {
      // モザイク
      vec2 uv = vUv;
      uv = mix(uv, floor(uv * mosaicSize) / mosaicSize, mosaic);
      
      vec4 dest = texture2D(tDiffuse, uv);
      gl_FragColor = dest;
    }`;

  constructor() {
  }
}