import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { JA_NEIN, REGISTERARTEN, RECHTSFORMEN, ANREDEN } from '../constants';

export default function Section08({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s8');

  const validate = () => {
    const errs = [];
    if (!s.errichtungsdatum) errs.push('Pflichtfeld "Errichtung der Gesellschaft" fehlt.');
    if (!s.rechtsform) errs.push('Bitte wählen Sie eine Rechtsform aus.');
    return errs;
  };

  return (
    <>
      <SectionBlock title="Gesellschaftsvertrag / Satzung">
        <Row num="171" label="Errichtung der Gesellschaft durch notariellen Vertrag oder Protokoll im Sinne des § 2 Absatz 1a GmbHG vom (Pflichtfeld)">
          <input type="date" value={s.errichtungsdatum} onChange={(e) => update({ errichtungsdatum: e.target.value })} />
        </Row>
        <Row num="173" label="Antrag beim Handelsregister wurde gestellt" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.antragGestellt} onChange={(e) => update({ antragGestellt: e.target.checked })} />
            <span>Ja</span>
          </label>
        </Row>
        <Row num="174" label="Eintragung wurde beantragt am">
          <input type="date" value={s.antragsdatum} onChange={(e) => update({ antragsdatum: e.target.value })} />
        </Row>
        <Row num="175" label="Handelsregistereintragung ist erfolgt" alt>
          <KeineAngabeSelect value={s.eintragungErfolgt} onChange={(v) => update({ eintragungErfolgt: v })} options={JA_NEIN} />
        </Row>
        <Row num="176" label="Tag der Eintragung">
          <input type="date" value={s.tagEintragung} onChange={(e) => update({ tagEintragung: e.target.value })} />
        </Row>
        <Row num="177" label="Ort des Amtsgerichts" alt>
          <input type="text" className="long" value={s.ortAmtsgericht} onChange={(e) => update({ ortAmtsgericht: e.target.value })} />
        </Row>
        <Row num="178" label="Register">
          <KeineAngabeSelect value={s.register} onChange={(v) => update({ register: v })} options={REGISTERARTEN} />
        </Row>
        <Row num="179" label="Registernummer" alt>
          <input type="text" className="medium" value={s.registernummer} onChange={(e) => update({ registernummer: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Gründungsnotar">
        <Row num="181" label="Anrede">
          <KeineAngabeSelect value={s.notarAnrede} onChange={(v) => update({ notarAnrede: v })} options={ANREDEN} />
        </Row>
        <Row num="182" label="Name" alt>
          <input type="text" className="long" value={s.notarName} onChange={(e) => update({ notarName: e.target.value })} />
        </Row>
        <Row num="183" label="Vorname">
          <input type="text" className="long" value={s.notarVorname} onChange={(e) => update({ notarVorname: e.target.value })} />
        </Row>
        <Row num="184" label="Straße / Hausnummer" alt>
          <input type="text" className="long" placeholder="Straße" value={s.notarStrasse} onChange={(e) => update({ notarStrasse: e.target.value })} />
          <input type="text" className="short" placeholder="Hausnr." value={s.notarHausnr} onChange={(e) => update({ notarHausnr: e.target.value })} />
        </Row>
        <Row num="186" label="Postleitzahl / Ort">
          <input type="text" className="short" placeholder="PLZ" value={s.notarPlz} onChange={(e) => update({ notarPlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.notarOrt} onChange={(e) => update({ notarOrt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Rechtsform">
        <Row num="191" label="Rechtsform der Gesellschaft (Pflichtfeld)">
          <KeineAngabeSelect value={s.rechtsform} onChange={(v) => update({ rechtsform: v })} options={RECHTSFORMEN} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext(validate())} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
