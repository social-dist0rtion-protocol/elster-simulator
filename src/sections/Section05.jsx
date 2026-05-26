import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { ANREDEN, STAATEN } from '../constants';

export default function Section05({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s5');

  return (
    <>
      <SectionBlock title="Natürliche Person (Steuerliche Beratung)">
        <Row num="91" label="Anrede">
          <KeineAngabeSelect value={s.anrede} onChange={(v) => update({ anrede: v })} options={ANREDEN} />
        </Row>
        <Row num="92" label="Name" alt>
          <input type="text" className="long" value={s.name} onChange={(e) => update({ name: e.target.value })} />
        </Row>
        <Row num="93" label="Vorname">
          <input type="text" className="long" value={s.vorname} onChange={(e) => update({ vorname: e.target.value })} />
        </Row>
        <Row num="94" label="Namensvorsatz" alt>
          <input type="text" className="medium" value={s.namensvorsatz} onChange={(e) => update({ namensvorsatz: e.target.value })} />
        </Row>
        <Row num="95" label="Namenszusatz">
          <input type="text" className="medium" value={s.namenszusatz} onChange={(e) => update({ namenszusatz: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Adresse im Inland">
        <Row num="101" label="Straße / Hausnummer">
          <input type="text" className="long" placeholder="Straße" value={s.inlandStrasse} onChange={(e) => update({ inlandStrasse: e.target.value })} />
          <input type="text" className="short" placeholder="Hausnr." value={s.inlandHausnr} onChange={(e) => update({ inlandHausnr: e.target.value })} />
        </Row>
        <Row num="103" label="Postleitzahl / Ort" alt>
          <input type="text" className="short" placeholder="PLZ" value={s.inlandPlz} onChange={(e) => update({ inlandPlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.inlandOrt} onChange={(e) => update({ inlandOrt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Adresse im Ausland">
        <Row num="111" label="Straße">
          <input type="text" className="xlong" value={s.auslandStrasse} onChange={(e) => update({ auslandStrasse: e.target.value })} />
        </Row>
        <Row num="113" label="Postleitzahl / Ort" alt>
          <input type="text" className="short" placeholder="PLZ" value={s.auslandPlz} onChange={(e) => update({ auslandPlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.auslandOrt} onChange={(e) => update({ auslandOrt: e.target.value })} />
        </Row>
        <Row num="115" label="Staat">
          <KeineAngabeSelect value={s.auslandStaat} onChange={(v) => update({ auslandStaat: v })} options={STAATEN} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Postfachadresse">
        <Row num="121" label="Postfach">
          <input type="text" className="long" value={s.postfach} onChange={(e) => update({ postfach: e.target.value })} />
        </Row>
        <Row num="123" label="Postleitzahl / Ort des Postfachs" alt>
          <input type="text" className="short" placeholder="PLZ" value={s.plzPostfach} onChange={(e) => update({ plzPostfach: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.ortPostfach} onChange={(e) => update({ ortPostfach: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
