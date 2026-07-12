const PHONE_RDF = '59898707996'; // Joaquín Zabaleta — Rincón de Francia
const PHONE_MA  = '59899641517'; // Ignacio Tellechea — Manguera Azul

function waUrl(text: string, phone = PHONE_RDF): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const waGeneral = waUrl(
  'Hola, quiero consultar por el Remate 2026 "Hereford con Historia" — Rincón de Francia / Manguera Azul.'
);

export const waCondiciones = waUrl(
  'Hola, quiero conocer las condiciones del Remate 2026 "Hereford con Historia".'
);

export function waLote(lote: number, rps: string[], cabana: string): string {
  const phone = cabana === 'Manguera Azul' ? PHONE_MA : PHONE_RDF;
  const rpStr = rps.map((rp) => `RP ${rp}`).join(', ');
  return waUrl(
    `Hola, quiero consultar por el Lote ${lote} (${rpStr}) del Remate 2026 "Hereford con Historia".`,
    phone
  );
}

export function waShare(lote: number, cabana: string): string {
  const phone = cabana === 'Manguera Azul' ? PHONE_MA : PHONE_RDF;
  return waUrl(
    `Mirá este lote del Remate 2026 "Hereford con Historia" — Lote ${lote}, ${cabana}.`,
    phone
  );
}
