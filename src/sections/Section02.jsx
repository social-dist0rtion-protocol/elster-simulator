import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { STAATEN } from '../constants';

export default function Section02({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s2');

  const validate = () => {
    const errs = [];
    // Pointless required: PLZ inland
    if (!s.inlandPlz) errs.push('Pflichtfeld "Postleitzahl (Inland)" fehlt.');
    if (!s.inlandOrt) errs.push('Pflichtfeld "Ort (Inland)" fehlt.');
    return errs;
  };

  return (
    <>
      <SectionBlock title="Adresse im Inland">
        <Row num="31" label="Straße / Hausnummer / Zusatz">
          <input type="text" className="long" placeholder="Straße" value={s.inlandStrasse} onChange={(e) => update({ inlandStrasse: e.target.value })} />
          <input type="text" className="short" placeholder="Hausnr." value={s.inlandHausnr} onChange={(e) => update({ inlandHausnr: e.target.value })} />
          <input type="text" className="short" placeholder="Zusatz" value={s.inlandZusatz} onChange={(e) => update({ inlandZusatz: e.target.value })} />
        </Row>
        <Row num="33" label="Adressergänzung" alt>
          <input type="text" className="xlong" value={s.inlandAdressergaenzung} onChange={(e) => update({ inlandAdressergaenzung: e.target.value })} />
        </Row>
        <Row num="35" label="Postleitzahl / Ort (Pflichtfelder)">
          <input type="text" className="short" placeholder="PLZ" value={s.inlandPlz} onChange={(e) => update({ inlandPlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.inlandOrt} onChange={(e) => update({ inlandOrt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Adresse im Ausland">
        <Row num="41" label="Straße / Hausnummer / Zusatz">
          <input type="text" className="long" placeholder="Straße" value={s.auslandStrasse} onChange={(e) => update({ auslandStrasse: e.target.value })} />
          <input type="text" className="short" placeholder="Hausnr." value={s.auslandHausnr} onChange={(e) => update({ auslandHausnr: e.target.value })} />
          <input type="text" className="short" placeholder="Zusatz" value={s.auslandZusatz} onChange={(e) => update({ auslandZusatz: e.target.value })} />
        </Row>
        <Row num="43" label="Adressergänzung" alt>
          <input type="text" className="xlong" value={s.auslandAdressergaenzung} onChange={(e) => update({ auslandAdressergaenzung: e.target.value })} />
        </Row>
        <Row num="45" label="Postleitzahl / Ort">
          <input type="text" className="short" placeholder="PLZ" value={s.auslandPlz} onChange={(e) => update({ auslandPlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.auslandOrt} onChange={(e) => update({ auslandOrt: e.target.value })} />
        </Row>
        <Row num="47" label="Staat" alt>
          <KeineAngabeSelect value={s.auslandStaat} onChange={(v) => update({ auslandStaat: v })} options={STAATEN} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext(validate())} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
