'use client';

import { waGeneral } from '@/lib/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={waGeneral}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed', right: 16, bottom: 16, zIndex: 60,
        display: 'inline-flex', alignItems: 'center', gap: 9,
        background: '#21392A', color: '#EFE9DC', textDecoration: 'none',
        fontFamily: 'var(--font-ibm-sans)', fontWeight: 700, fontSize: 12,
        letterSpacing: '0.05em', textTransform: 'uppercase',
        padding: '13px 18px', borderRadius: 3,
        boxShadow: '0 4px 14px -6px rgba(0,0,0,0.4)',
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#8FBF7F', display: 'inline-block' }} />
      WhatsApp
    </a>
  );
}
