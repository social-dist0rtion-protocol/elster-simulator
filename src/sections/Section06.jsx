import { useSection } from '../FormContext';
import { SectionBlock, Row, CheckboxRow, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { ANREDEN } from '../constants';

export default function Section06({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s6');

  return (
    <>
      <SectionBlock title="Empfangsbevollmächtigte(r) für alle Steuerarten">
        <CheckboxRow
          num="131"
          label="Die angegebene steuerliche Beratung ist empfangsbevollmächtigt."
          checked={s.beratungEmpfangs}
          onChange={(v) => update({ beratungEmpfangs: v })}
        />
      </SectionBlock>

      <SectionBlock title="Natürliche Person">
        <Row num="141" label="Anrede">
          <KeineAngabeSelect value={s.anrede} onChange={(v) => update({ anrede: v })} options={ANREDEN} />
        </Row>
        <Row num="142" label="Name" alt>
          <input type="text" className="long" value={s.name} onChange={(e) => update({ name: e.target.value })} />
        </Row>
        <Row num="143" label="Vorname">
          <input type="text" className="long" value={s.vorname} onChange={(e) => update({ vorname: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Adresse im Inland">
        <Row num="151" label="Straße / Hausnummer">
          <input type="text" className="long" placeholder="Straße" value={s.inlandStrasse} onChange={(e) => update({ inlandStrasse: e.target.value })} />
          <input type="text" className="short" placeholder="Hausnr." value={s.inlandHausnr} onChange={(e) => update({ inlandHausnr: e.target.value })} />
        </Row>
        <Row num="153" label="Postleitzahl / Ort" alt>
          <input type="text" className="short" placeholder="PLZ" value={s.inlandPlz} onChange={(e) => update({ inlandPlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.inlandOrt} onChange={(e) => update({ inlandOrt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
