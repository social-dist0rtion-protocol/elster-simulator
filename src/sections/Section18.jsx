import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

export default function Section18({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s18');

  return (
    <>
      <SectionBlock title="Umsatzsteuer-Identifikationsnummer">
        <Row num="197" label="Es wird die Erteilung einer Umsatzsteuer-Identifikationsnummer beantragt." checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.check197} onChange={(e) => update({ check197: e.target.checked })} />
            <span>Ja</span>
          </label>
        </Row>
        <Row num="198" label="Zusatzangaben für juristische Personen" alt>
          <KeineAngabeSelect value={s.zusatz198} onChange={(v) => update({ zusatz198: v })} options={[
            { value: 'a', label: 'a) Erwerb von Gegenständen aus anderen EU-Mitgliedstaaten' },
            { value: 'b', label: 'b) sonstige Leistungen' },
            { value: 'c', label: 'c) Anwendung des Reverse-Charge-Verfahrens' },
          ]} />
        </Row>
        <Row num="199" label="Es wurde bereits eine USt-IdNr. vergeben">
          <input type="text" className="medium" placeholder="USt-IdNr." value={s.ustIdBereitsVergeben} onChange={(e) => update({ ustIdBereitsVergeben: e.target.value })} />
        </Row>
        <Row num="200" label="Vergabedatum" alt>
          <input type="date" value={s.ustIdVergabedatum} onChange={(e) => update({ ustIdVergabedatum: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Steuerschuldnerschaft des Leistungsempfängers (Reverse-Charge)">
        <Row num="201a" label="Bauleistungen" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.bauleistungen1} onChange={(e) => update({ bauleistungen1: e.target.checked })} />
            <span>Es werden Bauleistungen im Sinne des § 13b Abs. 2 Nr. 4 UStG ausgeführt.</span>
          </label>
        </Row>
        <Row num="201b" label="Gebäudereinigung" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.gebaeudereinigung1} onChange={(e) => update({ gebaeudereinigung1: e.target.checked })} />
            <span>Es werden Gebäudereinigungsleistungen im Sinne des § 13b Abs. 2 Nr. 8 UStG ausgeführt.</span>
          </label>
        </Row>
        <Row num="201c" label="Sonstige" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.sonstige1} onChange={(e) => update({ sonstige1: e.target.checked })} />
            <span>Sonstige unter § 13b UStG fallende Umsätze.</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
