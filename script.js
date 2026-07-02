const canvas = document.getElementById('scene');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer, scene, camera, particles, crystals, floor, mouse = { x: 0, y: 0 };
let animationFrame;

if (window.THREE && window.gsap) {
  initScene();
  initScroll();
  initTiltCards();
} else {
  initFallbackScene();
  initScroll();
  initTiltCards();
}

function initScene() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x06060b, 0.025);

  camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 2.5, 10);

  const ambient = new THREE.AmbientLight(0xaa88ff, 0.8);
  scene.add(ambient);

  const keyLight = new THREE.PointLight(0x8b5cf6, 26, 40, 2);
  keyLight.position.set(3, 6, 4);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xb794f6, 20, 35, 2);
  rimLight.position.set(-4, 1, -5);
  scene.add(rimLight);

  const floorGeo = new THREE.CircleGeometry(18, 64);
  floor = new THREE.Mesh(
    floorGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0x2b0f5b,
      metalness: 0.6,
      roughness: 0.1,
      transparent: true,
      opacity: 0.9,
      transmission: 0.4,
      clearcoat: 1,
      envMapIntensity: 1.3,
      side: THREE.DoubleSide,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.6;
  floor.receiveShadow = true;
  scene.add(floor);

  const particleCount = window.innerWidth < 768 ? 3000 : 12000;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const radius = 16 + Math.random() * 24;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = (Math.random() - 0.5) * 14;
    const z = radius * Math.sin(phi) * Math.sin(theta);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const color = new THREE.Color().setHSL(0.72, 0.72, 0.7 + Math.random() * 0.2);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  const instancedCount = 22;
  const crystalGeo = new THREE.IcosahedronGeometry(0.9, 0);
  const octaGeo = new THREE.OctahedronGeometry(0.7, 0);
  const crystalMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xa78bfa,
    emissive: 0x3d1d8a,
    emissiveIntensity: 0.7,
    metalness: 0.2,
    roughness: 0.09,
    transparent: true,
    opacity: 0.95,
    transmission: 0.45,
    thickness: 0.95,
    clearcoat: 1,
  });
  const wireMaterial = new THREE.MeshBasicMaterial({ color: 0xe9d5ff, wireframe: true, transparent: true, opacity: 0.6 });

  crystals = new THREE.Group();
  const crystalInstanced = new THREE.InstancedMesh(crystalGeo, crystalMaterial, instancedCount);
  crystalInstanced.castShadow = true;
  const octaInstanced = new THREE.InstancedMesh(octaGeo, wireMaterial, instancedCount);
  octaInstanced.castShadow = true;

  for (let i = 0; i < instancedCount; i++) {
    const x = (Math.random() - 0.5) * 8;
    const y = Math.random() * 3.5 - 1;
    const z = -4 + Math.random() * 8;
    const scale = 0.4 + Math.random() * 0.9;
    const matrix = new THREE.Matrix4();
    matrix.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)), new THREE.Vector3(scale, scale, scale));
    crystalInstanced.setMatrixAt(i, matrix);
    octaInstanced.setMatrixAt(i, matrix.clone().scale(new THREE.Vector3(1.15, 1.15, 1.15)));
  }

  crystals.add(crystalInstanced);
  crystals.add(octaInstanced);
  crystals.position.y = 1.2;
  scene.add(crystals);

  const ringGeo = new THREE.TorusGeometry(1.7, 0.01, 16, 120);
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.45 });
  const ring = new THREE.Mesh(ringGeo, ringMaterial);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.2;
  scene.add(ring);

  const group = new THREE.Group();
  group.add(ring.clone());
  group.position.z = -1;
  scene.add(group);

  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('resize', onResize);

  const animate = () => {
    animationFrame = requestAnimationFrame(animate);
    const time = performance.now() * 0.00015;

    particles.rotation.y += 0.0005;
    particles.rotation.x = Math.sin(time * 0.7) * 0.03;
    crystals.rotation.y += 0.003;
    crystals.rotation.x = Math.sin(time) * 0.04;

    const parallax = prefersReducedMotion ? 0 : 0.0025;
    camera.position.x += (mouse.x * 0.45 - camera.position.x) * parallax;
    camera.position.y += (-mouse.y * 0.2 - camera.position.y + 2.5) * parallax;
    camera.lookAt(0, 0.8, 0);

    renderer.render(scene, camera);
  };

  animate();
}

function initFallbackScene() {
  const ctx = canvas.getContext('2d');
  const stars = [];
  const crystals = [];
  let width = window.innerWidth;
  let height = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createStars() {
    const count = width < 768 ? 120 : 220;
    stars.length = 0;
    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.4,
        speed: Math.random() * 0.25 + 0.05,
        alpha: Math.random() * 0.8 + 0.2,
      });
    }
  }

  function createCrystals() {
    crystals.length = 0;
    for (let i = 0; i < 4; i += 1) {
      crystals.push({
        x: (i - 1.5) * 120 + width * 0.15,
        y: 180 + Math.random() * 80,
        size: 34 + Math.random() * 24,
        rotation: Math.random() * Math.PI,
        hue: 0.72 + i * 0.02,
      });
    }
  }

  resize();
  createStars();
  createCrystals();

  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('resize', () => {
    resize();
    createStars();
    createCrystals();
  });

  function drawCrystal(crystal) {
    ctx.save();
    ctx.translate(crystal.x, crystal.y);
    ctx.rotate(crystal.rotation);
    ctx.strokeStyle = `hsla(${crystal.hue * 360}, 85%, 80%, 0.7)`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-crystal.size * 0.55, -crystal.size * 0.25);
    ctx.lineTo(0, -crystal.size * 0.9);
    ctx.lineTo(crystal.size * 0.55, -crystal.size * 0.25);
    ctx.lineTo(crystal.size * 0.3, crystal.size * 0.55);
    ctx.lineTo(0, crystal.size * 0.9);
    ctx.lineTo(-crystal.size * 0.3, crystal.size * 0.55);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, crystal.size * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,0.18)`;
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    animationFrame = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createRadialGradient(width * 0.4, height * 0.25, 1, width * 0.4, height * 0.25, width * 0.9);
    gradient.addColorStop(0, 'rgba(73, 29, 120, 0.35)');
    gradient.addColorStop(0.6, 'rgba(8, 8, 16, 0.12)');
    gradient.addColorStop(1, 'rgba(6, 6, 11, 0.95)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    stars.forEach((star, index) => {
      const drift = Math.sin((performance.now() * 0.0003) + index) * 0.6;
      const x = star.x + drift + mouse.x * 18;
      const y = (star.y + performance.now() * 0.00003 * star.speed * 130) % (height + 20) - 20;
      ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, star.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    ctx.save();
    ctx.translate(width * 0.5, height * 0.72);
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 220 + Math.sin(performance.now() * 0.0005) * 30, 90, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    crystals.forEach((crystal) => {
      crystal.rotation += 0.003;
      crystal.y += Math.sin(performance.now() * 0.0006 + crystal.size) * 0.01;
      drawCrystal(crystal);
    });

    ctx.save();
    ctx.translate(width * 0.5, height * 0.84);
    ctx.fillStyle = 'rgba(124, 58, 237, 0.18)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 240 + mouse.x * 20, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  animate();
}

function initScroll() {
  if (prefersReducedMotion) return;

  if (window.gsap && window.gsap.registerPlugin) {
    window.gsap.registerPlugin(window.gsap.plugins.ScrollTrigger || window.ScrollTrigger);
    window.gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    })
      .to('.hero-panel', { y: -30, opacity: 0.8, duration: 1 }, 0);

    window.gsap.utils.toArray('.reveal').forEach((panel) => {
      window.gsap.fromTo(panel, { opacity: 0, y: 50 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: panel,
          start: 'top 85%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      });
    });
    return;
  }

  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((panel) => {
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(30px)';
    panel.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach((panel) => observer.observe(panel));
}

function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

function onPointerMove(event) {
  mouse.x = (event.clientX / window.innerWidth - 0.5) * 2;
  mouse.y = (event.clientY / window.innerHeight - 0.5) * 2;
}

window.addEventListener('beforeunload', () => {
  cancelAnimationFrame(animationFrame);
});
