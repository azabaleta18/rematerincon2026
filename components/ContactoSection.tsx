'use client';

import { useState } from 'react';
import { waGeneral } from '@/lib/whatsapp';

interface Props { isMobile: boolean }

export default function ContactoSection({ isMobile }: Props) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  const inputStyle: React.CSSProperties = {
    fontSize: 15, padding: '12px 13px', border: '1px solid #C3BBA8',
    borderRadius: 2, background: '#FBF9F3', color: '#23211B', outline: 'none', width: '100%',
  };

  const labelStyle: React.CSSProperties = {
    display: 'flex', flexDirection: 'column', gap: 6,
  };

  const labelTextStyle: React.CSSProperties = {
    fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10,
    letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6E4A2B',
  };

  return (
    <section id="contacto" style={{ background: '#E8E1D1', borderTop: '1px solid #D8D1C1' }}>
      <div style={{ maxWidth: 820, margin: '0 auto', padding: 'clamp(44px,5vw,76px) 22px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
          <span style={{ fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 10.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#6E4A2B' }}>Interesados</span>
          <span style={{ flex: 1, height: 1, background: '#C3BBA8' }} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 'clamp(21px,2.4vw,27px)', lineHeight: 1.1, margin: '0 0 22px', color: '#23211B' }}>
          Recibir información del remate
        </h2>

        {sent ? (
          <div style={{ background: '#FBF9F3', border: '1px solid #21392A', borderRadius: 2, padding: '36px 28px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-ibm-serif)', fontWeight: 600, fontSize: 19, color: '#21392A' }}>Gracias por tu consulta.</span>
            <span style={{ fontFamily: 'var(--font-ibm-sans)', fontSize: 15, lineHeight: 1.5, color: '#4A463C', maxWidth: '36em' }}>
              Recibimos tus datos y te contactaremos con la información del remate. También podés escribirnos directamente por WhatsApp.
            </span>
            <a href={waGeneral} target="_blank" rel="noopener noreferrer"
              style={{ alignSelf: 'flex-start', marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 8, background: '#21392A', color: '#EFE9DC', textDecoration: 'none', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', padding: '12px 20px', borderRadius: 2 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#8FBF7F', display: 'inline-block' }} />
              Escribir por WhatsApp
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16, gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>
            <label style={labelStyle}>
              <span style={labelTextStyle}>Nombre</span>
              <input type="text" required placeholder="Nombre y apellido" style={inputStyle} />
            </label>
            <label style={labelStyle}>
              <span style={labelTextStyle}>Teléfono</span>
              <input type="tel" placeholder="099 000 000" style={inputStyle} />
            </label>
            <label style={labelStyle}>
              <span style={labelTextStyle}>Departamento / zona</span>
              <input type="text" placeholder="Ej. Río Negro" style={inputStyle} />
            </label>
            <label style={labelStyle}>
              <span style={labelTextStyle}>Lote de interés</span>
              <input type="text" placeholder="Ej. Lote 12" style={inputStyle} />
            </label>
            <label style={{ ...labelStyle, gridColumn: '1 / -1' }}>
              <span style={labelTextStyle}>Qué tipo de toro busca</span>
              <select style={inputStyle}>
                <option>Facilidad de parto / para vaquillonas</option>
                <option>Mayor desarrollo</option>
                <option>Equilibrio funcional</option>
                <option>Polled Hereford</option>
                <option>Hereford</option>
                <option>Aún no lo defino</option>
              </select>
            </label>
            <label style={{ ...labelStyle, gridColumn: '1 / -1' }}>
              <span style={labelTextStyle}>Mensaje</span>
              <textarea rows={3} placeholder="Contanos qué estás buscando"
                style={{ ...inputStyle, resize: 'vertical', fontFamily: 'var(--font-ibm-sans)' }} />
            </label>
            <button type="submit"
              style={{ gridColumn: '1 / -1', justifySelf: 'start', background: '#21392A', color: '#EFE9DC', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12.5, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '15px 32px', borderRadius: 2 }}>
              Enviar consulta
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
