'use client';

export default function HistoriaSection() {
  return (
    <section id="historia" style={{ background: '#EFE9DC' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: 'clamp(44px,5vw,72px) 22px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>Las cabañas</span>
          <span style={{ flex: 1, height: 1, background: '#C3BBA8' }} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(21px,2.4vw,28px)', lineHeight: 1.1, margin: '0 0 22px', color: '#23211B' }}>
          Hereford con Historia
        </h2>
        <p style={{ fontFamily: 'var(--font-ibm-serif)', fontSize: 'clamp(17px,1.8vw,20px)', lineHeight: 1.6, color: '#3F3B32', margin: '0 0 28px', maxWidth: '42em' }}>
          Dos cabañas con trayectoria en la ganadería uruguaya, unidas por la tradición Hereford y la selección genética orientada a la producción y funcionalidad de campo.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 22 }}>
          <div style={{ border: '1px solid #C3BBA8', background: '#FBF9F3', padding: '22px 24px' }}>
            <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B', marginBottom: 8 }}>
              Rincón de Francia
            </div>
            <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 14, color: '#23211B', marginBottom: 6 }}>
              Joaquín Zabaleta Stirling
            </div>
            <p style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5, lineHeight: 1.55, color: '#4A463C', margin: 0 }}>
              Genética Hereford y Polled Hereford seleccionada en Young, Río Negro. Énfasis en pigmentación, aptitud maternal y funcionalidad para el campo. Programas de cruzamiento con padres internacionales (NJW) y nacionales de primer nivel.
            </p>
          </div>
          <div style={{ border: '1px solid #C3BBA8', background: '#FBF9F3', padding: '22px 24px' }}>
            <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B', marginBottom: 8 }}>
              Manguera Azul
            </div>
            <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 14, color: '#23211B', marginBottom: 6 }}>
              Ing. Guzmán Tellechea Otero
            </div>
            <p style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 13.5, lineHeight: 1.55, color: '#4A463C', margin: 0 }}>
              Polled Hereford de alta genética con reconocimiento en índices de cría y desarrollo. Uso sistemático de padres de probada performance (Paraiso Durango, Catapult TE, Bolder) con sólida base materna.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
