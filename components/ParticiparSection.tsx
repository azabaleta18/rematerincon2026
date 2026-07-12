'use client';

import { waGeneral, waCondiciones } from '@/lib/whatsapp';

const PASOS = [
  { n: '1', titulo: 'Revisar el catálogo digital', texto: 'Recorré los lotes disponibles, fichas y EPDs Panamericano 2025 desde el celular o desktop.' },
  { n: '2', titulo: 'Consultar por los lotes de interés', texto: 'Escribinos por WhatsApp indicando el número de lote — el mensaje incluye los RPs automáticamente.' },
  { n: '3', titulo: 'Coordinar condiciones y modalidad', texto: '180 días libres. Descuentos: 5% contado, 2% preofertando, 3% por 6+ toros, 1.5% por 3+ toros.' },
  { n: '4', titulo: 'Participar el día del remate', texto: 'Martes 13 de octubre, 15 hs. en Ruta 3, Km 293 – Young, Río Negro. Transmite Paisano TV.' },
];

const CONDICIONES = [
  '180 días libres',
  '5% al contado',
  '2% preofertando',
  '3% por 6+ toros',
  '1.5% por 3+ toros',
  'Transmisión Paisano TV',
];

interface Props { isMobile: boolean }

export default function ParticiparSection({ isMobile }: Props) {
  return (
    <section id="participar" style={{ background: '#E8E1D1', borderTop: '1px solid #D8D1C1', borderBottom: '1px solid #D8D1C1' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '0.85fr 1.15fr', gap: 'clamp(32px,4vw,64px)', alignItems: 'start', maxWidth: 1200, margin: '0 auto', padding: 'clamp(44px,5vw,72px) 22px' }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>Participación</span>
          <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(21px,2.4vw,28px)', lineHeight: 1.1, margin: 0, color: '#23211B' }}>
            Cómo participar del remate
          </h2>
          <p style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 15, lineHeight: 1.55, color: '#4A463C', margin: '2px 0 10px' }}>
            Rematan Romualdo &amp; Cía y Carlos F. Indarte Negocios Rurales. Condiciones 180 días libres con descuentos por contado y volumen.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href={waGeneral} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#21392A', color: '#EFE9DC', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '13px 22px', borderRadius: 2 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#8FBF7F', display: 'inline-block' }} />
              Consultar por WhatsApp
            </a>
            <a href={waCondiciones} target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', background: 'transparent', color: '#21392A', border: '1px solid #21392A', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '12px 20px', borderRadius: 2 }}>
              Ver condiciones
            </a>
          </div>
        </div>

        {/* Right: pasos */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {PASOS.map((p) => (
            <div key={p.n} style={{ display: 'flex', gap: 16, padding: '16px 0', borderTop: '1px solid #C3BBA8' }}>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 800, fontSize: 15, color: '#FBF9F3', background: '#21392A', width: 30, height: 30, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {p.n}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 15, color: '#23211B' }}>{p.titulo}</span>
                <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5, lineHeight: 1.5, color: '#5A554A' }}>{p.texto}</span>
              </div>
            </div>
          ))}

          <div style={{ borderTop: '1px solid #C3BBA8', paddingTop: 18, marginTop: 6 }}>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9A9384', display: 'block', marginBottom: 10 }}>
              Condiciones confirmadas
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {CONDICIONES.map((x) => (
                <span key={x} style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 12, color: '#5A554A', border: '1px solid #C3BBA8', background: '#FBF9F3', padding: '7px 12px', borderRadius: 2 }}>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
