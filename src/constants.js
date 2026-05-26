export const ANREDEN = ['Herr', 'Frau', 'Divers', 'Ohne Angabe'];

export const TITEL = ['', 'Dr.', 'Prof.', 'Prof. Dr.', 'Dipl.-Ing.', 'Dipl.-Kfm.'];

export const BUNDESLAENDER = [
  'Baden-Württemberg',
  'Bayern',
  'Berlin',
  'Brandenburg',
  'Bremen',
  'Hamburg',
  'Hessen',
  'Mecklenburg-Vorpommern',
  'Niedersachsen',
  'Nordrhein-Westfalen',
  'Rheinland-Pfalz',
  'Saarland',
  'Sachsen',
  'Sachsen-Anhalt',
  'Schleswig-Holstein',
  'Thüringen',
];

export const STAATEN = [
  'Belgien',
  'Bulgarien',
  'Dänemark',
  'Estland',
  'Finnland',
  'Frankreich',
  'Griechenland',
  'Großbritannien',
  'Irland',
  'Italien',
  'Kroatien',
  'Lettland',
  'Litauen',
  'Luxemburg',
  'Malta',
  'Niederlande',
  'Norwegen',
  'Österreich',
  'Polen',
  'Portugal',
  'Rumänien',
  'Schweden',
  'Schweiz',
  'Slowakei',
  'Slowenien',
  'Spanien',
  'Tschechische Republik',
  'Türkei',
  'Ungarn',
  'Vereinigte Staaten von Amerika',
  'Zypern',
  'Sonstige',
];

export const REGISTERARTEN = [
  { value: 'HRA', label: 'HRA - Handelsregister Abteilung A' },
  { value: 'HRB', label: 'HRB - Handelsregister Abteilung B' },
  { value: 'GsR', label: 'GsR - Gesellschaftsregister' },
  { value: 'PR', label: 'PR - Partnerschaftsregister' },
  { value: 'GnR', label: 'GnR - Genossenschaftsregister' },
  { value: 'VR', label: 'VR - Vereinsregister' },
];

export const RECHTSFORMEN = [
  { value: '350', label: '350 - Gesellschaft mit beschränkter Haftung (GmbH)' },
  { value: '360', label: '360 - Europäische Aktiengesellschaft (SE)' },
  { value: '450', label: '450 - Genossenschaft' },
  { value: '310', label: '310 - Aktiengesellschaft (AG)' },
  { value: '370', label: '370 - Unternehmergesellschaft (haftungsbeschränkt) im Sinne des § 5a GmbHG' },
  { value: '320', label: '320 - Kommanditgesellschaft auf Aktien (KGaA)' },
  { value: '991', label: '991 - Sonstige' },
];

export const JA_NEIN = [
  { value: 'ja', label: 'Ja' },
  { value: 'nein', label: 'Nein' },
];

export const KONTOINHABER = [
  { value: 'self', label: 'Steuerpflichtige(r) selbst' },
  { value: 'gesellschaft', label: 'die steuerpflichtige Gesellschaft' },
  { value: 'abweichend', label: 'abweichend (siehe nachstehende Angabe)' },
];

export const ENTSTANDEN_DURCH = [
  { value: 'bar', label: 'Bargründung' },
  { value: 'sach', label: 'Sachgründung' },
  { value: 'verschmelzung', label: 'Verschmelzung' },
  { value: 'spaltung', label: 'Spaltung' },
  { value: 'formwechsel', label: 'Formwechsel' },
  { value: 'sonstige', label: 'sonstige' },
];

export const BEWERTUNG = [
  { value: 'buchwert', label: 'Buchwert' },
  { value: 'zwischenwert', label: 'Zwischenwert' },
  { value: 'gemeinerwert', label: 'gemeiner Wert' },
];

export function generateTransferticket() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let out = '';
  for (let i = 0; i < 32; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function formatGermanTimestamp(d) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} Uhr`;
}
