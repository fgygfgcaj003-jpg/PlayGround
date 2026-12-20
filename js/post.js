// ============================================================
// Постобработка: оптика bodycam, тонмаппинг, зерно, кровь, боль
// ============================================================
import * as THREE from 'three';

export function createPost(renderer) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(Math.max(2, size.x), Math.max(2, size.y), {
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true, stencilBuffer: false,
    type: THREE.HalfFloatType,
  });
  rt.texture.colorSpace = THREE.NoColorSpace;
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mat = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: {
      tDiffuse: { value: rt.texture },
      uTime: { value: 0 }, uDamage: { value: 0 }, uPain: { value: 0 }, uLow: { value: 0 },
      uFlash: { value: 0 }, uLens: { value: 1 }, uFilm: { value: 1 }, uBlur: { value: 0 },
      uRadial: { value: 0 }, uAspect: { value: 1.777 }, uExposure: { value: 1.0 }, uSat: { value: 1.02 },
      uWarm: { value: 1.0 }, uFade: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D tDiffuse;
      uniform float uTime, uDamage, uPain, uLow, uFlash, uLens, uFilm, uBlur, uRadial, uAspect, uExposure, uSat, uWarm, uFade;

      float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
      vec3 sampleScene(vec2 uv){
        vec3 c = texture2D(tDiffuse, uv).rgb;
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec3(0.0);
        return c;
      }
      void main(){
        vec2 uv = vUv;
        vec2 cc = uv - 0.5;
        float r2 = dot(cc * vec2(uAspect * 0.72, 1.0), cc * vec2(uAspect * 0.72, 1.0));
        // оптика action-cam: лёгкая бочка + хроматическая аберрация
        float k = 0.072 * uLens + uPain * 0.02;
        vec2 duv = 0.5 + cc * (1.0 + k * r2 * 1.85);
        vec2 shift = (duv - 0.5) * r2 * (0.010 * uLens + uPain * 0.006);
        vec3 col;
        col.r = sampleScene(duv + shift).r;
        col.g = sampleScene(duv).g;
        col.b = sampleScene(duv - shift).b;
        // мягкость при боли / низком пульсе
        if (uBlur > 0.001) {
          float bl = 0.0035 * uBlur;
          vec3 acc = col * 0.4;
          acc += sampleScene(duv + vec2(bl, 0.0)) * 0.15;
          acc += sampleScene(duv - vec2(bl, 0.0)) * 0.15;
          acc += sampleScene(duv + vec2(0.0, bl)) * 0.15;
          acc += sampleScene(duv - vec2(0.0, bl)) * 0.15;
          col = acc;
        }
        // блики: дешёвый блум по ярким участкам
        vec3 bloom = vec3(0.0);
        for (int i = 0; i < 8; i++) {
          float a = float(i) * 0.785398 + 0.3;
          float rad = 0.011 + 0.007 * float(i % 2);
          vec3 s = sampleScene(duv + vec2(cos(a) * rad / uAspect, sin(a) * rad)).rgb;
          bloom += max(s - vec3(0.62), vec3(0.0));
        }
        bloom /= 8.0;
        col += bloom * vec3(1.0, 0.78, 0.52) * 0.36;
        // экспозиция и тональная компрессия
        col = max(col, vec3(0.0)) * uExposure;
        // тёплый закатный грейд: тёплые света, холодноватые тени
        col = pow(col, vec3(1.03, 1.0, 0.95));
        col = aces(col * 1.06);
        // sRGB
        col = pow(col, vec3(1.0 / 2.2));
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(luma), col, uSat);
        col *= mix(vec3(1.0), vec3(1.04, 1.0, 0.925), uWarm);
        // лёгкий подъём теней в зелёно-оливковый
        col += vec3(0.012, 0.014, 0.006) * (1.0 - luma);
        // контраст
        col = clamp((col - 0.5) * 1.055 + 0.5, 0.0, 1.0);

        // виньетка и закруглённые углы линзы
        float edge = smoothstep(0.17, 0.74, r2);
        col *= 1.0 - edge * (0.34 + 0.2 * uLens);
        vec2 q = abs(uv - 0.5) * 2.0;
        float corner = smoothstep(0.93, 1.0, max(q.x * 0.94 + q.y * 0.2, q.x * 0.2 + q.y * 0.96) * (0.96 + 0.06 * uLens));
        col *= 1.0 - corner * 0.82 * uLens;

        // боль: красноватая кайма и пульсация
        float pulse = 0.72 + 0.28 * sin(uTime * (3.2 + uPain * 5.0));
        float dmgEdge = smoothstep(0.08, 0.6, r2);
        col = mix(col, vec3(0.52, 0.025, 0.012), dmgEdge * clamp(uDamage * 0.72 * pulse + uPain * 0.12, 0.0, 0.86));
        // потеря крови: туннельное зрение, обесцвечивание
        float tunnel = smoothstep(0.04, 0.45, r2 * (1.0 + uLow * 2.2));
        col = mix(col, vec3(dot(col, vec3(0.3, 0.5, 0.2))) * vec3(0.62, 0.56, 0.52), uLow * 0.38);
        col *= 1.0 - tunnel * uLow * 0.86;
        // радиация: зеленоватая рябь по краям
        col += vec3(0.08, 0.16, 0.02) * uRadial * edge * (0.6 + 0.4 * sin(uTime * 9.0 + uv.y * 70.0));

        // плёночное зерно и развёртка
        if (uFilm > 0.01) {
          float g = hash12(gl_FragCoord.xy + vec2(uTime * 61.7, uTime * 37.1)) - 0.5;
          col += g * (0.055 + uLow * 0.04) * uFilm;
          float scan = sin(gl_FragCoord.y * 1.55) * 0.5 + 0.5;
          col *= 1.0 - 0.035 * scan * uFilm;
          // редкие царапины
          float scratch = step(0.9975, hash12(vec2(floor(gl_FragCoord.x / 3.0), floor(uTime * 11.0)))) * 0.05 * uFilm;
          col += scratch;
        }
        col += vec3(1.0, 0.93, 0.8) * uFlash;
        col = mix(col, vec3(0.0), uFade);
        gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }`
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false; scene.add(quad);

  return {
    rt, mat, uniforms: mat.uniforms,
    resize(w, h, pr) {
      const W = Math.max(2, Math.floor(w * pr)), H = Math.max(2, Math.floor(h * pr));
      rt.setSize(W, H);
      mat.uniforms.uAspect.value = w / Math.max(1, h);
    },
    render(scene3d, camera) {
      renderer.setRenderTarget(rt);
      renderer.render(scene3d, camera);
      renderer.setRenderTarget(null);
      renderer.render(scene, cam);
    }
  };
}
