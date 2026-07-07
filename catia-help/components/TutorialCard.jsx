'use client';

import Link from 'next/link';

export default function TutorialCard({ tutorial, index }) {
  const ref = `DET-${String(index + 1).padStart(2, '0')}`;
  const software = tutorial.software === 'nx' ? 'NX' : 'CATIA';

  return (
    <Link href={`/tutoriales/${tutorial.slug}`} className="card">
      <div className="card-head">
        <span className="ref mono">{ref}</span>
        <span className={`badge mono badge--${tutorial.software}`}>{software}</span>
      </div>

      <h3>{tutorial.titulo}</h3>
      <p>{tutorial.resumen}</p>

      <div className="tags">
        {tutorial.etiquetas.slice(0, 3).map((tag) => (
          <span key={tag} className="tag mono">
            {tag}
          </span>
        ))}
      </div>

      <style jsx>{`
        .card {
          display: block;
          background: var(--bg-raised);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 18px 20px 20px;
          transition: border-color 0.15s ease, transform 0.15s ease;
        }
        .card:hover {
          border-color: var(--border-strong);
          transform: translateY(-2px);
        }
        .card-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .ref {
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.04em;
        }
        .badge {
          font-size: 10px;
          padding: 2px 7px;
          border-radius: 2px;
          letter-spacing: 0.05em;
        }
        .badge--catia {
          background: var(--accent-soft);
          color: var(--accent-text);
        }
        .badge--nx {
          background: #16324a;
          color: #7fb8e0;
        }
        h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 8px;
          color: var(--text-primary);
        }
        p {
          font-size: 13.5px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0 0 14px;
        }
        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .tag {
          font-size: 10.5px;
          color: var(--text-muted);
          border: 1px solid var(--border);
          padding: 2px 6px;
          border-radius: 2px;
        }
      `}</style>
    </Link>
  );
}
