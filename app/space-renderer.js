import { Color, MeshBasicMaterial, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import originalScene from '../space/scene.gltf?raw';
import sceneBuffer from '../space/scene.bin?url';

export async function createSpaceScene(host, { paused = false, onError }) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 100);
  const controls = new OrbitControls(camera, renderer.domElement);
  renderer.domElement.style.touchAction = 'pan-y';
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = false;
  // Match the original OrbitControls spin: one orbit every 30 seconds.
  controls.autoRotateSpeed = 2;
  controls.minPolarAngle = 0.9;
  controls.maxPolarAngle = 1.48;
  const materials = new Map();
  let model;
  let frame = 0;
  let previousTime = 0;
  let inView = true;
  let disposed = false;

  function draw() {
    if (!disposed && model) renderer.render(scene, camera);
  }
  function tick(time) {
    frame = 0;
    const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
    previousTime = time;
    controls.update(delta);
    if (!paused && inView && !document.hidden && !disposed) frame = requestAnimationFrame(tick);
  }
  function updateAnimation() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    controls.autoRotate = !paused;
    if (!paused && inView && !document.hidden && !disposed) frame = requestAnimationFrame(tick);
    else draw();
  }
  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    // Preserve room for the outer rings on narrower mobile canvases.
    camera.fov = 2 * Math.atan(Math.tan(17 * Math.PI / 180) * Math.max(1, 1.6 / camera.aspect)) * 180 / Math.PI;
    camera.updateProjectionMatrix();
    draw();
  }
  function reset() {
    // Keep the original figure and planets comfortably inside a compact frame.
    camera.position.set(4, 6.2, 17.5);
    controls.target.set(0, 2.7, 0);
    controls.update(0);
    draw();
  }
  function applyTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const palette = dark
      ? { body: '#a6ad83', eyes: '#f5eedc', planet: '#353426', lines: '#bfc59d', rings: '#858c66', particles: '#827963' }
      : { body: '#747b56', eyes: '#faf7ef', planet: '#e4ddc8', lines: '#727854', rings: '#9a9e7b', particles: '#b8ad93' };
    model?.traverse(object => {
      if (!object.isMesh) return;
      if (object.name.startsWith('Cube_')) { object.visible = false; return; }
      let role = object.name.startsWith('body_') ? (object.material.name === 'Material.001' ? 'body' : 'eyes')
        : object.name.startsWith('waves') ? 'rings'
        : object.name.startsWith('particles') ? 'particles'
        : object.material.name === 'Material.001' ? 'planet' : 'lines';
      // Keep roles stable when the theme changes after replacing source materials.
      role = object.userData.paletteRole ||= role;
      let material = materials.get(role);
      if (!material) {
        material = new MeshBasicMaterial({ side: object.material.side });
        materials.set(role, material);
      }
      material.color = new Color(palette[role]);
      object.material = material;
    });
    draw();
  }
  const resizeObserver = new ResizeObserver(resize);
  const themeObserver = new MutationObserver(applyTheme);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updateAnimation();
  });
  function contextLost(event) {
    event.preventDefault();
    onError?.();
    dispose();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    themeObserver.disconnect();
    visibilityObserver.disconnect();
    document.removeEventListener('visibilitychange', updateAnimation);
    renderer.domElement.removeEventListener('webglcontextlost', contextLost);
    controls.dispose();
    model?.traverse(object => { if (object.isMesh) object.geometry.dispose(); });
    materials.forEach(material => material.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  }

  try {
    const gltf = JSON.parse(originalScene);
    gltf.buffers[0].uri = new URL(sceneBuffer, window.location.href).href;
    const loaded = await new GLTFLoader().parseAsync(JSON.stringify(gltf), '');
    model = loaded.scene;
    scene.add(model);
    const originalMaterials = new Set();
    model.traverse(object => { if (object.isMesh) originalMaterials.add(object.material); });
    applyTheme();
    originalMaterials.forEach(material => material.dispose());
    host.appendChild(renderer.domElement);
    resize();
    reset();
    controls.addEventListener('change', draw);
    resizeObserver.observe(host);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    visibilityObserver.observe(host);
    document.addEventListener('visibilitychange', updateAnimation);
    renderer.domElement.addEventListener('webglcontextlost', contextLost);
    updateAnimation();
    return {
      dispose,
      reset,
      setPaused(value) { paused = value; updateAnimation(); },
      rotate(direction) {
        const offset = camera.position.clone().sub(controls.target);
        offset.applyAxisAngle(camera.up, direction * Math.PI / 12);
        camera.position.copy(controls.target).add(offset);
        controls.update(0);
      },
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
