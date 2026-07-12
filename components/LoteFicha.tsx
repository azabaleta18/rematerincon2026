'use client';

import Image from 'next/image';
import type { Lote, Animal } from '@/lib/types';
import { waLote, waShare } from '@/lib/whatsapp';

interface Props {
  lote: Lote;
  onGoCatalog: () => void;
  isMobile: boolean;
}

const EPD_COLS: { key: keyof Animal['epd']; label: string; highlight?: boolean }[] = [
  { key: 'nac',    label: 'NAC' },
  { key: 'dest',   label: 'DEST' },
  { key: 'mes18',  label: '18M',   highlight: true },
  { key: 'pa',     label: 'PA' },
  { key: 'leche',  label: 'LECHE' },
  { key: 'aob',    label: 'AOB' },
  { key: 'grasa',  label: 'GRASA' },
  { key: 'ce',     label: 'CE' },
  { key: 'iCria',  label: 'I.CRÍA', highlight: true },
  { key: 'iCom',   label: 'I.COM',  highlight: true },
  { key: 'ceCm',   label: 'CE cm' },
];

const thBase: React.CSSProperties = {
  fontFamily: 'var(--font-ibm-sans)',
  fontWeight: 700,
  fontSize: 9.5,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: '#6E4A2B',
  padding: '10px 11px',
  textAlign: 'center',
  whiteSpace: 'nowrap',
  borderBottom: '2px solid #C3BBA8',
  background: '#F0EBE0',
};

const tdBase: React.CSSProperties = {
  fontFamily: 'var(--font-ibm-mono)',
  fontSize: 12,
  padding: '9px 10px',
  textAlign: 'center',
  borderBottom: '1px solid #E2DAC9',
  color: '#23211B',
  whiteSpace: 'nowrap',
};

const tdLeft: React.CSSProperties = {
  ...tdBase,
  textAlign: 'left',
  fontFamily: 'var(--font-ibm-sans)',
  fontSize: 12.5,
};

export default function LoteFicha({ lote, onGoCatalog, isMobile }: Props) {
  const rps = lote.animales.map((a) => a.rp);

  const tipos = lote.animales.map((a) => a.tipo);
  const mochoCount = tipos.filter((t) => t === 'Mocho').length;
  const astadoCount = tipos.filter((t) => t === 'Astado').length;
  const tipoStr =
    mochoCount > 0 && astadoCount === 0
      ? `${mochoCount} toro${mochoCount > 1 ? 's' : ''} Mocho`
      : astadoCount > 0 && mochoCount === 0
        ? `${astadoCount} toro${astadoCount > 1 ? 's' : ''} Astado`
        : `${mochoCount} Mocho, ${astadoCount} Astado`;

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

          {/* Gallery */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ position: 'relative', aspectRatio: '4/3', border: '1px solid #C3BBA8', overflow: 'hidden' }}>
              <Image
                src="/toros.jpg"
                alt={`Lote ${lote.lote} — foto principal`}
                fill
                style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                priority
                sizes="(max-width: 768px) 100vw, 520px"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ position: 'relative', aspectRatio: '1/1', border: '1px solid #C3BBA8', overflow: 'hidden' }}>
                  <Image
                    src="/toros.jpg"
                    alt={`Lote ${lote.lote} — foto ${i + 2}`}
                    fill
                    style={{ objectFit: 'cover', objectPosition: `${20 + i * 30}% 25%` }}
                    sizes="160px"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: lote.cabana === 'Rincón de Francia' ? '#21392A' : '#6E4A2B', border: `1px solid ${lote.cabana === 'Rincón de Francia' ? '#21392A' : '#6E4A2B'}`, padding: '4px 9px', borderRadius: 2 }}>
                {lote.cabana}
              </span>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 13, color: '#6E695C' }}>{tipoStr}</span>
            </div>

            <h1 style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 'clamp(32px,4.4vw,44px)', lineHeight: 1, margin: 0, color: '#23211B' }}>
              Lote {lote.lote}
            </h1>

            {lote.destacadoLabel && (
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5, lineHeight: 1.5, color: '#4A463C' }}>
                <span style={{ color: '#6E4A2B', fontWeight: 700 }}>Destacado: </span>
                {lote.destacadoLabel}
              </div>
            )}

            <div style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13, color: '#5A554A', lineHeight: 1.55 }}>
              {lote.highlights.map((h, i) => (
                <div key={i} style={{ display: 'flex', gap: 7, alignItems: 'flex-start', padding: '3px 0' }}>
                  <span style={{ color: '#C3BBA8', lineHeight: 1.6 }}>—</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* WA contact box */}
            <div style={{ border: '1px solid #21392A', background: '#FBF9F3', borderRadius: 2, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 9, marginTop: 4 }}>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 14, color: '#21392A' }}>Consultar por este lote</span>
              <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13, lineHeight: 1.45, color: '#5A554A' }}>
                El mensaje incluirá los RPs {rps.join(', ')} al contacto de {lote.cabana}.
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginTop: 2 }}>
                <a
                  href={waLote(lote.lote, rps, lote.cabana)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ flex: 1, minWidth: 170, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#21392A', color: '#EFE9DC', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '13px 18px', borderRadius: 2 }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#8FBF7F', display: 'inline-block' }} />
                  Consultar por WhatsApp
                </a>
                <a
                  href={waShare(lote.lote, lote.cabana)}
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
                Cada lote tendrá su QR y link individual para compartir.
              </span>
            </div>
          </div>
        </div>

        {/* EPD Panamericano 2025 table */}
        <div style={{ marginTop: 'clamp(34px,5vw,56px)' }}>
          <h3 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 20, margin: '0 0 14px', color: '#23211B', borderBottom: '1px solid #C3BBA8', paddingBottom: 9 }}>
            EPD Panamericano 2025
          </h3>
          <div style={{ overflowX: 'auto', border: '1px solid #C3BBA8', borderRadius: 2 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#FBF9F3', minWidth: 900 }}>
              <thead>
                <tr>
                  <th style={{ ...thBase, textAlign: 'left', minWidth: 65 }}>RP</th>
                  <th style={{ ...thBase, textAlign: 'left', minWidth: 60 }}>Tipo</th>
                  <th style={{ ...thBase, textAlign: 'left', minWidth: 85 }}>Nacido</th>
                  <th style={{ ...thBase, textAlign: 'left', minWidth: 170 }}>Padre</th>
                  <th style={{ ...thBase, textAlign: 'left', minWidth: 170 }}>Abuelo M.</th>
                  {EPD_COLS.map((c) => (
                    <th key={c.key} style={{ ...thBase, color: c.highlight ? '#21392A' : '#6E4A2B', minWidth: c.key === 'iCria' || c.key === 'iCom' ? 62 : 48 }}>
                      {c.label}
                    </th>
                  ))}
                  <th style={{ ...thBase, minWidth: 55 }}>OI/OD</th>
                </tr>
              </thead>
              <tbody>
                {lote.animales.map((a, i) => (
                  <tr key={a.rp} style={{ background: i % 2 === 0 ? '#FBF9F3' : '#F5F1E7' }}>
                    <td style={{ ...tdLeft, fontWeight: 700, color: '#21392A' }}>{a.rp}</td>
                    <td style={{ ...tdLeft, color: a.tipo === 'Mocho' ? '#21392A' : '#6E4A2B', fontWeight: 600 }}>{a.tipo}</td>
                    <td style={tdLeft}>{a.fecha}</td>
                    <td style={{ ...tdLeft, fontSize: 12, color: '#4A463C' }}>{a.padre}</td>
                    <td style={{ ...tdLeft, fontSize: 11, color: '#6E695C' }}>{a.abueloMaterno}</td>
                    {EPD_COLS.map((c) => {
                      const val = a.epd[c.key];
                      const isHigh = c.highlight && typeof val === 'number' &&
                        val === Math.max(...lote.animales.map((x) => x.epd[c.key] as number));
                      return (
                        <td key={c.key} style={{ ...tdBase, color: isHigh ? '#6E4A2B' : '#23211B', fontWeight: isHigh ? 700 : 500 }}>
                          {typeof val === 'number' && val < 0 ? val.toString() : val}
                        </td>
                      );
                    })}
                    <td style={{ ...tdBase, fontSize: 11 }}>{a.epd.pigOI}/{a.epd.pigOD}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 10.5, color: '#9A9384', marginTop: 7, letterSpacing: '0.02em' }}>
            EPD Panamericano 2025 — Valores resaltados indican el mayor del lote en esa columna.
          </div>
        </div>

        {/* Observaciones */}
        {lote.obs && (
          <div style={{ marginTop: 'clamp(24px,3vw,36px)' }}>
            <h3 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 18, margin: '0 0 10px', color: '#23211B', borderBottom: '1px solid #C3BBA8', paddingBottom: 8 }}>
              Observaciones
            </h3>
            <p style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 14.5, lineHeight: 1.65, color: '#3F3B32', margin: 0 }}>
              {lote.obs}
            </p>
          </div>
        )}

        {/* Bottom actions */}
        <div style={{ marginTop: 'clamp(30px,4vw,48px)', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', borderTop: '1px solid #C3BBA8', paddingTop: 24 }}>
          <button
            onClick={onGoCatalog}
            style={{ background: 'transparent', border: '1px solid #21392A', color: '#21392A', cursor: 'pointer', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '13px 22px', borderRadius: 2 }}
          >
            ← Volver al catálogo
          </button>
          <a
            href={waLote(lote.lote, rps, lote.cabana)}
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
