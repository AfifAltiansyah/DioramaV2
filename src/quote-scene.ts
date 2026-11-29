import {
  AdditiveBlending, BufferAttribute, BufferGeometry, DynamicDrawUsage,
  Group, LineBasicMaterial, LineSegments, OrthographicCamera, Points,
  PointsMaterial, Scene, SRGBColorSpace, WebGLRenderer
} from 'three';

interface Particle {
  x: number;
  y: number;
  z: number;
  phase: number;
  drift: number;
  depth: number;
}

interface MovedParticle {
  x: number;
  y: number;
  z: number;
  depth: number;
}

export function initQuoteThreeScene(section: HTMLElement): void {

  const orb = section.querySelector('.quote-depth-orb') || document.createElement('div');
  orb.classList.add('quote-depth-orb');
  orb.setAttribute('aria-hidden', 'true');
  if (!orb.parentElement) section.prepend(orb);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.className = 'quote-particles';
  canvas.setAttribute('aria-hidden', 'true');

  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch (error) {
    // The decorative CSS orb remains as a fallback when WebGL is unavailable.
    return;
  }

  section.prepend(canvas);
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  let width = 1, height = 1, progress = 0, visible = false;
  const camera = new OrthographicCamera(-.5, .5, .5, -.5, .1, 500);
  camera.position.z = 240;
  const field = new Group();
  scene.add(field);

  const pointGeometry = new BufferGeometry();
  const pointMaterial = new PointsMaterial({
    color: 0xD7B65A,
    size: 2.15,
    transparent: true,
    opacity: .76,
    depthWrite: false,
    blending: AdditiveBlending,
    sizeAttenuation: false
  });
  const points = new Points(pointGeometry, pointMaterial);
  field.add(points);

  const lineGeometry = new BufferGeometry();
  const lineMaterial = new LineBasicMaterial({
    color: 0xffffff,
    vertexColors: true,
    transparent: true,
    opacity: .38,
    depthWrite: false,
    blending: AdditiveBlending
  });
  const links = new LineSegments(lineGeometry, lineMaterial);
  field.add(links);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let particles: Particle[] = [];
  let pointPositions = new Float32Array(0);
  let linkPositions = new Float32Array(0);
  let linkColors = new Float32Array(0);
  let maxLinks = 0;

  const makeParticles = () => {
    const count = Math.max(42, Math.min(92, Math.round(width * height / 18000)));
    particles = Array.from({ length: count }, () => ({
      x: (Math.random() - .5) * width,
      y: (Math.random() - .5) * height,
      z: -Math.random() * 100,
      phase: Math.random() * Math.PI * 2,
      drift: 2 + Math.random() * 7,
      depth: .35 + Math.random() * .65
    }));
    pointPositions = new Float32Array(count * 3);
    pointGeometry.setAttribute('position', new BufferAttribute(pointPositions, 3).setUsage(DynamicDrawUsage));
    maxLinks = count * (count - 1) / 2;
    linkPositions = new Float32Array(maxLinks * 6);
    linkColors = new Float32Array(maxLinks * 6);
    lineGeometry.setAttribute('position', new BufferAttribute(linkPositions, 3).setUsage(DynamicDrawUsage));
    lineGeometry.setAttribute('color', new BufferAttribute(linkColors, 3).setUsage(DynamicDrawUsage));
  };

  const resize = () => {
    const rect = section.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.left = -width / 2;
    camera.right = width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();
    makeParticles();
    render(performance.now(), true);
  };

  const updateProgress = () => {
    const rect = section.getBoundingClientRect();
    progress = Math.max(-1, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height) * 2 - 1));
  };

  const render = (time = performance.now(), staticFrame = false) => {
    if (!particles.length) return;
    field.rotation.y += ((pointer.x * .11) - field.rotation.y) * .08;
    field.rotation.x += ((-pointer.y * .08 + progress * .045) - field.rotation.x) * .08;
    const shiftX = pointer.x * 17 + progress * 8;
    const shiftY = -pointer.y * 13 - progress * 11;
    const positions = pointGeometry.attributes.position.array;
    const moved: MovedParticle[] = [];

    particles.forEach((particle, i) => {
      const floatY = staticFrame ? 0 : Math.sin(time * .00045 + particle.phase) * particle.drift;
      let x = particle.x + shiftX * particle.depth;
      let y = particle.y + shiftY * particle.depth + floatY;
      if (x < -width / 2) x += width; else if (x > width / 2) x -= width;
      if (y < -height / 2) y += height; else if (y > height / 2) y -= height;
      const z = particle.z;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      moved.push({ x, y, z, depth: particle.depth });
    });
    pointGeometry.attributes.position.needsUpdate = true;

    let vertex = 0;
    for (let i = 0; i < moved.length; i++) {
      const a = moved[i];
      for (let j = i + 1; j < moved.length; j++) {
        const b = moved[j];
        const dx = a.x - b.x, dy = a.y - b.y, dz = (a.z - b.z) * .4;
        const distance = Math.hypot(dx, dy, dz);
        if (distance > 128 || vertex >= maxLinks * 6) continue;
        const strength = (1 - distance / 128) * .28 * Math.min(a.depth, b.depth);
        linkPositions[vertex] = a.x; linkPositions[vertex + 1] = a.y; linkPositions[vertex + 2] = a.z;
        linkPositions[vertex + 3] = b.x; linkPositions[vertex + 4] = b.y; linkPositions[vertex + 5] = b.z;
        for (let c = 0; c < 6; c += 3) {
          linkColors[vertex + c] = strength;
          linkColors[vertex + c + 1] = strength * .82;
          linkColors[vertex + c + 2] = strength * .38;
        }
        vertex += 6;
      }
    }
    lineGeometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.color.needsUpdate = true;
    lineGeometry.setDrawRange(0, vertex / 3);
    renderer.render(scene, camera);
  };

  const animate = (time: number) => {
    if (!visible || document.hidden) return;
    pointer.x += (pointer.tx - pointer.x) * .075;
    pointer.y += (pointer.ty - pointer.y) * .075;
    render(time);
  };
  const start = () => {
    if (visible && !document.hidden && !reduceMotion) renderer.setAnimationLoop(animate);
  };
  const stop = () => renderer.setAnimationLoop(null);
  const onPointer = (event: PointerEvent) => {
    const rect = section.getBoundingClientRect();
    pointer.tx = (event.clientX - rect.left) / rect.width - .5;
    pointer.ty = (event.clientY - rect.top) / rect.height - .5;
    section.style.setProperty('--quote-pointer-x', `${pointer.tx * 20}px`);
    section.style.setProperty('--quote-pointer-y', `${pointer.ty * 16}px`);
  };
  const onScroll = () => {
    updateProgress();
    section.style.setProperty('--quote-scroll-y', `${progress * -14}px`);
    if (reduceMotion) render(performance.now(), true);
  };

  resize();
  updateProgress();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      updateProgress();
      if (reduceMotion) render(performance.now(), true);
      else start();
    } else stop();
  }, { rootMargin: '80px 0px' });
  observer.observe(section);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  if (!reduceMotion) section.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  window.addEventListener('pagehide', () => { stop(); renderer.dispose(); pointGeometry.dispose(); lineGeometry.dispose(); pointMaterial.dispose(); lineMaterial.dispose(); });
}
