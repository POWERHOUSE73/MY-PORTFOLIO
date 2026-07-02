import Head from 'next/head';
import Link from 'next/link';

export default function Project3DBook() {
  return (
    <>
      <Head>
        <title>3D Portfolio Book | Sachin Bista</title>
      </Head>
      <main className="page-content">
        <section className="section">
          <Link href="/">← Back to portfolio</Link>
          <h1 className="section-title">3D Portfolio Book</h1>
          <p className="section-copy">
            Interactive 3D book UI showcasing profile content, animated page transitions, and layered visual storytelling.
          </p>
          <div className="card">
            <h3>Why this project</h3>
            <p>This project uses strong visual direction and animated motion to present content like a premium digital brochure.</p>
          </div>
          <div className="card">
            <h3>Key features</h3>
            <ul>
              <li>3D style book metaphor</li>
              <li>Responsive interactive layout</li>
              <li>Animated page turns and content reveal</li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
