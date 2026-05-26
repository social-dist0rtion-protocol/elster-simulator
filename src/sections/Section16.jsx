import { useSection } from '../FormContext';
import { SectionBlock, Row } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

export default function Section16({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s16');

  return (
    <>
      <SectionBlock title="Anzahl der Arbeitnehmer">
        <Row num="461" label="Anzahl der Arbeitnehmer insgesamt">
          <input type="number" className="short" value={s.anInsgesamt} onChange={(e) => update({ anInsgesamt: e.target.value })} />
        </Row>
        <Row num="462" label="davon Gesellschafter / Ehegatten" alt>
          <input type="number" className="short" value={s.anGesellschafterEhe} onChange={(e) => update({ anGesellschafterEhe: e.target.value })} />
        </Row>
        <Row num="463" label="davon Minijobber (geringfügig Beschäftigte)">
          <input type="number" className="short" value={s.anMinijobber} onChange={(e) => update({ anMinijobber: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Lohnsteuer">
        <Row num="471" label="Beginn der Lohnzahlungen">
          <input type="date" value={s.beginnLohnzahlungen} onChange={(e) => update({ beginnLohnzahlungen: e.target.value })} />
        </Row>
        <Row num="472" label="Voraussichtliche Lohnsteuer im Kalenderjahr (EUR)" alt>
          <input type="number" className="medium" step="0.01" value={s.voraussichtlicheLst} onChange={(e) => update({ voraussichtlicheLst: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Lohnsteuerliche Betriebsstätte">
        <Row num="481" label="Bezeichnung">
          <input type="text" className="xlong" value={s.lstBetriebsstaetteBezeichnung} onChange={(e) => update({ lstBetriebsstaetteBezeichnung: e.target.value })} />
        </Row>
        <Row num="482" label="Straße / Hausnummer" alt>
          <input type="text" className="xlong" value={s.lstBetriebsstaetteStrasse} onChange={(e) => update({ lstBetriebsstaetteStrasse: e.target.value })} />
        </Row>
        <Row num="483" label="Adressergänzung">
          <input type="text" className="xlong" value={s.lstBetriebsstaetteZusatz} onChange={(e) => update({ lstBetriebsstaetteZusatz: e.target.value })} />
        </Row>
        <Row num="484" label="Postleitzahl / Ort" alt>
          <input type="text" className="short" placeholder="PLZ" value={s.lstBetriebsstaettePlz} onChange={(e) => update({ lstBetriebsstaettePlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.lstBetriebsstaetteOrt} onChange={(e) => update({ lstBetriebsstaetteOrt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
