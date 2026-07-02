import { useEffect, useRef, useState } from 'react';

const projects = [
  {
    title: '3D Portfolio Book',
    description: 'A book-inspired interactive portfolio with layered 3D motion and animated page transitions.',
    skills: 'CSS animation, interaction design, immersive UI',
    path: '/project-3d-book',
  },
  {
    title: 'Responsive Portfolio Template',
    description: 'A polished responsive portfolio layout designed for modern creative portfolios and developer resumes.',
    skills: 'Responsive design, UI composition, accessibility',
    path: '/project-responsive-portfolio',
  },
  {
    title: 'Weather App using JavaScript',
    description: 'A dynamic weather dashboard that reads device location and displays live temperature and conditions.',
    skills: 'JavaScript, API integration, UX motion',
    path: '/project-weather-js',
  },
  {
    title: 'Solar System Planet Picker',
    description: 'An animated planetary picker with keyframe-driven orbital motion and interactive details.',
    skills: 'Animation, interaction design, visual storytelling',
    path: '/project-planet-picker',
  },
  {
    title: 'Galaxy Animation',
    description: 'A deep-space canvas experience with glowing starfields and smooth procedural galaxy movement.',
    skills: 'Canvas, 3D illusion, performance-oriented visuals',
    path: '/project-galaxy-animation',
  },
];

const skills = [
  { name: 'C / C++', level: 92 },
  { name: 'Java OOP', level: 88 },
  { name: 'JavaScript', level: 76 },
  { name: 'HTML / CSS', level: 82 },
  { name: 'SDLC & Agile', level: 78 },
  { name: 'Algorithms', level: 86 },
];

const timeline = [
  { title: 'SEE', subtitle: 'Araniko English Boarding School', detail: 'GPA: 3.25' },
  { title: '+2 Science', subtitle: 'St. Joseph English Secondary School', detail: '2075–2078 B.S. · GPA: 3.57' },
  { title: 'BSc. CSIT', subtitle: 'Tribhuvan University / Affiliated College', detail: '2080 B.S. – Present · Actively pursuing' },
];

export default function Home() {
  const canvasRef = useRef(null);
  const [photoVisible, setPhotoVisible] = useState(true);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback('Sending...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const result = await response.json();
      if (response.ok) {
        setFeedback('Message sent successfully. Thank you!');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setFeedback(result.error || 'Unable to send message.');
      }
    } catch (error) {
      setFeedback('Network error. Please try again later.');
    }
  };

  useEffect(() => {
    let animationFrame;
    let scene, camera, renderer, stars = [];

    async function init() {
      const THREE = await import('three');
      const canvas = canvasRef.current;
      if (!canvas) return;
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x07070f, 0);

      scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 200);
      camera.position.set(0, 2.6, 8);

      const ambient = new THREE.AmbientLight(0xbb88ff, 0.9);
      scene.add(ambient);

      const point = new THREE.PointLight(0x8953ff, 3.2, 18, 2);
      point.position.set(4, 4, 2);
      scene.add(point);

      const geometry = new THREE.SphereGeometry(0.15, 14, 14);
      const material = new THREE.MeshBasicMaterial({ color: 0xd8b4fe, transparent: true, opacity: 0.8 });
      for (let i = 0; i < 1800; i += 1) {
        const star = new THREE.Mesh(geometry, material.clone());
        const radius = 12 + Math.random() * 18;
        const angle = Math.random() * Math.PI * 2;
        star.position.set(Math.cos(angle) * radius, (Math.random() - 0.5) * 8, Math.sin(angle) * radius);
        star.scale.setScalar(0.5 + Math.random() * 0.8);
        scene.add(star);
        stars.push(star);
      }

      const ringGeo = new THREE.TorusGeometry(2.4, 0.08, 16, 120);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.35 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.2;
      ring.position.set(-1.5, 0.2, -1.3);
      scene.add(ring);

      const sphereGeo = new THREE.IcosahedronGeometry(1.08, 1);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0x351b6d,
        roughness: 0.2,
        metalness: 0.4,
        transparent: true,
        opacity: 0.98,
        transmission: 0.42,
      });
      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      sphere.position.set(1.9, 0, -1.7);
      scene.add(sphere);

      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', onResize);

      const animate = () => {
        animationFrame = requestAnimationFrame(animate);
        const time = performance.now() * 0.0005;

        ring.rotation.z += 0.0012;
        ring.rotation.y += 0.0008;
        sphere.rotation.x += 0.0026;
        sphere.rotation.y += 0.0015;

        stars.forEach((star, index) => {
          star.position.y += Math.sin(time + index) * 0.0008;
          star.rotation.y += 0.001;
        });

        camera.position.x = Math.sin(time * 0.3) * 0.9;
        camera.position.y = 2.6 + Math.sin(time * 0.23) * 0.1;
        camera.lookAt(0, 0.5, 0);

        renderer.render(scene, camera);
      };

      animate();
    }

    init();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', () => {});
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <div className="main-shell">
      <canvas ref={canvasRef} className="background-canvas" />
      <div className="page-content">
        <header className="site-nav">
          <div className="brand">SACHIN BISTA</div>
          <nav className="menu">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="hero-grid" id="home">
          <div className="hero-copy">
            <small>Rupandehi, Nepal · BSc. CSIT</small>
            <h1>Sachin Bista</h1>
            <p>
              Aspiring software developer building immersive 3D web experiences, interactive systems, and polished product interfaces.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">View My Work</a>
              <a className="btn btn-secondary" href="#contact">Let’s Connect</a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="photo-stack">
              <div className="photo-frame">
                {photoVisible && (
                  <img
                    src="/profile.svg"
                    alt="Sachin Bista"
                    onError={() => setPhotoVisible(false)}
                  />
                )}
                {!photoVisible && (
                  <div className="photo-placeholder">
                    <span>Profile photo goes here</span>
                    <small>Place your image in <code>/public/profile.svg</code></small>
                  </div>
                )}
              </div>
              <div className="photo-label">
                <span>Photo</span>
                <small>Replace with your best portrait</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <h2 className="section-title">About Me</h2>
          <p className="section-copy">
            I am a driven BSc. CSIT student from Rupandehi, Nepal, combining strong computer science fundamentals with hands-on software craftsmanship. I specialize in web interaction design, systems thinking, and building visually compelling digital experiences.
          </p>
          <div className="cards grid-2">
            <div className="card">
              <h3>Design direction</h3>
              <p>Deep-space visuals, glassmorphism panels, and high-performance canvas motion define the portfolio experience.</p>
            </div>
            <div className="card">
              <h3>Development focus</h3>
              <p>Building responsive MERN-backed experiences with clean frontend animation, reusable UI patterns, and thoughtful interactions.</p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <h2 className="section-title">Skills & Strengths</h2>
          <p className="section-copy">A balanced set of technical skills shaped by coursework, self-led projects, and modern development practices.</p>
          <div className="grid-2">
            {skills.map((skill) => (
              <div key={skill.name} className="card">
                <div className="skill-ring" style={{ '--level': `${skill.level}%` }}>
                  <span>{skill.name}</span>
                </div>
                <p>{skill.name} — proficiency {skill.level}%</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <h2 className="section-title">Selected Projects</h2>
          <p className="section-copy">Five featured code projects chosen from your work folder and presented as polished portfolio pieces.</p>
          <div className="grid-3">
            {projects.map((project) => (
              <a key={project.title} className="card" href={project.path}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p><strong>Skills:</strong> {project.skills}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <h2 className="section-title">Education</h2>
          <div className="timeline">
            {timeline.map((item) => (
              <div key={item.title} className="timeline-item">
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <h2 className="section-title">Contact</h2>
          <div className="contact-grid">
            <div className="contact-panel">
              <div className="card">
                <h3>Get in touch</h3>
                <p>Email: <a href="mailto:sachinbista2102@gmail.com">sachinbista2102@gmail.com</a></p>
                <p>Phone: +977 9867418402</p>
                <p>Location: Rupandehi, Nepal</p>
              </div>
            </div>
            <form className="contact-form card" onSubmit={handleSubmit}>
              <input
                className="field"
                name="name"
                type="text"
                placeholder="Your name"
                value={formState.name}
                onChange={handleChange}
                required
              />
              <input
                className="field"
                name="email"
                type="email"
                placeholder="Your email"
                value={formState.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your message"
                value={formState.message}
                onChange={handleChange}
                required
              />
              <button className="btn btn-primary submit-button" type="submit">Send Message</button>
              <p className="feedback">{feedback}</p>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
