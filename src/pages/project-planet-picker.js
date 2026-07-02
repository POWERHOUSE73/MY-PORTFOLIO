import Head from 'next/head';
import Link from 'next/link';

export default function ProjectPlanetPicker() {
  return (
    <>
      <Head>
        <title>Solar System Planet Picker | Sachin Bista</title>
      </Head>
      <main className="page-content">
        <section className="section">
          <Link href="/">← Back to portfolio</Link>
          <h1 className="section-title">Solar System Planet Picker</h1>
          <p className="section-copy">
            This animated planet picker highlights interactive motion, beautiful data overlays, and immersive space-themed navigation.
          </p>
          <div className="card">
            <h3>Design highlights</h3>
            <p>The planetary animation creates a sense of wonder while the layout keeps information approachable.</p>
          </div>
        </section>
      </main>
    </>
  );
}
