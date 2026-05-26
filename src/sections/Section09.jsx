import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { JA_NEIN } from '../constants';

export default function Section09({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s9');

  const validate = () => {
    const errs = [];
    if (!s.beginnTaetigkeit) errs.push('Pflichtfeld "Beginn der Tätigkeit" fehlt.');
    const stamm = parseFloat(s.stammkapital);
    const einz = parseFloat(s.eingezahlt);
    if (!Number.isNaN(stamm) && !Number.isNaN(einz) && einz > stamm) {
      errs.push('Eingezahltes Kapital darf das Stammkapital nicht übersteigen.');
    }
    return errs;
  };

  return (
    <>
      <SectionBlock title="Beginn der Tätigkeit / Wirtschaftsjahr">
        <Row num="201" label="Beginn der Tätigkeit (Pflichtfeld)">
          <input type="date" value={s.beginnTaetigkeit} onChange={(e) => update({ beginnTaetigkeit: e.target.value })} />
        </Row>
        <Row num="203" label="Liegt ein vom Kalenderjahr abweichendes Wirtschaftsjahr vor?" alt>
          <KeineAngabeSelect value={s.abweichendesWirtschaftsjahr} onChange={(v) => update({ abweichendesWirtschaftsjahr: v })} options={JA_NEIN} />
        </Row>
        {s.abweichendesWirtschaftsjahr === 'ja' ? (
          <Row num="204" label="Ja, Beginn">
            <input type="date" value={s.wirtschaftsjahrBeginn} onChange={(e) => update({ wirtschaftsjahrBeginn: e.target.value })} />
          </Row>
        ) : null}
      </SectionBlock>

      <SectionBlock title="Höhe des Grund- und Stammkapitals">
        <Row num="211" label="Höhe des Grund- und Stammkapitals (Euro)">
          <input type="number" className="medium" step="0.01" value={s.stammkapital} onChange={(e) => update({ stammkapital: e.target.value })} />
          <span className="subtle">EUR</span>
        </Row>
        <Row num="213" label="Darauf sind eingezahlt (Euro)" alt>
          <input type="number" className="medium" step="0.01" value={s.eingezahlt} onChange={(e) => update({ eingezahlt: e.target.value })} />
          <span className="subtle">EUR</span>
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext(validate())} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
