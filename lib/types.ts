export interface EPDPanamericano {
  nac: number;
  dest: number;
  mes18: number;
  pa: number;
  leche: number;
  aob: number;
  grasa: number;
  ce: number;
  iCria: number;
  iCom: number;
  pigOI: number;
  pigOD: number;
  ceCm: number;
}

export interface Animal {
  rp: string;
  tipo: 'Mocho' | 'Astado';
  fecha: string;
  padre: string;
  abueloMaterno: string;
  epd: EPDPanamericano;
}

export interface Lote {
  id: number;
  lote: number;
  cabana: 'Rincón de Francia' | 'Manguera Azul';
  animales: Animal[];
  destacadoLabel?: string;
  highlights: string[];
  tags: string[];
  obs?: string;
}

export type View = 'home' | 'lote';
export type Filter =
  | 'todos'
  | 'destacados'
  | 'rdf'
  | 'ma'
  | 'polled'
  | 'hereford'
  | 'desarrollo';
