'use client';

import Image from 'next/image';
import { waGeneral } from '@/lib/whatsapp';

interface Props {
  onGoCatalog: () => void;
  isMobile: boolean;
}

export default function HeroSection({ onGoCatalog, isMobile }: Props) {
  return (
    <section id="inicio" style={{ background: '#EFE9DC', borderBottom: '1px solid #C3BBA8' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1.1fr 0.9fr',
        maxWidth: 1200, margin: '0 auto',
        minHeight: isMobile ? 'auto' : 440,
        alignItems: 'stretch',
      }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'clamp(36px,5vw,64px) clamp(22px,3vw,48px) clamp(36px,5vw,64px) 22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 11, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>Remate 2026</span>
            <span style={{ width: 26, height: 1, background: '#6E4A2B' }} />
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 500, fontSize: 12.5, letterSpacing: '0.02em', color: '#6E695C' }}>Hereford con historia</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(27px,3.2vw,40px)', lineHeight: 1.15, margin: '0 0 18px', color: '#23211B' }}>
            Remate Rincón de Francia 2026
          </h1>

          <p style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 'clamp(15px,1.4vw,17px)', lineHeight: 1.55, color: '#4A463C', margin: '0 0 26px', maxWidth: '34em' }}>
            Toros Hereford y Polled Hereford seleccionados para producir en condiciones reales de campo.
          </p>

          {/* Date / place card */}
          <div style={{ display: 'flex', gap: 0, border: '1px solid #C3BBA8', background: '#FBF9F3', marginBottom: 28, maxWidth: 440 }}>
            <div style={{ flex: 1, padding: '14px 18px', borderRight: '1px solid #D8D1C1' }}>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E4A2B', marginBottom: 4 }}>Fecha</div>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 14, color: '#23211B' }}>Martes 13 de octubre</div>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 500, fontSize: 13, color: '#6E695C' }}>2026</div>
            </div>
            <div style={{ flex: 1, padding: '14px 18px' }}>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6E4A2B', marginBottom: 4 }}>Lugar</div>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 14, color: '#23211B' }}>Rincón de Francia</div>
              <div style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 500, fontSize: 13, color: '#6E695C' }}>Young, Río Negro</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              onClick={onGoCatalog}
              style={{ background: '#21392A', color: '#EFE9DC', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12.5, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '14px 26px', borderRadius: 2 }}
            >
              Ver catálogo
            </button>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'transparent', color: '#21392A', border: '1px solid #21392A', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12.5, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '13px 22px', borderRadius: 2 }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#3F7A4F', display: 'inline-block' }} />
              Consultar por WhatsApp
            </a>
          </div>
        </div>

        {/* Right: photo */}
        <div style={{ position: 'relative', borderLeft: isMobile ? 'none' : '1px solid #C3BBA8', minHeight: isMobile ? 260 : 'auto', overflow: 'hidden' }}>
          <Image
            src="/toros.jpg"
            alt="Toros Hereford — Rincón de Francia"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Gradient overlay — izquierda hacia el texto */}
          {!isMobile && (
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #EFE9DC 0%, transparent 18%)' }} />
          )}
        </div>
      </div>
    </section>
  );
}
