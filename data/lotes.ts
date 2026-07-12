import type { Lote } from '@/lib/types';

export const lotes: Lote[] = [
  {
    id: 1,
    lote: 1,
    cabana: 'Rincón de Francia',
    destacadoLabel: 'I. Cría sobresaliente · Todos Mocho',
    highlights: ['I.Cría máx 172 (RP 1607)', 'I.Com máx 168 (RP 1624)', '3 toros Polled Hereford'],
    tags: ['destacados', 'rdf', 'polled', 'desarrollo'],
    obs: 'RP 1607, hijo de NJW Authority, lidera en I.Cría (172) y presenta una de las mejores AOB del lote. RP 1624 destaca en I.Com (168). Los tres son Mocho, facilitando cruzamiento con vaquillonas.',
    animales: [
      {
        rp: '1607', tipo: 'Mocho', fecha: '28/03/2023',
        padre: 'NJW Authority', abueloMaterno: 'Vallebingo',
        epd: { nac: 1.2, dest: 31.2, mes18: 54.5, pa: 53.8, leche: 11.7, aob: 3.55, grasa: 0.13, ce: 0.9, iCria: 172, iCom: 128, pigOI: 100, pigOD: 100, ceCm: 39.5 },
      },
      {
        rp: '1612', tipo: 'Mocho', fecha: '02/04/2023',
        padre: 'Hormiga Cascarilla', abueloMaterno: 'Vallebingo',
        epd: { nac: 1.0, dest: 23.5, mes18: 46.1, pa: 47.9, leche: 6.4, aob: 1.74, grasa: 0.36, ce: 0.9, iCria: 116, iCom: 137, pigOI: 0, pigOD: 0, ceCm: 44.0 },
      },
      {
        rp: '1624', tipo: 'Mocho', fecha: '10/09/2023',
        padre: 'Hormiga Cascarilla', abueloMaterno: 'Rincon DF Revolution Pivision 848',
        epd: { nac: 2.4, dest: 29.1, mes18: 55.4, pa: 43.8, leche: 5.6, aob: 2.97, grasa: 0.33, ce: 1.1, iCria: 148, iCom: 168, pigOI: 0, pigOD: 0, ceCm: 38.5 },
      },
    ],
  },
  {
    id: 2,
    lote: 2,
    cabana: 'Manguera Azul',
    highlights: ['I.Cría máx 136', '3 toros Polled Hereford', 'Alta pigmentación RP 4051'],
    tags: ['ma', 'polled'],
    obs: 'RP 4051, hijo de Manguera Homegrown, presenta 100/100 en pigmentación y buen AOB. RP 4080 con alta leche (11.3). RP 4133, hermano paterno de 4080, complementa el lote con buen balance.',
    animales: [
      {
        rp: '4051', tipo: 'Mocho', fecha: '05/09/2022',
        padre: 'Manguera Homegrown', abueloMaterno: 'Manguera Bucanero 9324',
        epd: { nac: 2.1, dest: 25.9, mes18: 43.1, pa: 42.0, leche: 7.9, aob: 2.71, grasa: 0.08, ce: 0.5, iCria: 136, iCom: 131, pigOI: 100, pigOD: 100, ceCm: 42.0 },
      },
      {
        rp: '4080', tipo: 'Mocho', fecha: '31/10/2022',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Isla Kamikazee 9',
        epd: { nac: 1.0, dest: 22.6, mes18: 42.3, pa: 42.6, leche: 11.3, aob: 2.13, grasa: 0.15, ce: 0.9, iCria: 132, iCom: 125, pigOI: 100, pigOD: 0, ceCm: 38.0 },
      },
      {
        rp: '4133', tipo: 'Mocho', fecha: '06/09/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Santa Ines 9323 Bucanero 8976-8663',
        epd: { nac: 1.4, dest: 23.6, mes18: 39.5, pa: 37.9, leche: 9.7, aob: 2.19, grasa: 0.08, ce: 1.0, iCria: 136, iCom: 116, pigOI: 100, pigOD: 75, ceCm: 41.0 },
      },
    ],
  },
  {
    id: 3,
    lote: 3,
    cabana: 'Rincón de Francia',
    destacadoLabel: 'Balance genético excepcional',
    highlights: ['I.Cría máx 168 (RP 1636)', 'I.Com máx 163 (RP 1636)', 'AOB 3.68 sobresaliente'],
    tags: ['destacados', 'rdf', 'polled', 'desarrollo'],
    obs: 'RP 1636, hijo de Vallebingo, lidera el lote con I.Cría 168 e I.Com 163 — uno de los mejores balances índice/AOB del remate. RP 1625 con alta pigmentación (100/100). Los tres son Mocho.',
    animales: [
      {
        rp: '1625', tipo: 'Mocho', fecha: '11/09/2023',
        padre: 'Hormiga Cascarilla', abueloMaterno: 'Hormiga Cuñado 28',
        epd: { nac: 2.4, dest: 28.5, mes18: 51.2, pa: 48.7, leche: 6.2, aob: 2.52, grasa: 0.33, ce: 1.2, iCria: 144, iCom: 145, pigOI: 100, pigOD: 100, ceCm: 40.0 },
      },
      {
        rp: '1629', tipo: 'Mocho', fecha: '14/09/2023',
        padre: 'Rincon DF Tradicion', abueloMaterno: 'Ataliba Roger 291',
        epd: { nac: 1.6, dest: 25.4, mes18: 49.6, pa: 54.8, leche: 9.3, aob: 2.39, grasa: 0.20, ce: 0.9, iCria: 132, iCom: 136, pigOI: 75, pigOD: 75, ceCm: 39.5 },
      },
      {
        rp: '1636', tipo: 'Mocho', fecha: '25/09/2023',
        padre: 'Vallebingo', abueloMaterno: 'Hormiga Caudillo 27',
        epd: { nac: 1.7, dest: 29.1, mes18: 56.3, pa: 46.3, leche: 12.0, aob: 3.68, grasa: 0.28, ce: 1.0, iCria: 168, iCom: 163, pigOI: 100, pigOD: 100, ceCm: 36.0 },
      },
    ],
  },
  {
    id: 4,
    lote: 4,
    cabana: 'Rincón de Francia',
    highlights: ['I.Cría máx 153 (RP 1613)', 'Alta pigmentación 100/100', 'Alta leche RP 1613 (15.9)'],
    tags: ['rdf', 'hereford'],
    obs: 'RP 1613, Astado hijo de Baqueano Capataz, con la mayor EPD de leche del lote (15.9) e índices balanceados (153/153). RP 1601, Mocho hijo de NJW Authority, alta AOB (3.29). RP 1632 con buen I.Com (153).',
    animales: [
      {
        rp: '1601', tipo: 'Mocho', fecha: '26/03/2023',
        padre: 'NJW Authority', abueloMaterno: 'Ancares Forc Boomer 22 TE',
        epd: { nac: 0.4, dest: 25.4, mes18: 43.5, pa: 43.0, leche: 10.2, aob: 3.29, grasa: 0.13, ce: 0.8, iCria: 143, iCom: 116, pigOI: 100, pigOD: 100, ceCm: 38.0 },
      },
      {
        rp: '1613', tipo: 'Astado', fecha: '01/04/2023',
        padre: 'Baqueano Capataz', abueloMaterno: 'Ancares CL1 105 Y 3',
        epd: { nac: 0.7, dest: 22.0, mes18: 46.1, pa: 32.4, leche: 15.9, aob: 3.23, grasa: 0.10, ce: 1.0, iCria: 153, iCom: 153, pigOI: 100, pigOD: 100, ceCm: 41.0 },
      },
      {
        rp: '1632', tipo: 'Mocho', fecha: '20/09/2023',
        padre: 'Vallebingo', abueloMaterno: 'Murmullos Francisco X0954 T/E',
        epd: { nac: 0.6, dest: 24.3, mes18: 47.5, pa: 40.3, leche: 10.8, aob: 2.19, grasa: 0.30, ce: 0.4, iCria: 139, iCom: 153, pigOI: 0, pigOD: 0, ceCm: 36.0 },
      },
    ],
  },
  {
    id: 5,
    lote: 5,
    cabana: 'Manguera Azul',
    highlights: ['I.Cría máx 141 (RP 4159)', '3 toros Polled Hereford', 'Padre Catapult TE'],
    tags: ['ma', 'polled'],
    obs: 'Lote con sangre Catapult (RP 4037 y 4159). RP 4037, con buena PA (48.2) y alta pigmentación. RP 4159, con I.Cría 141. RP 4106, hijo de Durango 12, con buen I.Com (134).',
    animales: [
      {
        rp: '4037', tipo: 'Mocho', fecha: '22/08/2022',
        padre: 'Chañar Catapult 7 3753 TE', abueloMaterno: 'Santa Ines 9648 Mr. Hereford',
        epd: { nac: 1.4, dest: 21.5, mes18: 38.5, pa: 48.2, leche: 9.9, aob: 2.52, grasa: 0.10, ce: 0.5, iCria: 115, iCom: 110, pigOI: 100, pigOD: 100, ceCm: 38.0 },
      },
      {
        rp: '4106', tipo: 'Mocho', fecha: '22/08/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Manguera Pura Carne',
        epd: { nac: 1.9, dest: 20.7, mes18: 37.5, pa: 33.8, leche: 7.7, aob: 1.03, grasa: 0.10, ce: 0.6, iCria: 114, iCom: 134, pigOI: 25, pigOD: 100, ceCm: 38.0 },
      },
      {
        rp: '4159', tipo: 'Mocho', fecha: '22/10/2023',
        padre: 'Santa Maria Catapult/5198/18 TE', abueloMaterno: 'G.M. Lucifer 108',
        epd: { nac: 1.3, dest: 23.9, mes18: 39.1, pa: 42.0, leche: 11.7, aob: 1.55, grasa: 0.03, ce: 0.9, iCria: 141, iCom: 105, pigOI: 75, pigOD: 75, ceCm: 39.0 },
      },
    ],
  },
  {
    id: 6,
    lote: 6,
    cabana: 'Manguera Azul',
    highlights: ['I.Cría máx 164 (RP 4178)', 'Padre Catapult TE x2', 'Alta pigmentación RP 4178'],
    tags: ['ma', 'hereford'],
    obs: 'RP 4178, Mocho con I.Cría 164, el más joven del lote y con excelente destete (28.0). RP 4095, Astado con buen PA (55.9) y GRASA negativa (mejora magrez). RP 4069 con buen AOB.',
    animales: [
      {
        rp: '4069', tipo: 'Mocho', fecha: '26/09/2022',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Isla Kamikazee 9',
        epd: { nac: 1.1, dest: 22.3, mes18: 37.9, pa: 41.5, leche: 9.2, aob: 2.13, grasa: 0.15, ce: 0.8, iCria: 124, iCom: 112, pigOI: 75, pigOD: 100, ceCm: 41.0 },
      },
      {
        rp: '4095', tipo: 'Astado', fecha: '22/11/2022',
        padre: 'Santa Maria Catapult/5198/18 TE', abueloMaterno: 'Manguera Bucanero 9324',
        epd: { nac: 1.2, dest: 24.4, mes18: 47.2, pa: 55.9, leche: 10.8, aob: 1.55, grasa: -0.05, ce: 0.8, iCria: 130, iCom: 118, pigOI: 100, pigOD: 100, ceCm: 40.0 },
      },
      {
        rp: '4178', tipo: 'Mocho', fecha: '19/11/2023',
        padre: 'Santa Maria Catapult/5198/18 TE', abueloMaterno: 'Hormiga Mason 10',
        epd: { nac: 1.6, dest: 28.0, mes18: 44.0, pa: 42.2, leche: 12.3, aob: 2.26, grasa: 0.05, ce: 0.8, iCria: 164, iCom: 114, pigOI: 100, pigOD: 100, ceCm: 37.0 },
      },
    ],
  },
  {
    id: 7,
    lote: 7,
    cabana: 'Rincón de Francia',
    destacadoLabel: 'Genética tope del remate',
    highlights: ['I.Cría 177 · I.Com 178 (RP 1552)', 'AOB 4.39 — mayor del catálogo', 'I.Cría 174 (RP 1610)'],
    tags: ['destacados', 'rdf', 'hereford', 'desarrollo'],
    obs: 'RP 1552, Astado hijo de Baqueano Capataz, presenta los índices más altos del catálogo: I.Cría 177 e I.Com 178, con AOB 4.39 y 18M 58.2. RP 1610, Mocho hijo de NJW Authority, complementa con I.Cría 174 y AOB 4.32.',
    animales: [
      {
        rp: '1552', tipo: 'Astado', fecha: '04/09/2022',
        padre: 'Baqueano Capataz', abueloMaterno: 'Rincon DF Advance 3 Cuadro 1058',
        epd: { nac: 2.0, dest: 26.9, mes18: 58.2, pa: 43.2, leche: 17.7, aob: 4.39, grasa: -0.08, ce: 0.9, iCria: 177, iCom: 178, pigOI: 100, pigOD: 100, ceCm: 41.0 },
      },
      {
        rp: '1610', tipo: 'Mocho', fecha: '27/03/2023',
        padre: 'NJW Authority', abueloMaterno: 'Rincon DF Revolution Pivision 848',
        epd: { nac: 1.5, dest: 31.7, mes18: 55.1, pa: 50.3, leche: 10.8, aob: 4.32, grasa: 0.13, ce: 0.9, iCria: 174, iCom: 139, pigOI: 0, pigOD: 0, ceCm: 41.5 },
      },
    ],
  },
  {
    id: 8,
    lote: 8,
    cabana: 'Rincón de Francia',
    highlights: ['I.Com máx 148 (RP 1622)', '4 toros Polled Hereford', 'Alta pigmentación 100/100'],
    tags: ['rdf', 'polled'],
    obs: 'Lote de cuatro toros Mocho con diversidad genética: Manifest, Cardenal, Tradicion y Vallebingo. RP 1622 con I.Com 148. RP 1631 con buen PA (50.6). Alta pigmentación en tres de los cuatro.',
    animales: [
      {
        rp: '1621', tipo: 'Mocho', fecha: '05/09/2023',
        padre: 'NJW Manifest', abueloMaterno: 'Rincon DF Wonder Revolution 1038',
        epd: { nac: 0.6, dest: 22.5, mes18: 45.0, pa: 38.7, leche: 9.5, aob: 0.90, grasa: 0.18, ce: 0.8, iCria: 128, iCom: 143, pigOI: 100, pigOD: 100, ceCm: 38.0 },
      },
      {
        rp: '1622', tipo: 'Mocho', fecha: '09/09/2023',
        padre: 'Hormiga Cardenal', abueloMaterno: 'Rincon DF Tordopora Boomer 976',
        epd: { nac: 1.5, dest: 22.9, mes18: 43.6, pa: 33.7, leche: 10.1, aob: 1.35, grasa: 0.08, ce: 0.8, iCria: 135, iCom: 148, pigOI: 100, pigOD: 100, ceCm: 38.5 },
      },
      {
        rp: '1631', tipo: 'Mocho', fecha: '18/09/2023',
        padre: 'Rincon DF Tradicion', abueloMaterno: 'Murmullos Francisco X0954 T/E',
        epd: { nac: 0.9, dest: 23.5, mes18: 44.0, pa: 50.6, leche: 7.0, aob: 2.26, grasa: 0.13, ce: 0.9, iCria: 117, iCom: 121, pigOI: 100, pigOD: 100, ceCm: 36.5 },
      },
      {
        rp: '1648', tipo: 'Mocho', fecha: '08/10/2023',
        padre: 'Vallebingo', abueloMaterno: 'Guaicos X1040 T/E',
        epd: { nac: 0.5, dest: 22.8, mes18: 38.5, pa: 37.6, leche: 9.4, aob: 2.06, grasa: 0.25, ce: 0.8, iCria: 130, iCom: 116, pigOI: 0, pigOD: 100, ceCm: 36.5 },
      },
    ],
  },
  {
    id: 9,
    lote: 9,
    cabana: 'Manguera Azul',
    highlights: ['I.Cría máx 154 (RP 4168)', '3 toros Polled Hereford', 'Hermanos paternos Catapult TE'],
    tags: ['ma', 'polled'],
    obs: 'RP 4167 y 4168, hermanos paternos (Santa Maria Catapult TE) del mismo día, con alta AOB (2.84 y 2.97) y buena leche. RP 4048, hijo de TH Foundation 907G ET, con alta pigmentación (100/100).',
    animales: [
      {
        rp: '4048', tipo: 'Mocho', fecha: '29/08/2022',
        padre: 'TH Foundation 907G ET', abueloMaterno: 'Manguera',
        epd: { nac: 0.9, dest: 22.1, mes18: 38.4, pa: 41.3, leche: 9.9, aob: 0.90, grasa: 0.13, ce: 1.0, iCria: 126, iCom: 108, pigOI: 100, pigOD: 100, ceCm: 39.0 },
      },
      {
        rp: '4167', tipo: 'Mocho', fecha: '06/11/2023',
        padre: 'Santa Maria Catapult/5198/18 TE', abueloMaterno: 'Manguera Bucanero 9324',
        epd: { nac: 1.0, dest: 24.6, mes18: 44.0, pa: 44.0, leche: 10.8, aob: 2.84, grasa: -0.08, ce: 1.3, iCria: 143, iCom: 111, pigOI: 25, pigOD: 75, ceCm: 40.0 },
      },
      {
        rp: '4168', tipo: 'Mocho', fecha: '06/11/2023',
        padre: 'Santa Maria Catapult/5198/18 TE', abueloMaterno: 'Manguera Bucanero 9324',
        epd: { nac: 1.7, dest: 27.7, mes18: 47.1, pa: 44.8, leche: 10.0, aob: 2.97, grasa: -0.05, ce: 1.0, iCria: 154, iCom: 123, pigOI: 50, pigOD: 0, ceCm: 40.0 },
      },
    ],
  },
  {
    id: 10,
    lote: 10,
    cabana: 'Manguera Azul',
    highlights: ['I.Cría máx 162 (RP 4175)', '3 toros Polled Hereford', 'Alta pigmentación 100/100'],
    tags: ['ma', 'polled'],
    obs: 'RP 4175, hijo de Santa Maria Catapult TE, lidera con I.Cría 162 y buen destete (27.3). RP 4132, hijo de Durango 12, con buen AOB (2.77). RP 4130, hijo de CSC Bolder 901, con alta leche (11.8).',
    animales: [
      {
        rp: '4130', tipo: 'Mocho', fecha: '06/09/2023',
        padre: 'CSC 701 Bolder 901', abueloMaterno: 'Ancares Wrangler 2 18 2',
        epd: { nac: 1.3, dest: 22.6, mes18: 39.3, pa: 31.1, leche: 11.8, aob: 1.94, grasa: 0.33, ce: 1.0, iCria: 143, iCom: 130, pigOI: 100, pigOD: 100, ceCm: 39.0 },
      },
      {
        rp: '4132', tipo: 'Mocho', fecha: '06/09/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Isla Kamikazee 9',
        epd: { nac: 1.7, dest: 26.3, mes18: 46.2, pa: 42.0, leche: 8.4, aob: 2.77, grasa: 0.05, ce: 1.1, iCria: 144, iCom: 131, pigOI: 100, pigOD: 100, ceCm: 38.0 },
      },
      {
        rp: '4175', tipo: 'Mocho', fecha: '14/11/2023',
        padre: 'Santa Maria Catapult/5198/18 TE', abueloMaterno: 'Isla Kamikazee 9',
        epd: { nac: 1.2, dest: 27.3, mes18: 44.2, pa: 44.7, leche: 12.7, aob: 1.48, grasa: 0.08, ce: 1.0, iCria: 162, iCom: 107, pigOI: 100, pigOD: 100, ceCm: 37.0 },
      },
    ],
  },
  {
    id: 11,
    lote: 11,
    cabana: 'Rincón de Francia',
    destacadoLabel: 'Desarrollo y musculatura · Padre Rocky',
    highlights: ['I.Com máx 163 (RP 1645)', 'I.Cría máx 147 (RP 1645)', '18M máx 56.0 (RP 1645)'],
    tags: ['destacados', 'rdf', 'hereford', 'desarrollo'],
    obs: 'Tres hermanos paternos hijos de Rincon DF Rocky, todos Astado. RP 1645 lidera con I.Cría 147 e I.Com 163, y 18M de 56.0. RP 1628 con buen I.Com (154). Lote ideal para cruzamiento con madres Polled.',
    animales: [
      {
        rp: '1628', tipo: 'Astado', fecha: '15/09/2023',
        padre: 'Rincon DF Rocky', abueloMaterno: 'Rincon DF Advance 3 Cuadro 1058',
        epd: { nac: 2.7, dest: 25.0, mes18: 48.0, pa: 45.7, leche: 9.1, aob: 2.84, grasa: 0.15, ce: 0.7, iCria: 134, iCom: 154, pigOI: 75, pigOD: 75, ceCm: 39.5 },
      },
      {
        rp: '1640', tipo: 'Astado', fecha: '26/09/2023',
        padre: 'Rincon DF Rocky', abueloMaterno: 'Renuevo Bifeancho Dinkum 740',
        epd: { nac: 1.2, dest: 21.2, mes18: 42.0, pa: 40.7, leche: 8.8, aob: 1.29, grasa: 0.05, ce: 0.6, iCria: 116, iCom: 138, pigOI: 100, pigOD: 100, ceCm: 36.0 },
      },
      {
        rp: '1645', tipo: 'Astado', fecha: '02/10/2023',
        padre: 'Rincon DF Rocky', abueloMaterno: 'Chañar Domino955W 10 3271',
        epd: { nac: 2.5, dest: 26.6, mes18: 56.0, pa: 51.1, leche: 10.9, aob: 2.45, grasa: -0.03, ce: 1.1, iCria: 147, iCom: 163, pigOI: 100, pigOD: 25, ceCm: 40.0 },
      },
    ],
  },
  {
    id: 12,
    lote: 12,
    cabana: 'Rincón de Francia',
    highlights: ['I.Cría máx 155 (RP 1616)', '2 toros Polled Hereford', 'Alta pigmentación 100/100'],
    tags: ['rdf', 'polled'],
    obs: 'RP 1616, Mocho hijo de NJW Manifest, con I.Cría 155 y buen destete (27.0). RP 1652, Mocho hijo de Vallebingo, con leche (11.6) y pigmentación completa (100/100).',
    animales: [
      {
        rp: '1616', tipo: 'Mocho', fecha: '03/09/2023',
        padre: 'NJW Manifest', abueloMaterno: 'Hormiga Cocoa 17 - Cascarilla',
        epd: { nac: 0.7, dest: 27.0, mes18: 48.8, pa: 46.3, leche: 11.3, aob: 1.74, grasa: 0.18, ce: 1.1, iCria: 155, iCom: 128, pigOI: 100, pigOD: 100, ceCm: 37.0 },
      },
      {
        rp: '1652', tipo: 'Mocho', fecha: '26/10/2023',
        padre: 'Vallebingo', abueloMaterno: 'Renuevo Revolution Boomer 812',
        epd: { nac: 0.2, dest: 21.2, mes18: 37.7, pa: 40.4, leche: 11.6, aob: 1.42, grasa: 0.28, ce: 0.9, iCria: 128, iCom: 110, pigOI: 100, pigOD: 100, ceCm: 35.0 },
      },
    ],
  },
  {
    id: 13,
    lote: 13,
    cabana: 'Manguera Azul',
    highlights: ['I.Cría máx 139 (RP 4177)', 'Padre Paraiso Durango 12 x3', '3 toros Polled Hereford'],
    tags: ['ma', 'polled'],
    obs: 'Lote uniforme de tres hermanos paternos de Paraiso Durango 12. RP 4169 con alta AOB (3.03) y buen I.Com (125). RP 4177 lidera en I.Cría (139). RP 4077 con buena consistencia.',
    animales: [
      {
        rp: '4077', tipo: 'Mocho', fecha: '15/10/2022',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Chañar Trust 15 3542',
        epd: { nac: 1.0, dest: 22.2, mes18: 43.9, pa: 41.3, leche: 9.8, aob: 2.52, grasa: 0.05, ce: 1.0, iCria: 126, iCom: 132, pigOI: 100, pigOD: 0, ceCm: 38.0 },
      },
      {
        rp: '4169', tipo: 'Mocho', fecha: '09/11/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Santa Ines 9648 Mr. Hereford',
        epd: { nac: 1.3, dest: 24.4, mes18: 46.0, pa: 47.8, leche: 10.7, aob: 3.03, grasa: -0.08, ce: 0.9, iCria: 136, iCom: 125, pigOI: 25, pigOD: 50, ceCm: 38.0 },
      },
      {
        rp: '4177', tipo: 'Mocho', fecha: '18/11/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Hormiga Mason 10',
        epd: { nac: 1.8, dest: 24.0, mes18: 43.3, pa: 40.1, leche: 10.6, aob: 2.77, grasa: 0.10, ce: 0.9, iCria: 139, iCom: 132, pigOI: 100, pigOD: 100, ceCm: 37.0 },
      },
    ],
  },
  {
    id: 14,
    lote: 14,
    cabana: 'Manguera Azul',
    highlights: ['4 toros Polled Hereford', 'I.Cría máx 135 (RP 4173)', 'Padres: Durango 12 / Catapult TE'],
    tags: ['ma', 'polled'],
    obs: 'Lote de cuatro toros Mocho con dos líneas paternas: Paraiso Durango 12 (RP 4136, 4142, 4171) y Santa Maria Catapult TE (RP 4173). Alta pigmentación en RP 4136 y 4173. RP 4171 con excelente CE (40 cm).',
    animales: [
      {
        rp: '4136', tipo: 'Mocho', fecha: '07/09/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Santa Ines 9648 Mr. Hereford',
        epd: { nac: 1.4, dest: 23.7, mes18: 43.1, pa: 40.6, leche: 9.5, aob: 2.65, grasa: 0.13, ce: 1.0, iCria: 134, iCom: 128, pigOI: 100, pigOD: 100, ceCm: 38.0 },
      },
      {
        rp: '4142', tipo: 'Mocho', fecha: '14/09/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Santa Ines 9323 Bucanero 8976-8663',
        epd: { nac: 0.2, dest: 19.7, mes18: 32.9, pa: 42.2, leche: 7.5, aob: 2.32, grasa: 0.10, ce: 1.0, iCria: 104, iCom: 91, pigOI: 100, pigOD: 75, ceCm: 38.0 },
      },
      {
        rp: '4171', tipo: 'Mocho', fecha: '09/11/2023',
        padre: 'Paraiso Durango 12', abueloMaterno: 'Chañar Trust 15 3542',
        epd: { nac: 1.4, dest: 21.5, mes18: 41.0, pa: 39.7, leche: 9.2, aob: 1.48, grasa: 0.13, ce: 1.0, iCria: 122, iCom: 128, pigOI: 100, pigOD: 100, ceCm: 40.0 },
      },
      {
        rp: '4173', tipo: 'Mocho', fecha: '11/11/2023',
        padre: 'Santa Maria Catapult/5198/18 TE', abueloMaterno: 'Santa Ines 9648 Mr. Hereford',
        epd: { nac: 0.8, dest: 22.6, mes18: 37.5, pa: 36.8, leche: 11.0, aob: 1.55, grasa: -0.03, ce: 0.8, iCria: 135, iCom: 107, pigOI: 100, pigOD: 100, ceCm: 40.0 },
      },
    ],
  },
];
