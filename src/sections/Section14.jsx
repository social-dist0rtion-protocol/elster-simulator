import { useState } from 'react';
import { useForm, useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { BUNDESLAENDER, REGISTERARTEN, JA_NEIN } from '../constants';

function AddOrganModal({ onClose, onAdd }) {
  const [item, setItem] = useState({ bezeichnung: '', steuernummer: '', finanzamt: '', land: '' });
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">Organgesellschaft hinzufügen</div>
        <div className="modal-body">
          <SectionBlock title="Organgesellschaft">
            <Row num="401" label="Bezeichnung">
              <input type="text" className="xlong" value={item.bezeichnung} onChange={(e) => setItem({ ...item, bezeichnung: e.target.value })} />
            </Row>
            <Row num="402" label="Land (Bundesland)" alt>
              <KeineAngabeSelect value={item.land} onChange={(v) => setItem({ ...item, land: v })} options={BUNDESLAENDER} />
            </Row>
            <Row num="403" label="Steuernummer">
              <input type="text" className="medium" value={item.steuernummer} onChange={(e) => setItem({ ...item, steuernummer: e.target.value })} />
            </Row>
            <Row num="404" label="Finanzamt" alt>
              <input type="text" className="long" value={item.finanzamt} onChange={(e) => setItem({ ...item, finanzamt: e.target.value })} />
            </Row>
          </SectionBlock>
        </div>
        <div className="modal-footer">
          <button className="btn secondary" type="button" onClick={onClose}>Abbrechen</button>
          <button className="btn" type="button" onClick={() => { onAdd(item); onClose(); }}>Übernehmen</button>
        </div>
      </div>
    </div>
  );
}

export default function Section14({ onNext, onPrev, isFirst, isFinal }) {
  const { dispatch } = useForm();
  const [s, update] = useSection('s14');
  const [showModal, setShowModal] = useState(false);
  const charsLeft = 200 - (s.par5a9Zweck || '').length;

  return (
    <>
      <SectionBlock title="Organträger">
        <Row num="411" label="Organträger" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.organtraegerCheck1} onChange={(e) => update({ organtraegerCheck1: e.target.checked })} />
            <span>Die Gesellschaft ist Organträger für die Körperschaftsteuer.</span>
          </label>
        </Row>
        <Row num="412" label="" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.organtraegerCheck2} onChange={(e) => update({ organtraegerCheck2: e.target.checked })} />
            <span>Die Gesellschaft ist Organträger für die Gewerbesteuer.</span>
          </label>
        </Row>
        <Row num="413" label="" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.organtraegerCheck3} onChange={(e) => update({ organtraegerCheck3: e.target.checked })} />
            <span>Die Gesellschaft ist Organträger für die Umsatzsteuer.</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionBlock title="Organgesellschaft / Angaben zum Organträger">
        <table className="elster-table">
          <thead>
            <tr><th>Bezeichnung</th><th>Steuernummer</th><th>Finanzamt</th><th /></tr>
          </thead>
          <tbody>
            {s.organgesellschaften.length === 0 ? (
              <tr><td colSpan={4} className="empty">Keine Einträge vorhanden</td></tr>
            ) : s.organgesellschaften.map((it, i) => (
              <tr key={i}>
                <td>{it.bezeichnung}</td>
                <td>{it.steuernummer}</td>
                <td>{it.finanzamt}</td>
                <td>
                  <button className="btn small secondary" type="button" onClick={() => dispatch({ type: 'REMOVE_NESTED', section: 's14', field: 'organgesellschaften', idx: i })}>Löschen</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-actions">
          <button className="btn add" type="button" onClick={() => setShowModal(true)}>
            + Weitere Organgesellschaft hinzufügen
          </button>
        </div>
      </SectionBlock>

      <SectionBlock title="Konzernzugehörigkeit">
        <Row num="421" label="Die Gesellschaft gehört einem Konzern an" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.konzernzugehoerigkeit} onChange={(e) => update({ konzernzugehoerigkeit: e.target.checked })} />
            <span>Ja</span>
          </label>
        </Row>
        <Row num="422" label="Name des Mutterunternehmens" alt>
          <input type="text" className="xlong" value={s.konzernName} onChange={(e) => update({ konzernName: e.target.value })} />
        </Row>
        <Row num="423" label="Land (Bundesland)">
          <KeineAngabeSelect value={s.konzernLand} onChange={(v) => update({ konzernLand: v })} options={BUNDESLAENDER} />
        </Row>
        <Row num="424" label="Steuernummer" alt>
          <input type="text" className="medium" value={s.konzernSteuernummer} onChange={(e) => update({ konzernSteuernummer: e.target.value })} />
        </Row>
        <Row num="425" label="Finanzamt">
          <input type="text" className="long" value={s.konzernFinanzamt} onChange={(e) => update({ konzernFinanzamt: e.target.value })} />
        </Row>
        <Row num="426" label="W-IdNr." alt>
          <input type="text" className="medium" value={s.konzernWId} onChange={(e) => update({ konzernWId: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Angaben zum Registereintrag">
        <Row num="431" label="Ort des Amtsgerichts">
          <input type="text" className="long" value={s.registerOrt} onChange={(e) => update({ registerOrt: e.target.value })} />
        </Row>
        <Row num="432" label="Register" alt>
          <KeineAngabeSelect value={s.registerArt} onChange={(v) => update({ registerArt: v })} options={REGISTERARTEN} />
        </Row>
        <Row num="433" label="Registernummer">
          <input type="text" className="medium" value={s.registerNummer} onChange={(e) => update({ registerNummer: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Befreiung von der Körperschaftsteuer">
        <Row num="441" label="Befreiung wird beantragt?">
          <KeineAngabeSelect value={s.befreiungKst} onChange={(v) => update({ befreiungKst: v })} options={JA_NEIN} />
        </Row>
        <Row num="442" label="Nummer aus § 5 Abs. 1 KStG" alt>
          <input type="text" className="short" value={s.befreiungNummer} onChange={(e) => update({ befreiungNummer: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Bei Steuerbefreiung nach § 5 Abs. 1 Nr. 9 KStG">
        <Row num="451" label="Steuerbegünstigte Zwecke?">
          <KeineAngabeSelect value={s.par5a9} onChange={(v) => update({ par5a9: v })} options={JA_NEIN} />
        </Row>
        <Row num="452" label="Zweck der Körperschaft" alt full>
          <div style={{ width: '100%', maxWidth: 520 }}>
            <textarea maxLength={200} value={s.par5a9Zweck} onChange={(e) => update({ par5a9Zweck: e.target.value })} />
            <div className="char-counter">{charsLeft} Zeichen verbleiben</div>
          </div>
        </Row>
      </SectionBlock>

      {showModal ? (
        <AddOrganModal
          onClose={() => setShowModal(false)}
          onAdd={(item) => dispatch({ type: 'ADD_NESTED', section: 's14', field: 'organgesellschaften', item })}
        />
      ) : null}

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
