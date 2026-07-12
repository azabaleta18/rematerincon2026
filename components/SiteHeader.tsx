'use client';

import { waGeneral } from '@/lib/whatsapp';

interface Props {
  onGoHome: () => void;
  onGoSection: (id: string) => void;
  showNav: boolean;
}

const NAV = [
  { label: 'Inicio', id: 'inicio' },
  { label: 'Catálogo', id: 'catalogo' },
  { label: 'Cómo participar', id: 'participar' },
  { label: 'Ubicación', id: 'ubicacion' },
  { label: 'Contacto', id: 'contacto' },
];

export default function SiteHeader({ onGoHome, onGoSection, showNav }: Props) {
  return (
    <>
      {/* Top bar */}
      <div style={{ background: '#21392A', color: '#EFE9DC' }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '8px 22px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 12, flexWrap: 'wrap', textAlign: 'center',
        }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(239,233,220,0.92)' }}>
            26° Remate — Hereford con Historia
          </span>
          <span style={{ color: 'rgba(239,233,220,0.4)' }}>·</span>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'rgba(239,233,220,0.92)' }}>
            Martes 13 de octubre de 2026
          </span>
          <span style={{ color: 'rgba(239,233,220,0.4)' }}>·</span>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'rgba(239,233,220,0.92)' }}>
            Ruta 3, Km 293 · Young, Río Negro
          </span>
        </div>
      </div>

      {/* Main header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: '#EFE9DC', borderBottom: '1px solid #C3BBA8',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '0 22px',
          minHeight: 66, display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 18, flexWrap: 'wrap',
        }}>
          <button
            onClick={onGoHome}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1, background: 'none', border: 'none', cursor: 'pointer', padding: '14px 0', textAlign: 'left' }}
          >
            <span style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 20, lineHeight: 1.05, color: '#21392A' }}>
              Rincón de Francia
            </span>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6E4A2B', marginTop: 3 }}>
              Hereford con Historia · Young, Río Negro
            </span>
          </button>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '8px 0' }}>
            {showNav && NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => onGoSection(n.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ibm-sans)', fontWeight: 600, fontSize: 12, letterSpacing: '0.06em', color: '#3C3A31', padding: '6px 0' }}
              >
                {n.label}
              </button>
            ))}
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#21392A', color: '#EFE9DC', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 11.5, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '10px 16px', borderRadius: 2 }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#8FBF7F', display: 'inline-block' }} />
              WhatsApp
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
