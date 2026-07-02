import Head from 'next/head';
import Link from 'next/link';

export default function ProjectWeatherJS() {
  return (
    <>
      <Head>
        <title>Weather App using JavaScript | Sachin Bista</title>
      </Head>
      <main className="page-content">
        <section className="section">
          <Link href="/">← Back to portfolio</Link>
          <h1 className="section-title">Weather App using JavaScript</h1>
          <p className="section-copy">
            An interactive weather dashboard built with JavaScript, providing device location detection and live forecast details.
          </p>
          <div className="card">
            <h3>Why it stands out</h3>
            <p>This app pairs modern UI with practical browser APIs and user-friendly microinteractions.</p>
          </div>
        </section>
      </main>
    </>
  );
}
