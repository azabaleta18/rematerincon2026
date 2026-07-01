'use client';

const INFO = [
  { label: 'Fecha', value: 'Martes 13 de octubre de 2026' },
  { label: 'Lugar', value: 'Rincón de Francia, Young, Río Negro' },
  { label: 'Hora', value: 'A confirmar' },
  { label: 'Modalidad', value: 'A confirmar (presencial / online)' },
  { label: 'Categoría', value: 'Toros Hereford y Polled Hereford' },
  { label: 'Contacto', value: 'WhatsApp +598 98 352 367' },
];

export default function InfoSection() {
  return (
    <section id="datos" style={{ background: '#EFE9DC' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(32px,4vw,52px) 22px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 18 }}>
          <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 17, margin: 0, color: '#23211B' }}>Datos del remate</h2>
          <span style={{ flex: 1, height: 1, background: '#C3BBA8' }} />
        </div>
        <div style={{ border: '1px solid #C3BBA8', background: '#FBF9F3', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))' }}>
          {INFO.map((d) => (
            <div key={d.label} style={{ padding: '18px 20px', borderRight: '1px solid #E2DAC9', borderBottom: '1px solid #E2DAC9' }}>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E4A2B', marginBottom: 6 }}>{d.label}</div>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 14.5, lineHeight: 1.35, color: '#23211B' }}>{d.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
