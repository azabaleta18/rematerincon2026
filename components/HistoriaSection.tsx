'use client';

export default function HistoriaSection() {
  return (
    <section id="historia" style={{ background: '#EFE9DC' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: 'clamp(44px,5vw,72px) 22px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>La cabaña</span>
          <span style={{ flex: 1, height: 1, background: '#C3BBA8' }} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(21px,2.4vw,28px)', lineHeight: 1.1, margin: '0 0 14px', color: '#23211B' }}>
          Una cabaña con historia
        </h2>
        <p style={{ fontFamily: 'var(--font-ibm-serif)', fontSize: 'clamp(17px,1.8vw,20px)', lineHeight: 1.6, color: '#3F3B32', margin: 0, maxWidth: '42em' }}>
          Rincón de Francia forma parte de la tradición ganadera uruguaya, con generaciones dedicadas a la selección de genética Hereford funcional, adaptada al campo y orientada a la producción.
        </p>
      </div>
    </section>
  );
}
