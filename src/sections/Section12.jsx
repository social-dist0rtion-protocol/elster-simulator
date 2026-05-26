import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { BUNDESLAENDER } from '../constants';

export default function Section12({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s12');
  const charsLeft = 200 - (s.grundlagen || '').length;

  return (
    <>
      <SectionBlock title="Betriebsaufspaltung">
        <Row num="361" label="Es handelt sich um die Betriebsgesellschaft im Rahmen einer Betriebsaufspaltung" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.betriebsaufspaltung} onChange={(e) => update({ betriebsaufspaltung: e.target.checked })} />
            <span>Ja</span>
          </label>
        </Row>
        <Row num="362" label="Bezeichnung des Besitzunternehmens" alt>
          <input type="text" className="xlong" value={s.besitzBezeichnung} onChange={(e) => update({ besitzBezeichnung: e.target.value })} />
        </Row>
        <Row num="363" label="Land (Bundesland)">
          <KeineAngabeSelect value={s.besitzLand} onChange={(v) => update({ besitzLand: v })} options={BUNDESLAENDER} />
        </Row>
        <Row num="364" label="Steuernummer" alt>
          <input type="text" className="medium" value={s.besitzSteuernummer} onChange={(e) => update({ besitzSteuernummer: e.target.value })} />
        </Row>
        <Row num="365" label="Finanzamt">
          <input type="text" className="long" value={s.besitzFinanzamt} onChange={(e) => update({ besitzFinanzamt: e.target.value })} />
        </Row>
        <Row num="366" label="USt-IdNr. / W-IdNr." alt>
          <input type="text" className="medium" placeholder="USt-IdNr." value={s.besitzUstId} onChange={(e) => update({ besitzUstId: e.target.value })} />
          <input type="text" className="medium" placeholder="W-IdNr." value={s.besitzWId} onChange={(e) => update({ besitzWId: e.target.value })} />
        </Row>
        <Row num="367" label="Adresse — Straße / PLZ / Ort">
          <input type="text" className="long" placeholder="Straße" value={s.besitzStrasse} onChange={(e) => update({ besitzStrasse: e.target.value })} />
          <input type="text" className="short" placeholder="PLZ" value={s.besitzPlz} onChange={(e) => update({ besitzPlz: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.besitzOrt} onChange={(e) => update({ besitzOrt: e.target.value })} />
        </Row>
        <Row num="371" label="Bezeichnung der überlassenen wesentlichen Betriebsgrundlagen" full alt>
          <div style={{ width: '100%', maxWidth: 520 }}>
            <textarea
              maxLength={200}
              value={s.grundlagen}
              onChange={(e) => update({ grundlagen: e.target.value })}
            />
            <div className="char-counter">{charsLeft} Zeichen verbleiben</div>
          </div>
        </Row>
        <Row num="373" label="Datum des Miet- / Pachtvertrags">
          <input type="date" value={s.mietvertragDatum} onChange={(e) => update({ mietvertragDatum: e.target.value })} />
        </Row>
        <Row num="374" label="Beginn der tatsächlichen Nutzung" alt>
          <input type="date" value={s.nutzungBeginn} onChange={(e) => update({ nutzungBeginn: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
