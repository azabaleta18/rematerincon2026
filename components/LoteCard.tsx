'use client';

import Image from 'next/image';
import type { Lote } from '@/lib/types';
import { waLote } from '@/lib/whatsapp';

interface Props {
  lote: Lote;
  fav: boolean;
  onOpen: () => void;
  onToggleFav: () => void;
}

export default function LoteCard({ lote, fav, onOpen, onToggleFav }: Props) {
  const rps = lote.animales.map((a) => a.rp);
  const tipos = lote.animales.map((a) => a.tipo);
  const mochoCount = tipos.filter((t) => t === 'Mocho').length;
  const astadoCount = tipos.filter((t) => t === 'Astado').length;
  const tipoStr =
    mochoCount > 0 && astadoCount === 0
      ? `${mochoCount} Mocho${mochoCount > 1 ? 's' : ''}`
      : astadoCount > 0 && mochoCount === 0
        ? `${astadoCount} Astado${astadoCount > 1 ? 's' : ''}`
        : `${mochoCount} Mocho, ${astadoCount} Astado`;

  const padres = [...new Set(lote.animales.map((a) => a.padre))];
  const padreStr = padres.length > 2 ? padres.slice(0, 2).join(' / ') + ' +1' : padres.join(' / ');

  const years = [...new Set(lote.animales.map((a) => a.fecha.split('/')[2]))].sort();
  const yearStr = years.length === 1 ? years[0] : `${years[0]}–${years[years.length - 1]}`;

  const iCriaMax = Math.max(...lote.animales.map((a) => a.epd.iCria));
  const iComMax = Math.max(...lote.animales.map((a) => a.epd.iCom));

  return (
    <article style={{ background: '#FBF9F3', border: '1px solid #C3BBA8', borderRadius: 2, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Photo */}
      <div style={{ position: 'relative', height: 170, borderBottom: '1px solid #C3BBA8', overflow: 'hidden' }}>
        <Image
          src="/toros.jpg"
          alt={`Lote ${lote.lote}`}
          fill
          style={{ objectFit: 'cover', objectPosition: 'center 25%' }}
          sizes="300px"
        />
        <button
          onClick={onToggleFav}
          title={fav ? 'Quitar de favoritos' : 'Guardar lote'}
          style={{
            position: 'absolute', top: 10, right: 10, width: 30, height: 30,
            borderRadius: 2, cursor: 'pointer', fontSize: 13, lineHeight: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `1px solid ${fav ? '#6E4A2B' : 'rgba(195,187,168,0.7)'}`,
            background: fav ? '#6E4A2B' : 'rgba(251,249,243,0.85)',
            color: fav ? '#FBF9F3' : '#6E695C',
            zIndex: 1,
          }}
        >
          ♥
        </button>
        {lote.destacadoLabel && (
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(33,57,42,0.75) 0%, transparent 100%)', padding: '18px 12px 8px', zIndex: 1 }}>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#EFE9DC' }}>
              ★ {lote.destacadoLabel}
            </span>
          </div>
        )}
      </div>

      {/* Number + cabaña badge */}
      <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 24, lineHeight: 0.95, color: '#23211B' }}>
          Lote {lote.lote}
        </span>
        <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: lote.cabana === 'Rincón de Francia' ? '#21392A' : '#6E4A2B', border: `1px solid ${lote.cabana === 'Rincón de Francia' ? '#21392A' : '#6E4A2B'}`, padding: '4px 7px', borderRadius: 2, textAlign: 'right' }}>
          {lote.cabana === 'Rincón de Francia' ? 'Rincón de Francia' : 'Manguera Azul'}
        </span>
      </div>

      {/* Data rows */}
      <div style={{ padding: '12px 16px 0', display: 'flex', flexDirection: 'column' }}>
        {[
          { k: 'Toros', v: tipoStr },
          { k: 'Padre', v: padreStr },
          { k: 'Nacidos', v: yearStr },
        ].map((r) => (
          <div key={r.k} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '7px 0', borderTop: '1px solid #E2DAC9', fontFamily: 'var(--font-ibm-sans)', fontSize: 12.5 }}>
            <span style={{ color: '#9A9384', fontWeight: 600, flexShrink: 0 }}>{r.k}</span>
            <span style={{ color: '#23211B', fontWeight: 600, textAlign: 'right' }}>{r.v}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '7px 0', borderTop: '1px solid #E2DAC9', fontFamily: 'var(--font-ibm-mono)', fontSize: 12 }}>
          <span style={{ color: '#6E4A2B', fontWeight: 600, fontSize: 10, letterSpacing: '0.05em' }}>I.CRÍA / I.COM</span>
          <span style={{ color: '#23211B', fontWeight: 700 }}>{iCriaMax} / {iComMax}</span>
        </div>
      </div>


      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'stretch', borderTop: '1px solid #C3BBA8', marginTop: 'auto' }}>
        <button
          onClick={onOpen}
          style={{ flex: 1, background: '#21392A', color: '#EFE9DC', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: 13 }}
        >
          Ver ficha
        </button>
        <a
          href={waLote(lote.lote, rps, lote.cabana)}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#21392A', textDecoration: 'none', padding: '13px 16px', borderLeft: '1px solid #C3BBA8' }}
        >
          Consultar
        </a>
      </div>
    </article>
  );
}
