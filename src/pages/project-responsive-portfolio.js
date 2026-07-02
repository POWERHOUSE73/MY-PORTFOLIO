import Head from 'next/head';
import Link from 'next/link';

export default function ProjectResponsivePortfolio() {
  return (
    <>
      <Head>
        <title>Responsive Portfolio Template | Sachin Bista</title>
      </Head>
      <main className="page-content">
        <section className="section">
          <Link href="/">← Back to portfolio</Link>
          <h1 className="section-title">Responsive Portfolio Template</h1>
          <p className="section-copy">
            A responsive portfolio structure optimized for mobile and desktop, with clean navigation and polished UI components.
          </p>
          <div className="card">
            <h3>Impact</h3>
            <p>This project demonstrates creating a modern personal brand site with flexible layout and accessible interactions.</p>
          </div>
        </section>
      </main>
    </>
  );
}
