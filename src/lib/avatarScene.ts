import * as THREE from "three";
import { createGuideCharacter } from "./guideCharacter";

export type AvatarControls = { paused: boolean; speaking: number; greeting: number };

export function mountAvatar(canvas: HTMLCanvasElement, controls: { current: AvatarControls }, ready: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1.35, 1.35, 1.65, -1.65, 0.1, 30);
  camera.position.set(0, 0.1, 8);
  camera.lookAt(0, 0.1, 0);
  scene.add(new THREE.HemisphereLight(0xfff5e8, 0x8b8d92, 1.8));
  const key = new THREE.DirectionalLight(0xffe9d6, 2.4);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe8efff, 1);
  fill.position.set(3, 1, 2);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.2);
  rim.position.set(1, 2, -3);
  scene.add(rim);
  const portrait = createGuideCharacter();
  scene.add(portrait.root);
  let lastFrame = 0;
  let lastPose = 0;
  let alive = true;
  let visible = true;
  let gazeX = -0.04;
  let gazeY = 0;
  let headYaw = 0;
  let headPitch = 0;
  let speechUntil = 0;
  let waveUntil = 0;
  let previousSpeaking = controls.current.speaking;
  let previousGreeting = controls.current.greeting;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isStill = () => reducedMotion.matches || controls.current.paused;

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setSize(Math.round(width * ratio), Math.round(height * ratio), false);
    const halfWidth = 1.65 * width / height;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.updateProjectionMatrix();
  };
  const pose = (time: number) => {
    const still = isStill();
    const t = still ? 0 : time / 1000;
    portrait.root.position.y = portrait.baseY + (still ? 0 : Math.sin(t * 1.3) * 0.032);
    portrait.root.rotation.z = still ? 0 : Math.sin(t * 0.65) * 0.008;
    portrait.root.rotation.y = -0.10 + (still ? 0 : Math.sin(t * 0.4) * 0.03);
    headYaw = still ? 0 : THREE.MathUtils.lerp(headYaw, gazeX, 0.07);
    headPitch = still ? 0 : THREE.MathUtils.lerp(headPitch, gazeY, 0.07);
    portrait.head.rotation.y = headYaw;
    portrait.head.rotation.x = headPitch + (!still && time < speechUntil ? Math.sin(t * 4.5) * 0.014 : 0);
    const blinkPhase = t % 5.1;
    const blink = !still && blinkPhase > 4.86 ? 1 - Math.sin((blinkPhase - 4.86) / 0.24 * Math.PI) * 0.94 : 1;
    portrait.eyes.forEach((eye) => { eye.scale.y = blink; });
    portrait.arm.visible = !still && time < waveUntil;
    portrait.arm.rotation.z = !still && time < waveUntil ? 2.65 + Math.sin(t * 7) * 0.14 : 0.12;
    portrait.arm.rotation.x = !still && time < waveUntil ? -0.2 : 0;
    if (time - lastPose > 220 || still) {
      canvas.dataset.pose = [portrait.root.position.y, portrait.head.rotation.x, portrait.head.rotation.y, portrait.arm.rotation.z].map((n) => n.toFixed(3)).join(",");
      canvas.dataset.motion = still ? "still" : "animated";
      lastPose = time;
    }
    renderer.render(scene, camera);
  };
  const render = (time: number) => {
    if (!alive || !visible || document.hidden) return;
    if (controls.current.speaking !== previousSpeaking) {
      previousSpeaking = controls.current.speaking;
      speechUntil = time + 1700;
    }
    if (controls.current.greeting !== previousGreeting) {
      previousGreeting = controls.current.greeting;
      waveUntil = time + 1700;
    }
    if (time - lastFrame < 32 && !isStill()) return;
    lastFrame = time;
    pose(time);
    if (isStill()) renderer.setAnimationLoop(null);
  };
  const resume = () => {
    if (!alive) return;
    if (isStill()) { pose(0); renderer.setAnimationLoop(null); }
    else if (!document.hidden && visible) renderer.setAnimationLoop(render);
    else renderer.setAnimationLoop(null);
  };
  const pointer = (event: PointerEvent) => {
    if (isStill() || event.pointerType === "touch") return;
    const rect = canvas.getBoundingClientRect();
    gazeX = THREE.MathUtils.clamp((event.clientX - rect.left - rect.width / 2) / window.innerWidth, -1, 1) * 0.16;
    gazeY = THREE.MathUtils.clamp((event.clientY - rect.top - rect.height / 2) / window.innerHeight, -1, 1) * 0.07;
  };
  const observer = new ResizeObserver(() => { resize(); pose(performance.now()); });
  observer.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; resume(); });
  intersection.observe(canvas);
  const lost = (event: Event) => { event.preventDefault(); renderer.setAnimationLoop(null); canvas.dataset.renderer = "restoring"; };
  const restored = () => { canvas.dataset.renderer = "webgl"; resize(); resume(); };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);
  window.addEventListener("pointermove", pointer, { passive: true });
  document.addEventListener("visibilitychange", resume);
  reducedMotion.addEventListener("change", resume);
  resize();
  pose(0);
  canvas.dataset.renderer = "webgl";
  canvas.dataset.style = "soft-toy";
  canvas.dataset.parts = String(portrait.meshCount);
  delete canvas.dataset.voxels;
  ready();
  resume();
  return {
    update: resume,
    dispose: () => {
      alive = false;
      renderer.setAnimationLoop(null);
      observer.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", resume);
      reducedMotion.removeEventListener("change", resume);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        if (object instanceof THREE.InstancedMesh) object.dispose();
        geometries.add(object.geometry);
        (Array.isArray(object.material) ? object.material : [object.material]).forEach((material) => materials.add(material));
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
