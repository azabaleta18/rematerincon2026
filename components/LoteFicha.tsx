'use client';

import type { Lote } from '@/lib/types';
import { waLote, waShare } from '@/lib/whatsapp';

interface Props {
  lote: Lote;
  onGoCatalog: () => void;
  isMobile: boolean;
}

export default function LoteFicha({ lote, onGoCatalog, isMobile }: Props) {
  const fichaRows = [
    { k: 'Raza / tipo', v: lote.raza },
    { k: 'RP', v: lote.rp },
    { k: 'Fecha de nacimiento', v: lote.nacido },
    { k: 'Peso al nacer', v: lote.pn },
    { k: 'Peso al destete', v: lote.pd },
    { k: 'Peso actual', v: lote.pa },
    { k: 'Pigmentación', v: lote.pig },
  ];

  const genealogiaRows = [
    { k: 'Padre', v: lote.padre },
    { k: 'Madre', v: lote.madre },
    { k: 'Abuelo materno', v: lote.abuelo },
  ];

  const rowStyle: React.CSSProperties = {
    display: 'flex', justifyContent: 'space-between', gap: 16,
    padding: '11px 0', borderBottom: '1px solid #D8D1C1',
  };

  return (
    <main style={{ background: '#EFE9DC' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'clamp(22px,3vw,38px) 22px clamp(48px,6vw,80px)' }}>

        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 20, fontFamily: 'var(--font-ibm-sans)', fontSize: 12, color: '#6E695C' }}>
          <button onClick={onGoCatalog} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#21392A', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, padding: 0 }}>
            ← Catálogo
          </button>
          <span style={{ color: '#B0A892' }}>/</span>
          <span style={{ color: '#23211B', fontWeight: 600 }}>Lote {lote.lote}</span>
        </div>

        {/* Top grid */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.05fr 0.95fr', gap: 'clamp(22px,4vw,40px)', alignItems: 'start' }}>

          {/* Media */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="photo-placeholder" style={{ position: 'relative', aspectRatio: '4/3', border: '1px solid #C3BBA8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-ibm-mono)', fontSize: 11, letterSpacing: '0.08em', color: '#8A8068', textTransform: 'uppercase' }}>
                [ imagen / video del toro ]
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
              {['+ foto', '+ foto', '+ video'].map((g, i) => (
                <div key={i} className="photo-placeholder" style={{ aspectRatio: '1/1', border: '1px solid #C3BBA8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-ibm-mono)', fontSize: 9, letterSpacing: '0.06em', color: '#8A8068', textTransform: 'uppercase' }}>{g}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#21392A', border: '1px solid #21392A', padding: '4px 9px', borderRadius: 2 }}>
                {lote.raza}
              </span>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 13, color: '#6E695C' }}>RP {lote.rp}</span>
            </div>

            <h1 style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 'clamp(32px,4.4vw,44px)', lineHeight: 1, margin: 0, color: '#23211B' }}>
              Lote {lote.lote}
            </h1>

            <div style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5, lineHeight: 1.5, color: '#4A463C' }}>
              <span style={{ color: '#6E4A2B', fontWeight: 700 }}>Destacado: </span>
              {lote.highlights.join(' · ')}
            </div>

            {/* WA contact box */}
            <div style={{ border: '1px solid #21392A', background: '#FBF9F3', borderRadius: 2, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 9, marginTop: 4 }}>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 14, color: '#21392A' }}>Consultar por este lote</span>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13, lineHeight: 1.45, color: '#5A554A' }}>El mensaje incluirá automáticamente el número de lote.</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginTop: 2 }}>
                <a
                  href={waLote(lote.lote, lote.rp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ flex: 1, minWidth: 170, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#21392A', color: '#EFE9DC', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '13px 18px', borderRadius: 2 }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#8FBF7F', display: 'inline-block' }} />
                  Consultar por WhatsApp
                </a>
                <a
                  href={waShare(lote.lote, lote.raza, lote.rp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', color: '#21392A', border: '1px solid #21392A', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '12px 16px', borderRadius: 2 }}
                >
                  Compartir
                </a>
              </div>
            </div>

            {/* QR placeholder */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 2 }}>
              <div style={{ width: 64, height: 64, border: '1px solid #C3BBA8', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FBF9F3', flexShrink: 0 }}>
                <span style={{ fontFamily: 'var(--font-ibm-mono)', fontSize: 8, letterSpacing: '0.06em', color: '#8A8068', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.3 }}>QR<br />lote</span>
              </div>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 12.5, lineHeight: 1.5, color: '#6E695C' }}>
                Cada lote tendrá su QR y link individual para compartir y consultar desde el celular.
              </span>
            </div>
          </div>
        </div>

        {/* Technical data */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 'clamp(24px,4vw,44px)', marginTop: 'clamp(34px,5vw,56px)' }}>

          {/* Left: ficha + EPDs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 18, margin: 0, color: '#23211B', borderBottom: '1px solid #C3BBA8', paddingBottom: 8 }}>
              Datos del animal
            </h3>
            <div>
              {fichaRows.map((r) => (
                <div key={r.k} style={rowStyle}>
                  <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E695C' }}>{r.k}</span>
                  <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 13.5, color: '#23211B', textAlign: 'right' }}>{r.v}</span>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 18, margin: '14px 0 0', color: '#23211B', borderBottom: '1px solid #C3BBA8', paddingBottom: 8 }}>
              EPDs
            </h3>
            <div style={{ border: '1px solid #C3BBA8', display: 'grid', gridTemplateColumns: `repeat(${lote.epd.length},1fr)` }}>
              {lote.epd.map((e) => (
                <div key={e.s} style={{ padding: '12px 8px', textAlign: 'center', borderRight: '1px solid #E2DAC9', borderBottom: '1px solid #E2DAC9', background: '#FBF9F3' }}>
                  <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6E4A2B', marginBottom: 5 }}>{e.s}</div>
                  <div style={{ fontFamily: 'var(--font-ibm-mono)', fontWeight: 600, fontSize: 17, color: '#23211B' }}>{e.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: genealogy + observaciones */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 18, margin: 0, color: '#23211B', borderBottom: '1px solid #C3BBA8', paddingBottom: 8 }}>
              Genealogía
            </h3>
            <div>
              {genealogiaRows.map((g) => (
                <div key={g.k} style={rowStyle}>
                  <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E695C' }}>{g.k}</span>
                  <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 13.5, color: '#23211B', textAlign: 'right' }}>{g.v}</span>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 18, margin: '14px 0 0', color: '#23211B', borderBottom: '1px solid #C3BBA8', paddingBottom: 8 }}>
              Observaciones
            </h3>
            <p style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 14, lineHeight: 1.6, color: '#3F3B32', margin: 0 }}>
              {lote.obs}
            </p>

            <div style={{ border: '1px solid #C3BBA8', background: '#FBF9F3', padding: '16px 18px', marginTop: 6 }}>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E4A2B', display: 'block', marginBottom: 6 }}>Recomendación de uso</span>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 15, lineHeight: 1.5, color: '#23211B' }}>{lote.rec}</span>
            </div>
          </div>
        </div>

        {/* Bottom actions */}
        <div style={{ marginTop: 'clamp(30px,4vw,48px)', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', borderTop: '1px solid #C3BBA8', paddingTop: 24 }}>
          <button
            onClick={onGoCatalog}
            style={{ background: 'transparent', border: '1px solid #21392A', color: '#21392A', cursor: 'pointer', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '13px 22px', borderRadius: 2 }}
          >
            ← Volver al catálogo
          </button>
          <a
            href={waLote(lote.lote, lote.rp)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#21392A', color: '#EFE9DC', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '13px 22px', borderRadius: 2 }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#8FBF7F', display: 'inline-block' }} />
            Consultar por este lote
          </a>
        </div>
      </div>
    </main>
  );
}
