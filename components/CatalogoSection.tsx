'use client';

import type { Lote, Filter } from '@/lib/types';
import LoteCard from './LoteCard';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'destacados', label: 'Destacados' },
  { key: 'vaquillonas', label: 'Para vaquillonas' },
  { key: 'bajopeso', label: 'Bajo peso al nacer' },
  { key: 'desarrollo', label: 'Mayor desarrollo' },
  { key: 'polled', label: 'Polled Hereford' },
  { key: 'hereford', label: 'Hereford' },
];

interface Props {
  lotes: Lote[];
  filter: Filter;
  favs: number[];
  onSetFilter: (f: Filter) => void;
  onOpen: (id: number) => void;
  onToggleFav: (id: number) => void;
}

function matchFilter(l: Lote, f: Filter): boolean {
  if (f === 'todos') return true;
  if (f === 'polled') return l.raza === 'Polled Hereford';
  if (f === 'hereford') return l.raza === 'Hereford';
  return l.tags.includes(f);
}

export default function CatalogoSection({ lotes, filter, favs, onSetFilter, onOpen, onToggleFav }: Props) {
  const filtered = lotes.filter((l) => matchFilter(l, filter));

  return (
    <section id="catalogo" style={{ background: '#EFE9DC' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(44px,5vw,76px) 22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 4 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>Catálogo digital</span>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 12.5, color: '#6E695C' }}>
            {filtered.length} {filtered.length === 1 ? 'lote' : 'lotes'}
          </span>
        </div>
        <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(21px,2.4vw,28px)', lineHeight: 1.1, margin: '0 0 22px', color: '#23211B' }}>
          Lotes del remate
        </h2>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 24, overflowX: 'auto', borderBottom: '1px solid #C3BBA8', marginBottom: 26, WebkitOverflowScrolling: 'touch' as unknown as undefined }}>
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => onSetFilter(f.key)}
                style={{
                  whiteSpace: 'nowrap', cursor: 'pointer', background: 'none', border: 'none',
                  borderBottom: `2px solid ${active ? '#21392A' : 'transparent'}`,
                  color: active ? '#21392A' : '#6E695C',
                  fontFamily: 'var(--font-ibm-sans)', fontWeight: active ? 700 : 600,
                  fontSize: 13, letterSpacing: '0.02em', padding: '10px 2px', marginBottom: -1,
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(248px,1fr))', gap: 14 }}>
            {filtered.map((l) => (
              <LoteCard
                key={l.id}
                lote={l}
                fav={favs.includes(l.id)}
                onOpen={() => onOpen(l.id)}
                onToggleFav={() => onToggleFav(l.id)}
              />
            ))}
          </div>
        ) : (
          <p style={{ fontFamily: 'var(--font-ibm-serif)', fontStyle: 'italic', fontSize: 16, color: '#6E695C', padding: '32px 0 8px' }}>
            No hay lotes en esta categoría por el momento.
          </p>
        )}
      </div>
    </section>
  );
}
