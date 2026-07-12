'use client';

import Image from 'next/image';
import type { Lote } from '@/lib/types';

interface Props {
  lotes: Lote[];
  onOpen: (id: number) => void;
}

export default function DestacadosSection({ lotes, onOpen }: Props) {
  const destacados = lotes.filter((l) => l.destacadoLabel).slice(0, 6);

  return (
    <section id="destacados" style={{ background: '#E8E1D1', borderTop: '1px solid #D8D1C1', borderBottom: '1px solid #D8D1C1' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(44px,5vw,72px) 22px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>Selección comercial</span>
          <span style={{ flex: 1, height: 1, background: '#C3BBA8' }} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(21px,2.4vw,28px)', lineHeight: 1.1, margin: '0 0 26px', color: '#23211B' }}>
          Lotes destacados
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 14 }}>
          {destacados.map((l) => {
            const rps = l.animales.map((a) => a.rp);
            const iCriaMax = Math.max(...l.animales.map((a) => a.epd.iCria));
            const iComMax = Math.max(...l.animales.map((a) => a.epd.iCom));
            const padres = [...new Set(l.animales.map((a) => a.padre))];
            return (
              <button
                key={l.id}
                onClick={() => onOpen(l.id)}
                style={{ textAlign: 'left', background: '#FBF9F3', border: '1px solid #C3BBA8', borderRadius: 2, overflow: 'hidden', cursor: 'pointer', padding: 0, display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ position: 'relative', height: 150, borderBottom: '1px solid #C3BBA8', overflow: 'hidden' }}>
                  <Image
                    src="/toros.jpg"
                    alt={`Lote ${l.lote}`}
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                    sizes="300px"
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(33,57,42,0.6) 0%, transparent 55%)' }} />
                  <span style={{ position: 'absolute', bottom: 8, left: 12, fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#EFE9DC' }}>
                    ★ {l.destacadoLabel}
                  </span>
                </div>
                <div style={{ padding: '14px 16px 16px', display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#21392A' }}>
                    {l.destacadoLabel}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
                    <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 21, lineHeight: 1, color: '#23211B' }}>Lote {l.lote}</span>
                    <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 11, color: '#6E695C' }}>{l.cabana}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 12.5, color: '#6E695C', lineHeight: 1.4 }}>
                    RPs {rps.join(', ')} · {padres[0]}
                  </div>
                  <div style={{ fontFamily: 'var(--font-ibm-mono)', fontSize: 11.5, color: '#6E4A2B', fontWeight: 600, marginTop: 2 }}>
                    I.Cría {iCriaMax} · I.Com {iComMax}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
