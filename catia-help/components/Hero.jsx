'use client';

export default function Hero() {
  return (
    <section className="hero">
      <CornerMark className="tl" />
      <CornerMark className="tr" />
      <CornerMark className="bl" />
      <CornerMark className="br" />

      <p className="eyebrow mono">DISEÑO AUTOMOTRIZ · CATIA V5 / NX</p>
      <h1>
        Encuentra la solución
        <br />
        antes de perder la tarde.
      </h1>
      <p className="sub">
        Busca el error tal como aparece en pantalla, o describe qué quieres hacer.
        Cada ficha trae los pasos y, cuando aplica, el video del procedimiento.
      </p>

      <div className="titleblock mono">
        <span>REV. 01</span>
        <span>ALCANCE: PRINCIPIANTE–INTERMEDIO</span>
        <span>MÓDULOS: PART DESIGN · ASSEMBLY · DRAFTING</span>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          max-width: 1040px;
          margin: 40px auto 0;
          padding: 56px 40px 0;
          border: 1px solid var(--border);
          border-radius: var(--radius);
        }
        .eyebrow {
          font-size: 11px;
          letter-spacing: 0.1em;
          color: var(--accent-text);
          margin-bottom: 18px;
        }
        h1 {
          font-size: clamp(28px, 5vw, 44px);
          line-height: 1.12;
          color: var(--text-primary);
          max-width: 640px;
        }
        .sub {
          margin-top: 18px;
          max-width: 520px;
          color: var(--text-secondary);
          font-size: 15px;
          line-height: 1.6;
        }
        .titleblock {
          margin-top: 40px;
          border-top: 1px solid var(--border);
          display: flex;
          flex-wrap: wrap;
          gap: 4px 24px;
          padding: 12px 0 24px;
          font-size: 10.5px;
          color: var(--text-muted);
          letter-spacing: 0.03em;
        }
      `}</style>
    </section>
  );
}

function CornerMark({ className }) {
  return (
    <svg className={`corner ${className}`} width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M1 9H17M9 1V17" stroke="var(--border-strong)" strokeWidth="1" />
      <style jsx>{`
        .corner {
          position: absolute;
        }
        .tl { top: -9px; left: -9px; }
        .tr { top: -9px; right: -9px; }
        .bl { bottom: -9px; left: -9px; }
        .br { bottom: -9px; right: -9px; }
      `}</style>
    </svg>
  );
}
