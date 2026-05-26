import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { ENTSTANDEN_DURCH, BEWERTUNG, JA_NEIN, BUNDESLAENDER, STAATEN } from '../constants';

export default function Section11({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s11');

  return (
    <>
      <SectionBlock title="Angaben zur Gründung">
        <Row num="291" label="Das Unternehmen ist entstanden durch">
          <KeineAngabeSelect value={s.entstandenDurch} onChange={(v) => update({ entstandenDurch: v })} options={ENTSTANDEN_DURCH} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Bei Bargründung / Sachgründung">
        <Row num="301" label="Bezeichnung der eingebrachten Wirtschaftsgüter">
          <input type="text" className="xlong" value={s.bargruendungWg} onChange={(e) => update({ bargruendungWg: e.target.value })} />
        </Row>
        <Row num="302" label="Sachgründungsbericht beigefügt?" alt>
          <KeineAngabeSelect value={s.sachgruendungsbericht} onChange={(v) => update({ sachgruendungsbericht: v })} options={JA_NEIN} />
        </Row>
        <Row num="303" label="Herkunft des Wirtschaftsguts" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.ausBetriebsvermoegen} onChange={(e) => update({ ausBetriebsvermoegen: e.target.checked })} />
            <span>aus Betriebsvermögen</span>
          </label>
          <label className="checkbox-label" style={{ marginLeft: 16 }}>
            <input type="checkbox" checked={s.ausPrivatvermoegen} onChange={(e) => update({ ausPrivatvermoegen: e.target.checked })} />
            <span>aus Privatvermögen</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionBlock title="Einbringung eines Betriebs (oder Teilbetriebs oder Mitunternehmeranteils) nach § 20 Abs. 1 UmwStG">
        <Row num="311" label="Bezeichnung des Betriebs">
          <input type="text" className="xlong" value={s.einbringungBezeichnung} onChange={(e) => update({ einbringungBezeichnung: e.target.value })} />
        </Row>
        <Row num="312" label="Stichtag" alt>
          <input type="date" value={s.einbringungStichtag} onChange={(e) => update({ einbringungStichtag: e.target.value })} />
        </Row>
        <Row num="313" label="Land (Bundesland)">
          <KeineAngabeSelect value={s.einbringungLand} onChange={(v) => update({ einbringungLand: v })} options={BUNDESLAENDER} />
        </Row>
        <Row num="314" label="Steuernummer" alt>
          <input type="text" className="medium" value={s.einbringungSteuernummer} onChange={(e) => update({ einbringungSteuernummer: e.target.value })} />
        </Row>
        <Row num="315" label="Finanzamt">
          <input type="text" className="long" value={s.einbringungFinanzamt} onChange={(e) => update({ einbringungFinanzamt: e.target.value })} />
        </Row>
        <Row num="316" label="USt-IdNr." alt>
          <input type="text" className="medium" value={s.einbringungUstId} onChange={(e) => update({ einbringungUstId: e.target.value })} />
        </Row>
        <Row num="317" label="W-IdNr.">
          <input type="text" className="medium" value={s.einbringungWId} onChange={(e) => update({ einbringungWId: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="(Qualifizierter) Anteilstausch nach § 21 UmwStG">
        <Row num="321" label="Bezeichnung">
          <input type="text" className="xlong" value={s.anteilstauschBezeichnung} onChange={(e) => update({ anteilstauschBezeichnung: e.target.value })} />
        </Row>
        <Row num="322" label="Stichtag" alt>
          <input type="date" value={s.anteilstauschStichtag} onChange={(e) => update({ anteilstauschStichtag: e.target.value })} />
        </Row>
        <Row num="323" label="Land (Bundesland)">
          <KeineAngabeSelect value={s.anteilstauschLand} onChange={(v) => update({ anteilstauschLand: v })} options={BUNDESLAENDER} />
        </Row>
        <Row num="324" label="Steuernummer" alt>
          <input type="text" className="medium" value={s.anteilstauschSteuernummer} onChange={(e) => update({ anteilstauschSteuernummer: e.target.value })} />
        </Row>
        <Row num="325" label="Finanzamt">
          <input type="text" className="long" value={s.anteilstauschFinanzamt} onChange={(e) => update({ anteilstauschFinanzamt: e.target.value })} />
        </Row>
        <Row num="326" label="USt-IdNr. / W-IdNr." alt>
          <input type="text" className="medium" placeholder="USt-IdNr." value={s.anteilstauschUstId} onChange={(e) => update({ anteilstauschUstId: e.target.value })} />
          <input type="text" className="medium" placeholder="W-IdNr." value={s.anteilstauschWId} onChange={(e) => update({ anteilstauschWId: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="(Qualifizierter) Anteilstausch nach § 21 UmwStG — ausländische Beteiligung">
        <Row num="331" label="Bezeichnung">
          <input type="text" className="xlong" value={s.anteilstauschAuslBezeichnung} onChange={(e) => update({ anteilstauschAuslBezeichnung: e.target.value })} />
        </Row>
        <Row num="332" label="Stichtag" alt>
          <input type="date" value={s.anteilstauschAuslStichtag} onChange={(e) => update({ anteilstauschAuslStichtag: e.target.value })} />
        </Row>
        <Row num="333" label="Staat">
          <KeineAngabeSelect value={s.anteilstauschAuslStaat} onChange={(v) => update({ anteilstauschAuslStaat: v })} options={STAATEN} />
        </Row>
        <Row num="334" label="Ausländische USt-IdNr." alt>
          <input type="text" className="medium" value={s.anteilstauschAuslUstId} onChange={(e) => update({ anteilstauschAuslUstId: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Umwandlung nach UmwG">
        <Row num="341" label="Bezeichnung">
          <input type="text" className="xlong" value={s.umwandlungBezeichnung} onChange={(e) => update({ umwandlungBezeichnung: e.target.value })} />
        </Row>
        <Row num="342" label="Stichtag" alt>
          <input type="date" value={s.umwandlungStichtag} onChange={(e) => update({ umwandlungStichtag: e.target.value })} />
        </Row>
        <Row num="343" label="Land (Bundesland)">
          <KeineAngabeSelect value={s.umwandlungLand} onChange={(v) => update({ umwandlungLand: v })} options={BUNDESLAENDER} />
        </Row>
        <Row num="344" label="Steuernummer" alt>
          <input type="text" className="medium" value={s.umwandlungSteuernummer} onChange={(e) => update({ umwandlungSteuernummer: e.target.value })} />
        </Row>
        <Row num="345" label="Finanzamt">
          <input type="text" className="long" value={s.umwandlungFinanzamt} onChange={(e) => update({ umwandlungFinanzamt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Bewertung">
        <Row num="351" label="Bewertung der eingebrachten Wirtschaftsgüter">
          <KeineAngabeSelect value={s.bewertung} onChange={(v) => update({ bewertung: v })} options={BEWERTUNG} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
