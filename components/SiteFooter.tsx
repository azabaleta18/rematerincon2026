'use client';

import { waGeneral } from '@/lib/whatsapp';

interface Props {
  onGoCatalog: () => void;
  isMobile: boolean;
}

export default function SiteFooter({ onGoCatalog, isMobile }: Props) {
  return (
    <footer style={{ background: '#21392A', color: 'rgba(239,233,220,0.82)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.5fr 1fr 1fr', gap: isMobile ? 24 : 32, maxWidth: 1200, margin: '0 auto', padding: 'clamp(40px,5vw,60px) 22px 28px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 19, color: '#EFE9DC' }}>
            Hereford con Historia 2026
          </span>
          <span style={{ fontFamily: 'var(--font-ibm-serif)', fontStyle: 'italic', fontSize: 14, color: 'rgba(239,233,220,0.6)' }}>
            26° Remate conjunto Rincón de Francia · Manguera Azul
          </span>
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 12, color: 'rgba(239,233,220,0.55)' }}>Rematan: Romualdo &amp; Cía</span>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 12, color: 'rgba(239,233,220,0.55)' }}>Carlos F. Indarte Negocios Rurales</span>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 12, color: 'rgba(239,233,220,0.55)' }}>Transmite: Paisano TV</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(239,233,220,0.55)' }}>Remate</span>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5 }}>Martes 13 de octubre de 2026</span>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5 }}>Ruta 3, Km 293 · Young, Río Negro</span>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5 }}>15 hs. · 180 días libres</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(239,233,220,0.55)' }}>Contacto</span>
          <a href={waGeneral} target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5, textDecoration: 'none', color: 'rgba(239,233,220,0.82)' }}>
            Joaquín Zabaleta · 098 707 996
          </a>
          <a href="https://wa.me/59899641517" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5, textDecoration: 'none', color: 'rgba(239,233,220,0.82)' }}>
            Ignacio Tellechea · 099 641 517
          </a>
          <button
            onClick={onGoCatalog}
            style={{ alignSelf: 'flex-start', marginTop: 5, background: 'none', border: '1px solid rgba(239,233,220,0.3)', color: '#EFE9DC', cursor: 'pointer', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '9px 15px', borderRadius: 2 }}
          >
            Ver catálogo
          </button>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(239,233,220,0.14)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 22px', fontFamily: 'var(--font-ibm-sans)', fontSize: 11, letterSpacing: '0.03em', color: 'rgba(239,233,220,0.5)' }}>
          © 2026 Rincón de Francia · Manguera Azul · Genética Hereford y Polled Hereford · Uruguay
        </div>
      </div>
    </footer>
  );
}
