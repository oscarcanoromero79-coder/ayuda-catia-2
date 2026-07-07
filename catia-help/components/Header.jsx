'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        <span className="mono">CAD//</span>SOLUCIONES
      </Link>
      <nav className="mono">
        <Link href="/">Buscar</Link>
        <span className="pill">MIEMBROS</span>
      </nav>

      <style jsx>{`
        .site-header {
          max-width: 1040px;
          margin: 0 auto;
          padding: 24px 24px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 15px;
          letter-spacing: 0.02em;
          color: var(--text-primary);
        }
        .logo :global(.mono) {
          color: var(--accent);
        }
        nav {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 12px;
        }
        nav a {
          color: var(--text-secondary);
        }
        nav a:hover {
          color: var(--text-primary);
        }
        .pill {
          border: 1px solid var(--border-strong);
          color: var(--text-muted);
          padding: 3px 8px;
          border-radius: 2px;
          letter-spacing: 0.06em;
          font-size: 10px;
        }
      `}</style>
    </header>
  );
}
