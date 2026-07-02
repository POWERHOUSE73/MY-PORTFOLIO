import Head from 'next/head';
import Link from 'next/link';

export default function ProjectGalaxyAnimation() {
  return (
    <>
      <Head>
        <title>Galaxy Animation | Sachin Bista</title>
      </Head>
      <main className="page-content">
        <section className="section">
          <Link href="/">← Back to portfolio</Link>
          <h1 className="section-title">Galaxy Animation</h1>
          <p className="section-copy">
            A shimmering galaxy canvas experience that brings starfield motion, depth, and glow into a performance-first animation.
          </p>
          <div className="card">
            <h3>Creative value</h3>
            <p>This project demonstrates a strong visual language for cosmic, futuristic presentation and ambient interface design.</p>
          </div>
        </section>
      </main>
    </>
  );
}
