'use client';

interface Props { isMobile: boolean }

export default function UbicacionSection({ isMobile }: Props) {
  return (
    <section id="ubicacion" style={{ background: '#EFE9DC' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '0.85fr 1.15fr', gap: 'clamp(28px,4vw,52px)', alignItems: isMobile ? 'start' : 'stretch', maxWidth: 1200, margin: '0 auto', padding: 'clamp(44px,5vw,72px) 22px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>Ubicación</span>
          <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(21px,2.4vw,27px)', lineHeight: 1.1, margin: 0, color: '#23211B' }}>
            Rincón de Francia
          </h2>
          <p style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 16, lineHeight: 1.5, color: '#4A463C', margin: 0 }}>
            Young, Río Negro<br />Uruguay
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Young+Rio+Negro+Uruguay"
            target="_blank"
            rel="noopener noreferrer"
            style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 8, background: '#21392A', color: '#EFE9DC', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '13px 22px', borderRadius: 2, marginTop: 4 }}
          >
            Abrir en Google Maps
          </a>
        </div>

        <div className="photo-placeholder" style={{ position: 'relative', minHeight: 240, border: '1px solid #C3BBA8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'var(--font-ibm-mono)', fontSize: 10.5, letterSpacing: '0.08em', color: '#8A8068', textTransform: 'uppercase', border: '1px solid #C3BBA8', background: 'rgba(251,249,243,0.7)', padding: '8px 13px' }}>
            [ mapa — ubicación del establecimiento ]
          </span>
        </div>
      </div>
    </section>
  );
}
