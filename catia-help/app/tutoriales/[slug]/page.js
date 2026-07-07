import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Header from '../../../components/Header';
import YouTubeEmbed from '../../../components/YouTubeEmbed';
import { getAllSlugs, getTutorialBySlug } from '../../../lib/tutoriales';

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default function TutorialPage({ params }) {
  const tutorial = getTutorialBySlug(params.slug);

  return (
    <>
      <Header />
      <main className="main">
        <Link href="/" className="volver mono">
          ← volver al buscador
        </Link>

        <p className="eyebrow mono">
          {tutorial.software?.toUpperCase()} · {tutorial.modulo}
        </p>
        <h1>{tutorial.titulo}</h1>

        {tutorial.youtubeId && (
          <div className="video-wrap">
            <YouTubeEmbed youtubeId={tutorial.youtubeId} titulo={tutorial.titulo} />
          </div>
        )}

        <article className="contenido">
          <MDXRemote source={tutorial.content} />
        </article>
      </main>

      <style>{`
        .main {
          max-width: 720px;
          margin: 0 auto;
          padding: 32px 24px 100px;
        }
        .volver {
          display: inline-block;
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 24px;
        }
        .volver:hover { color: var(--text-secondary); }
        .eyebrow {
          font-size: 11px;
          letter-spacing: 0.08em;
          color: var(--accent-text);
          margin-bottom: 10px;
        }
        h1 {
          font-size: clamp(24px, 4vw, 32px);
          line-height: 1.2;
          margin-bottom: 28px;
        }
        .video-wrap { margin-bottom: 32px; }
        .contenido {
          color: var(--text-secondary);
          font-size: 15.5px;
          line-height: 1.75;
        }
        .contenido :global(h2) {
          color: var(--text-primary);
          font-size: 19px;
          margin: 32px 0 12px;
        }
        .contenido :global(h3) {
          color: var(--text-primary);
          font-size: 16px;
          margin: 24px 0 10px;
        }
        .contenido :global(p) { margin: 0 0 14px; }
        .contenido :global(ol),
        .contenido :global(ul) {
          padding-left: 20px;
          margin: 0 0 16px;
        }
        .contenido :global(li) { margin-bottom: 6px; }
        .contenido :global(strong) { color: var(--text-primary); }
      `}</style>
    </>
  );
}
