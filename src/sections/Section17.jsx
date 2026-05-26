import { useSection, useForm } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { JA_NEIN } from '../constants';

export default function Section17({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s17');
  const { state } = useForm();
  const vermoegen = state.s1.vermoegensverwaltend;

  return (
    <>
      {vermoegen ? (
        <div className="grey-hint">
          Hinweis: Da Sie unter Punkt 1 "ausschließlich vermögensverwaltend" angegeben haben, sind diese Angaben grundsätzlich nicht erforderlich. Sie können die Seite dennoch ausfüllen oder mit "Nächste Seite" fortfahren.
        </div>
      ) : null}

      <SectionBlock title="Geschäftsveräußerung im Ganzen">
        <Row num="491" label="Hat eine Geschäftsveräußerung im Ganzen stattgefunden?">
          <KeineAngabeSelect value={s.geschaeftsveraeusserung} onChange={(v) => update({ geschaeftsveraeusserung: v })} options={JA_NEIN} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Summe der Umsätze (geschätzt)">
        <Row num="501" label="Gründungsjahr (EUR)">
          <input type="number" className="medium" step="0.01" value={s.umsatzG} onChange={(e) => update({ umsatzG: e.target.value })} />
        </Row>
        <Row num="502" label="Folgejahr (EUR)" alt>
          <input type="number" className="medium" step="0.01" value={s.umsatzF} onChange={(e) => update({ umsatzF: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Kleinunternehmer-Regelung">
        <Row num="511" label="" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.kleinunternehmer1} onChange={(e) => update({ kleinunternehmer1: e.target.checked })} />
            <span>Die Kleinunternehmer-Regelung gemäß § 19 UStG wird in Anspruch genommen.</span>
          </label>
        </Row>
        <Row num="512" label="" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.kleinunternehmer2} onChange={(e) => update({ kleinunternehmer2: e.target.checked })} />
            <span>Es wird auf die Anwendung der Kleinunternehmer-Regelung verzichtet (Optionserklärung).</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionBlock title="Voraussichtliche Zahllast / Überschuss">
        <Row num="521" label="Voraussichtliche Umsatzsteuer">
          <KeineAngabeSelect value={s.voraussichtlicheUst} onChange={(v) => update({ voraussichtlicheUst: v })} options={['Zahllast', 'Überschuss']} />
        </Row>
        <Row num="522" label="Betrag (EUR)" alt>
          <input type="number" className="medium" step="0.01" value={s.voraussichtlicheUstBetrag} onChange={(e) => update({ voraussichtlicheUstBetrag: e.target.value })} />
        </Row>
        <Row num="523" label="" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.voranmeldungMonatlich} onChange={(e) => update({ voranmeldungMonatlich: e.target.checked })} />
            <span>Voranmeldungszeitraum: Kalendermonat (statt Quartal).</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionBlock title="Steuerbefreiung">
        <Row num="531" label="Es werden steuerfreie Umsätze ausgeführt?">
          <KeineAngabeSelect value={s.steuerbefreiung} onChange={(v) => update({ steuerbefreiung: v })} options={JA_NEIN} />
        </Row>
        <Row num="532" label="Nummer aus § 4 UStG" alt>
          <input type="text" className="short" value={s.steuerbefreiungNummer} onChange={(e) => update({ steuerbefreiungNummer: e.target.value })} />
        </Row>
        <Row num="533" label="Art des Umsatzes" full>
          <textarea value={s.steuerbefreiungArt} onChange={(e) => update({ steuerbefreiungArt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Steuersatz ermäßigt § 12 Abs. 2 UStG">
        <Row num="541" label="Es werden Umsätze zum ermäßigten Steuersatz ausgeführt?">
          <KeineAngabeSelect value={s.ermaessigt} onChange={(v) => update({ ermaessigt: v })} options={JA_NEIN} />
        </Row>
        <Row num="542" label="Nummer aus § 12 Abs. 2 UStG" alt>
          <input type="text" className="short" value={s.ermaessigtNummer} onChange={(e) => update({ ermaessigtNummer: e.target.value })} />
        </Row>
        <Row num="543" label="Art des Umsatzes" full>
          <textarea value={s.ermaessigtArt} onChange={(e) => update({ ermaessigtArt: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Steuersatz § 12 Abs. 3 UStG (Nullsteuersatz)">
        <Row num="551" label="Es werden Umsätze zum Nullsteuersatz ausgeführt?">
          <KeineAngabeSelect value={s.null12abs3} onChange={(v) => update({ null12abs3: v })} options={JA_NEIN} />
        </Row>
        <Row num="552" label="Nummer 1 (Photovoltaikanlagen)" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.null12abs3_n1} onChange={(e) => update({ null12abs3_n1: e.target.checked })} />
            <span>Nummer 1</span>
          </label>
        </Row>
        <Row num="553" label="Nummer 2" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.null12abs3_n2} onChange={(e) => update({ null12abs3_n2: e.target.checked })} />
            <span>Nummer 2</span>
          </label>
        </Row>
        <Row num="554" label="Nummer 3" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.null12abs3_n3} onChange={(e) => update({ null12abs3_n3: e.target.checked })} />
            <span>Nummer 3</span>
          </label>
        </Row>
        <Row num="555" label="Nummer 4" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.null12abs3_n4} onChange={(e) => update({ null12abs3_n4: e.target.checked })} />
            <span>Nummer 4</span>
          </label>
        </Row>
        <Row num="556" label="Art des Umsatzes" alt full>
          <textarea value={s.null12abs3Art} onChange={(e) => update({ null12abs3Art: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Durchschnittssatzbesteuerung (land- und forstwirtschaftliche Betriebe, § 24 UStG)">
        <Row num="561" label="Wird die Durchschnittssatzbesteuerung angewendet?">
          <KeineAngabeSelect value={s.landforstw} onChange={(v) => update({ landforstw: v })} options={JA_NEIN} />
        </Row>
        <Row num="562" label="" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.landforstw1} onChange={(e) => update({ landforstw1: e.target.checked })} />
            <span>Es liegt ein landwirtschaftlicher Betrieb vor.</span>
          </label>
        </Row>
        <Row num="563" label="" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.landforstw2} onChange={(e) => update({ landforstw2: e.target.checked })} />
            <span>Es liegt ein forstwirtschaftlicher Betrieb vor.</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionBlock title="Soll- / Istversteuerung der Entgelte">
        <Row num="571" label="Versteuerung">
          <KeineAngabeSelect value={s.sollist} onChange={(v) => update({ sollist: v })} options={[
            { value: 'soll', label: 'Sollversteuerung' },
            { value: 'ist', label: 'Istversteuerung' },
          ]} />
        </Row>
        <Row num="572" label="" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.sollist1} onChange={(e) => update({ sollist1: e.target.checked })} />
            <span>Antrag auf Istversteuerung nach § 20 UStG.</span>
          </label>
        </Row>
        <Row num="573" label="" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.sollist2} onChange={(e) => update({ sollist2: e.target.checked })} />
            <span>Gesamtumsatz im vorangegangenen Kalenderjahr nicht mehr als 600.000 EUR.</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
