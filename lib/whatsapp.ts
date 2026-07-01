const PHONE = '59898352367';

export function waUrl(text: string): string {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
}

export const waGeneral = waUrl('Hola, quiero consultar por el Remate Rincón de Francia 2026.');
export const waCondiciones = waUrl('Hola, quiero conocer las condiciones del Remate Rincón de Francia 2026.');

export function waLote(lote: number, rp: string): string {
  return waUrl(
    `Hola, quiero consultar por el Lote ${lote} (RP ${rp}) del Remate Rincón de Francia 2026.`
  );
}

export function waShare(lote: number, raza: string, rp: string): string {
  return waUrl(
    `Mirá este lote del Remate Rincón de Francia 2026 — Lote ${lote}, ${raza}, RP ${rp}.`
  );
}
