import * as THREE from 'three';

export function createPetalsScene(container: HTMLDivElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Petals geometry
  const petalCount = 2000;
  const geometry = new THREE.PlaneGeometry(0.1, 0.1);
  const material = new THREE.MeshBasicMaterial({ 
    color: 0xff4d6d, 
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.6
  });

  const instancedMesh = new THREE.InstancedMesh(geometry, material, petalCount);
  scene.add(instancedMesh);

  const dummy = new THREE.Object3D();
  const petalsData = Array.from({ length: petalCount }, () => ({
    x: (Math.random() - 0.5) * 15,
    y: (Math.random() - 0.5) * 15,
    z: (Math.random() - 0.5) * 15,
    rotation: Math.random() * Math.PI,
    speed: 0.005 + Math.random() * 0.015,
    rotationSpeed: (Math.random() - 0.5) * 0.02
  }));

  function animate(time: number) {
    petalsData.forEach((p, i) => {
      p.y -= p.speed;
      p.rotation += p.rotationSpeed;
      if (p.y < -7.5) p.y = 7.5;
      
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(time * 0.001 * p.rotationSpeed, p.rotation, 0);
      dummy.updateMatrix();
      instancedMesh.setMatrixAt(i, dummy.matrix);
    });
    instancedMesh.instanceMatrix.needsUpdate = true;
    
    camera.position.z -= 0.002;
    if (camera.position.z < 2) camera.position.z = 5;

    renderer.render(scene, camera);
  }

  function dispose() {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  }

  function onResize(w: number, h: number) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  return { animate, dispose, onResize };
}

export function createCandleScene(container: HTMLDivElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.set(0, 0, 5);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Simple Flame shader
  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    uniform float iTime;
    void main() {
      vec2 p = vUv;
      float noise = sin(p.y * 10.0 + iTime * 5.0) * 0.05;
      float d = length(p - vec3(0.5, 0.4 + noise, 0.0).xy);
      float flame = smoothstep(0.3, 0.0, d * (1.0 + p.y * 2.0));
      vec3 col = mix(vec3(1.0, 0.1, 0.0), vec3(1.0, 0.8, 0.2), p.y);
      gl_FragColor = vec4(col, flame);
    }
  `;

  const material = new THREE.ShaderMaterial({
    uniforms: { iTime: { value: 0 } },
    vertexShader,
    fragmentShader,
    transparent: true,
    side: THREE.DoubleSide
  });

  const flame = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.5), material);
  scene.add(flame);

  const light = new THREE.PointLight(0xffaa22, 2, 10);
  light.position.set(0, 0, 1);
  scene.add(light);

  function animate(time: number) {
    material.uniforms.iTime.value = time * 0.001;
    flame.position.y = Math.sin(time * 0.005) * 0.05;
    light.intensity = 1.5 + Math.sin(time * 0.01) * 0.5;
    renderer.render(scene, camera);
  }

  function dispose() {
    flame.geometry.dispose();
    material.dispose();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  }

  function onResize(w: number, h: number) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  return { animate, dispose, onResize };
}

export function createExplosionScene(container: HTMLDivElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 10;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const count = 500;
  const geometry = new THREE.SphereGeometry(0.1, 8, 8);
  const material = new THREE.MeshPhongMaterial({ color: 0xffffff });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  scene.add(mesh);

  const light = new THREE.PointLight(0xff55aa, 5, 20);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x404040));

  const particles = Array.from({ length: count }, () => {
    const phi = Math.random() * Math.PI * 2;
    const costheta = Math.random() * 2 - 1;
    const u = Math.random();
    const theta = Math.acos(costheta);
    const r = Math.pow(u, 1/3);
    
    return {
      vx: r * Math.sin(theta) * Math.cos(phi) * 0.1,
      vy: r * Math.sin(theta) * Math.sin(phi) * 0.1,
      vz: r * Math.cos(theta) * 0.1,
      x: 0, y: 0, z: 0,
      color: new THREE.Color().setHSL(Math.random(), 0.8, 0.5)
    };
  });

  const dummy = new THREE.Object3D();

  function animate(time: number) {
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.z += p.vz;
      
      const dist = Math.sqrt(p.x*p.x + p.y*p.y + p.z*p.z);
      if (dist > 8) {
        p.x = 0; p.y = 0; p.z = 0;
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, p.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    
    scene.rotation.y += 0.005;
    renderer.render(scene, camera);
  }

  function dispose() {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  }

  function onResize(w: number, h: number) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  return { animate, dispose, onResize };
}

export function createBookScene(container: HTMLDivElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const geometry = new THREE.BoxGeometry(2, 2.8, 0.2);
  const material = new THREE.MeshStandardMaterial({ color: 0xf5f2ed, roughness: 0.8 });
  const book = new THREE.Mesh(geometry, material);
  scene.add(book);

  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(5, 5, 5);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x404040, 2));

  function animate(time: number) {
    book.rotation.y = Math.sin(time * 0.001) * 0.5;
    book.position.y = Math.sin(time * 0.002) * 0.1;
    renderer.render(scene, camera);
  }

  function dispose() {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  }

  function onResize(w: number, h: number) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  return { animate, dispose, onResize };
}

export function createGlobeScene(container: HTMLDivElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 8;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const geometry = new THREE.IcosahedronGeometry(3, 15);
  const material = new THREE.PointsMaterial({ 
    color: 0x4dabf7, 
    size: 0.05,
    transparent: true,
    opacity: 0.8
  });
  const globe = new THREE.Points(geometry, material);
  scene.add(globe);

  // Stars
  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for(let i=0; i<1000; i++) {
    starPos.push((Math.random()-0.5)*50, (Math.random()-0.5)*50, (Math.random()-0.5)*50);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.02 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  function animate(time: number) {
    globe.rotation.y += 0.002;
    stars.rotation.y += 0.0005;
    renderer.render(scene, camera);
  }

  function dispose() {
    geometry.dispose();
    starGeo.dispose();
    material.dispose();
    starMat.dispose();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  }

  function onResize(w: number, h: number) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  return { animate, dispose, onResize };
}

export function createHeartScene(container: HTMLDivElement) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const x = 0, y = 0;
  const heartShape = new THREE.Shape();
  heartShape.moveTo( x + 5, y + 5 );
  heartShape.bezierCurveTo( x + 5, y + 5, x + 4, y, x, y );
  heartShape.bezierCurveTo( x - 6, y, x - 6, y + 7, x - 6, y + 7 );
  heartShape.bezierCurveTo( x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19 );
  heartShape.bezierCurveTo( x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7 );
  heartShape.bezierCurveTo( x + 16, y + 7, x + 16, y, x + 10, y );
  heartShape.bezierCurveTo( x + 7, y, x + 5, y + 5, x + 5, y + 5 );

  const extrudeSettings = { depth: 2, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 1, bevelThickness: 1 };
  const geometry = new THREE.ExtrudeGeometry( heartShape, extrudeSettings );
  geometry.center();
  geometry.scale(0.1, 0.1, 0.1);
  geometry.rotateZ(Math.PI);

  const material = new THREE.MeshPhysicalMaterial({
    color: 0xff0044,
    metalness: 0.9,
    roughness: 0.1,
    iridescence: 1.0,
    iridescenceIOR: 1.3,
  });

  const heart = new THREE.Mesh(geometry, material);
  scene.add(heart);

  const pointLight = new THREE.PointLight(0xffffff, 20);
  pointLight.position.set(5, 5, 5);
  scene.add(pointLight);
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));

  function animate(time: number) {
    const s = 1 + Math.sin(time * 0.005) * 0.1;
    heart.scale.set(s, s, s);
    heart.rotation.y += 0.01;
    renderer.render(scene, camera);
  }

  function dispose() {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  }

  function onResize(w: number, h: number) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  return { animate, dispose, onResize };
}
