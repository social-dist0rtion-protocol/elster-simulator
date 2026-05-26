import { useForm } from '../FormContext';
import SectionFooter from '../components/SectionFooter';

function formatValue(v) {
  if (v === '' || v === null || v === undefined) return <span className="subtle">— keine Angabe —</span>;
  if (v === true) return 'Ja';
  if (v === false) return <span className="subtle">— keine Angabe —</span>;
  if (Array.isArray(v)) {
    if (v.length === 0) return <span className="subtle">— keine Einträge —</span>;
    return `${v.length} Eintrag/-träge`;
  }
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
}

function ReviewBlock({ title, data, labels }) {
  const entries = Object.entries(labels);
  const allEmpty = entries.every(([k]) => {
    const v = data[k];
    return v === '' || v === null || v === undefined || v === false || (Array.isArray(v) && v.length === 0);
  });

  return (
    <div className="review-section">
      <h3>{title}</h3>
      {allEmpty ? (
        <div className="empty-note">Keine Angaben in diesem Abschnitt.</div>
      ) : (
        <dl>
          {entries.map(([key, label]) => (
            <div key={key} style={{ display: 'contents' }}>
              <dt>{label}</dt>
              <dd>{formatValue(data[key])}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export default function Review({ onNext, onPrev, isFirst, isFinal }) {
  const { state } = useForm();

  return (
    <>
      <p style={{ marginBottom: 16, fontSize: 13 }}>
        Bitte prüfen Sie die nachfolgende Zusammenfassung Ihrer Eingaben. Mit "Absenden" wird der Fragebogen elektronisch an die Finanzverwaltung übermittelt.
      </p>

      <ReviewBlock title="1. Allgemeine Angaben" data={state.s1} labels={{
        anrede: 'Anrede',
        titel: 'Titel',
        postfach: 'Postfach',
        plzPostfach: 'PLZ Postfach',
        ortPostfach: 'Ort Postfach',
        telRufnummer: 'Telefon',
        internet: 'Internet-Adresse',
        taetigkeiten: 'Art der Tätigkeit',
        vermoegensverwaltend: 'Ausschließlich vermögensverwaltend',
      }} />

      <ReviewBlock title="2. Ort der Geschäftsleitung" data={state.s2} labels={{
        inlandStrasse: 'Straße (Inland)',
        inlandHausnr: 'Hausnummer',
        inlandPlz: 'PLZ',
        inlandOrt: 'Ort',
        auslandStaat: 'Ausland Staat',
      }} />

      <ReviewBlock title="3. Betriebsstätten" data={state.s3} labels={{ items: 'Betriebsstätten' }} />

      <ReviewBlock title="4. Gesetzliche Vertreter" data={state.s4} labels={{ items: 'Vertreter' }} />

      <ReviewBlock title="5. Steuerliche Beratung" data={state.s5} labels={{
        name: 'Name', vorname: 'Vorname',
        inlandStrasse: 'Straße', inlandPlz: 'PLZ', inlandOrt: 'Ort',
      }} />

      <ReviewBlock title="6. Empfangsbevollmächtigte" data={state.s6} labels={{
        beratungEmpfangs: 'Beratung empfangsbevollmächtigt',
        name: 'Name', vorname: 'Vorname',
      }} />

      <ReviewBlock title="7. Bankverbindung" data={state.s7} labels={{
        ibanInland: 'IBAN (inländisch)',
        ibanAusland: 'IBAN (ausländisch)',
        bic: 'BIC',
        kontoinhaber: 'Kontoinhaber',
      }} />

      <ReviewBlock title="8. Gesellschaftsvertrag / Handelsregister" data={state.s8} labels={{
        errichtungsdatum: 'Errichtung',
        antragsdatum: 'Antrag beim HR',
        tagEintragung: 'Tag der Eintragung',
        ortAmtsgericht: 'Amtsgericht',
        register: 'Register',
        registernummer: 'Registernummer',
        rechtsform: 'Rechtsform',
        notarName: 'Notar Name',
      }} />

      <ReviewBlock title="9. Beginn / Wirtschaftsjahr / Kapital" data={state.s9} labels={{
        beginnTaetigkeit: 'Beginn der Tätigkeit',
        abweichendesWirtschaftsjahr: 'Abweichendes Wirtschaftsjahr',
        stammkapital: 'Stammkapital (EUR)',
        eingezahlt: 'Eingezahlt (EUR)',
      }} />

      <ReviewBlock title="10. Anteilseigner" data={state.s10} labels={{
        items: 'Anteilseigner', treuhand: 'Treuhandverhältnisse',
      }} />

      <ReviewBlock title="11. Angaben zur Gründung" data={state.s11} labels={{
        entstandenDurch: 'Entstanden durch', bewertung: 'Bewertung',
      }} />

      <ReviewBlock title="12. Betriebsaufspaltung" data={state.s12} labels={{
        betriebsaufspaltung: 'Liegt vor', besitzBezeichnung: 'Besitzunternehmen',
      }} />

      <ReviewBlock title="13. Zusatzangaben" data={state.s13} labels={{
        komplementaerin1: 'Komplementärin KG',
        atypischStille: 'Atypisch stille Beteiligung',
      }} />

      <ReviewBlock title="14. Organschaftsverhältnisse" data={state.s14} labels={{
        organtraegerCheck1: 'Organträger KSt',
        organtraegerCheck2: 'Organträger GewSt',
        organtraegerCheck3: 'Organträger USt',
        konzernzugehoerigkeit: 'Konzernzugehörigkeit',
        organgesellschaften: 'Organgesellschaften',
      }} />

      <ReviewBlock title="15. Vorauszahlungen" data={state.s15} labels={{
        versteuerndesG: 'Zu versteuerndes Einkommen (Gründungsjahr)',
        versteuerndesF: 'Zu versteuerndes Einkommen (Folgejahr)',
        gewerbeertragG: 'Gewerbeertrag (Gründungsjahr)',
        gewerbeertragF: 'Gewerbeertrag (Folgejahr)',
      }} />

      <ReviewBlock title="16. Lohnsteuer" data={state.s16} labels={{
        anInsgesamt: 'Arbeitnehmer insgesamt',
        beginnLohnzahlungen: 'Beginn Lohnzahlungen',
        voraussichtlicheLst: 'Voraussichtliche LSt',
      }} />

      <ReviewBlock title="17. Umsatzsteuer" data={state.s17} labels={{
        umsatzG: 'Umsatz Gründungsjahr (EUR)',
        umsatzF: 'Umsatz Folgejahr (EUR)',
        kleinunternehmer1: 'Kleinunternehmer-Regelung',
        sollist: 'Soll- / Istversteuerung',
      }} />

      <ReviewBlock title="18. USt-IdNr." data={state.s18} labels={{
        check197: 'USt-IdNr. beantragt',
        ustIdBereitsVergeben: 'Bereits vergebene USt-IdNr.',
      }} />

      <ReviewBlock title="19. One-Stop-Shop" data={{ ...state.s19.inland, ...state.s19.ausland }} labels={{
        c203: 'OSS EU-Regelung Inland', c204: 'Nicht-EU-Regelung', c205: 'Importregelung',
        c209: 'OSS EU-Regelung Ausland',
      }} />

      <ReviewBlock title="20. Internet-Handel" data={state.s20} labels={{
        vertrieb215: 'Eigene Internetseite',
        vertrieb217: 'Elektronische Marktplätze',
        webadresse: 'Web-Adresse',
        marktplaetze: 'Marktplätze',
      }} />

      <ReviewBlock title="21. § 48b EStG Bauabzugssteuer" data={state.s21} labels={{
        check223: 'Freistellungsbescheinigung beantragt',
      }} />

      <ReviewBlock title="22. Beigefügte Unterlagen" data={state.s22} labels={{
        vollmacht: 'Vollmacht Beratung',
        empfangsvollmacht: 'Empfangsvollmacht',
        sepa: 'SEPA-Lastschrift',
        gesellschaftsvertrag: 'Gesellschaftsvertrag',
        sachgruendungsbericht: 'Sachgründungsbericht',
        weitereUnterlagen: 'Weitere Unterlagen',
      }} />

      <ReviewBlock title="Anhänge" data={state.s23} labels={{ attachments: 'Hochgeladene Dateien' }} />

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
