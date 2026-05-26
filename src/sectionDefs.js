// Static list of sections, in order.
// Indexes 0..21 are the 22 questionnaire sections, then Anhänge, Prüfungsmodus, Review, Versand.

export const SECTIONS = [
  { id: 1, key: 'allgemein', title: 'Allgemeine Angaben' },
  { id: 2, key: 'geschaeftsleitung', title: 'Angaben zum Ort der Geschäftsleitung' },
  { id: 3, key: 'betriebsstaetten', title: 'Betriebsstätten' },
  { id: 4, key: 'vertreter', title: 'Gesetzlicher Vertreter (Geschäftsführer/-in, Vorstand)' },
  { id: 5, key: 'beratung', title: 'Steuerliche Beratung' },
  { id: 6, key: 'empfangsbevollmaechtigte', title: 'Empfangsbevollmächtigte(r) für alle Steuerarten' },
  { id: 7, key: 'bankverbindung', title: 'Bankverbindung für Steuererstattungen / SEPA-Lastschriftverfahren' },
  { id: 8, key: 'gesellschaftsvertrag', title: 'Gesellschaftsvertrag / Satzung und Eintragung in das Handels- oder Genossenschaftsregister' },
  { id: 9, key: 'beginn', title: 'Beginn der Tätigkeit, Wirtschaftsjahr, Höhe Grund- / Stammkapital' },
  { id: 10, key: 'anteilseigner', title: 'Angaben zu den Anteilseignern' },
  { id: 11, key: 'gruendung', title: 'Angaben zur Gründung' },
  { id: 12, key: 'betriebsaufspaltung', title: 'Betriebsaufspaltung' },
  { id: 13, key: 'zusatz', title: 'Zusatzangaben zur Gesellschaft oder Genossenschaft' },
  { id: 14, key: 'organschaft', title: 'Angaben zu Organschaftsverhältnissen' },
  { id: 15, key: 'vorauszahlungen', title: 'Angaben zur Festsetzung von Vorauszahlungen' },
  { id: 16, key: 'lohnsteuer', title: 'Angaben zur Anmeldung und Abführung der Lohnsteuer' },
  { id: 17, key: 'umsatzsteuer', title: 'Angaben zur Anmeldung und Abführung der Umsatzsteuer' },
  { id: 18, key: 'ustidnr', title: 'Umsatzsteuer-Identifikationsnummer' },
  { id: 19, key: 'oss', title: 'Besonderes Besteuerungsverfahren "One-Stop-Shop"' },
  { id: 20, key: 'internet', title: 'Umsätze im Bereich des Handels mit Waren über das Internet' },
  { id: 21, key: 'freistellung', title: 'Freistellungsbescheinigung gemäß § 48b EStG (Bauabzugssteuer)' },
  { id: 22, key: 'unterlagen', title: 'Beigefügte Unterlagen' },
  { id: 23, key: 'anhaenge', title: 'Anhänge' },
  { id: 24, key: 'pruefung', title: 'Prüfungsmodus' },
  { id: 25, key: 'review', title: 'Formular absenden' },
];

export const VERSAND_INDEX = 26; // synthetic index past review
