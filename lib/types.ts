export interface EPD {
  s: string;
  v: string;
}

export interface Lote {
  id: number;
  lote: number;
  rp: string;
  raza: 'Hereford' | 'Polled Hereford';
  padre: string;
  madre: string;
  abuelo: string;
  nacido: string;
  pn: string;
  pd: string;
  pa: string;
  pig: string;
  destacadoLabel?: string;
  highlights: string[];
  tags: string[];
  epd: EPD[];
  obs: string;
  rec: string;
}

export interface InfoItem {
  label: string;
  value: string;
}

export interface Paso {
  n: string;
  titulo: string;
  texto: string;
}

export type View = 'home' | 'lote';
export type Filter =
  | 'todos'
  | 'destacados'
  | 'vaquillonas'
  | 'bajopeso'
  | 'desarrollo'
  | 'polled'
  | 'hereford';
