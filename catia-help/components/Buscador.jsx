'use client';

import { useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import TutorialCard from './TutorialCard';

export default function Buscador({ tutoriales }) {
  const [query, setQuery] = useState('');
  const [filtroSoftware, setFiltroSoftware] = useState('todos');

  const fuse = useMemo(
    () =>
      new Fuse(tutoriales, {
        keys: [
          { name: 'titulo', weight: 0.4 },
          { name: 'resumen', weight: 0.2 },
          { name: 'etiquetas', weight: 0.3 },
          { name: 'modulo', weight: 0.1 }
        ],
        threshold: 0.4,
        ignoreLocation: true
      }),
    [tutoriales]
  );

  const resultados = useMemo(() => {
    let base = tutoriales;

    if (query.trim().length > 0) {
      base = fuse.search(query).map((r) => r.item);
    }

    if (filtroSoftware !== 'todos') {
      base = base.filter((t) => t.software === filtroSoftware);
    }

    return base;
  }, [query, filtroSoftware, fuse, tutoriales]);

  return (
    <div>
      <div className="controls">
        <input
          type="text"
          placeholder="Ej. cómo agregar un radio, no encuentro el workbench…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="filtros mono">
          {['todos', 'catia', 'nx'].map((sw) => (
            <button
              key={sw}
              className={filtroSoftware === sw ? 'activo' : ''}
              onClick={() => setFiltroSoftware(sw)}
            >
              {sw.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <p className="conteo mono">
        {resultados.length} resultado{resultados.length !== 1 ? 's' : ''}
      </p>

      <div className="grid">
        {resultados.map((t, i) => (
          <TutorialCard key={t.slug} tutorial={t} index={i} />
        ))}
        {resultados.length === 0 && (
          <p className="vacio">
            No encontramos un tutorial para eso todavía. Prueba con otras palabras o
            describe el error tal como aparece en pantalla.
          </p>
        )}
      </div>

      <style jsx>{`
        .controls {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 10px;
        }
        input {
          flex: 1;
          min-width: 240px;
          background: var(--bg-raised);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 12px 14px;
          color: var(--text-primary);
          font-size: 14px;
          font-family: var(--font-body);
        }
        input:focus {
          outline: 2px solid var(--accent);
          outline-offset: -1px;
        }
        input::placeholder {
          color: var(--text-muted);
        }
        .filtros {
          display: flex;
          gap: 6px;
        }
        .filtros button {
          background: var(--bg-raised);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          color: var(--text-secondary);
          font-size: 12px;
          padding: 0 14px;
          cursor: pointer;
        }
        .filtros button.activo {
          border-color: var(--accent);
          color: var(--accent-text);
        }
        .conteo {
          color: var(--text-muted);
          font-size: 12px;
          margin: 4px 0 20px;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px;
        }
        .vacio {
          color: var(--text-secondary);
          font-size: 14px;
          grid-column: 1 / -1;
        }
      `}</style>
    </div>
  );
}
