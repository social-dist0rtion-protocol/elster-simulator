import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { BUNDESLAENDER } from '../constants';

export default function Section13({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s13');

  return (
    <>
      <SectionBlock title="Komplementärin einer Personengesellschaft">
        <Row num="381" label="Angaben zur Komplementärfunktion" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.komplementaerin1} onChange={(e) => update({ komplementaerin1: e.target.checked })} />
            <span>Die Gesellschaft ist Komplementärin einer KG / GmbH &amp; Co. KG.</span>
          </label>
        </Row>
        <Row num="382" label="" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.komplementaerin2} onChange={(e) => update({ komplementaerin2: e.target.checked })} />
            <span>Die Gesellschaft ist am Vermögen der KG nicht beteiligt.</span>
          </label>
        </Row>
        <Row num="383" label="Bezeichnung der KG">
          <input type="text" className="xlong" value={s.kgBezeichnung} onChange={(e) => update({ kgBezeichnung: e.target.value })} />
        </Row>
        <Row num="384" label="Land (Bundesland)" alt>
          <KeineAngabeSelect value={s.kgLand} onChange={(v) => update({ kgLand: v })} options={BUNDESLAENDER} />
        </Row>
        <Row num="385" label="Steuernummer">
          <input type="text" className="medium" value={s.kgSteuernummer} onChange={(e) => update({ kgSteuernummer: e.target.value })} />
        </Row>
        <Row num="386" label="Finanzamt" alt>
          <input type="text" className="long" value={s.kgFinanzamt} onChange={(e) => update({ kgFinanzamt: e.target.value })} />
        </Row>
        <Row num="387" label="W-IdNr.">
          <input type="text" className="medium" value={s.kgWId} onChange={(e) => update({ kgWId: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Atypisch stille Beteiligung">
        <Row num="391" label="Es besteht eine atypisch stille Beteiligung" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.atypischStille} onChange={(e) => update({ atypischStille: e.target.checked })} />
            <span>Ja</span>
          </label>
        </Row>
        <Row num="392" label="Land (Bundesland)" alt>
          <KeineAngabeSelect value={s.asLand} onChange={(v) => update({ asLand: v })} options={BUNDESLAENDER} />
        </Row>
        <Row num="393" label="Steuernummer">
          <input type="text" className="medium" value={s.asSteuernummer} onChange={(e) => update({ asSteuernummer: e.target.value })} />
        </Row>
        <Row num="394" label="Finanzamt" alt>
          <input type="text" className="long" value={s.asFinanzamt} onChange={(e) => update({ asFinanzamt: e.target.value })} />
        </Row>
        <Row num="395" label="W-IdNr.">
          <input type="text" className="medium" value={s.asWId} onChange={(e) => update({ asWId: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
