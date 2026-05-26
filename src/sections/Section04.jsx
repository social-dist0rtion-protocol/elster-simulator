import { useState } from 'react';
import { useForm, useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { ANREDEN, BUNDESLAENDER } from '../constants';

function AddVertreterModal({ onClose, onAdd }) {
  const [item, setItem] = useState({
    anrede: '', name: '', vorname: '', namensvorsatz: '', namenszusatz: '',
    geburtsdatum: '', idnr: '', taetigkeit: '', bundesland: '',
    steuernummer: '', finanzamt: 'Wird automatisch ermittelt',
    inlandStrasse: '', inlandHausnr: '', inlandPlz: '', inlandOrt: '',
    auslandStrasse: '', auslandPlz: '', auslandOrt: '', auslandStaat: '',
    postfach: '', plzPostfach: '', ortPostfach: '',
  });

  const set = (patch) => setItem({ ...item, ...patch });

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">Gesetzlichen Vertreter hinzufügen</div>
        <div className="modal-body">
          <SectionBlock title="Natürliche Person">
            <Row num="61" label="Anrede">
              <KeineAngabeSelect value={item.anrede} onChange={(v) => set({ anrede: v })} options={ANREDEN} />
            </Row>
            <Row num="62" label="Name" alt>
              <input type="text" className="long" value={item.name} onChange={(e) => set({ name: e.target.value })} />
            </Row>
            <Row num="63" label="Vorname">
              <input type="text" className="long" value={item.vorname} onChange={(e) => set({ vorname: e.target.value })} />
            </Row>
            <Row num="64" label="Namensvorsatz" alt>
              <input type="text" className="medium" value={item.namensvorsatz} onChange={(e) => set({ namensvorsatz: e.target.value })} />
            </Row>
            <Row num="65" label="Namenszusatz">
              <input type="text" className="medium" value={item.namenszusatz} onChange={(e) => set({ namenszusatz: e.target.value })} />
            </Row>
            <Row num="66" label="Geburtsdatum" alt>
              <input type="date" value={item.geburtsdatum} onChange={(e) => set({ geburtsdatum: e.target.value })} />
            </Row>
            <Row num="67" label="Identifikationsnummer (11 Ziffern)">
              <input type="text" className="medium" maxLength={11} value={item.idnr} onChange={(e) => set({ idnr: e.target.value })} />
            </Row>
            <Row num="68" label="Berufliche Tätigkeit" alt>
              <input type="text" className="xlong" value={item.taetigkeit} onChange={(e) => set({ taetigkeit: e.target.value })} />
            </Row>
          </SectionBlock>

          <SectionBlock title="Steuerliche Zuordnung">
            <Row num="71" label="Land (Bundesland)">
              <KeineAngabeSelect value={item.bundesland} onChange={(v) => set({ bundesland: v })} options={BUNDESLAENDER} />
            </Row>
            <Row num="72" label="Steuernummer" alt>
              <input type="text" className="medium" value={item.steuernummer} onChange={(e) => set({ steuernummer: e.target.value })} />
            </Row>
            <Row num="73" label="Finanzamt">
              <input type="text" className="long" value={item.finanzamt} readOnly style={{ background: '#f0f0f0', color: '#888' }} />
              <span className="subtle">(wird automatisch ermittelt)</span>
            </Row>
          </SectionBlock>

          <SectionBlock title="Adresse im Inland">
            <Row num="81" label="Straße / Hausnummer">
              <input type="text" className="long" placeholder="Straße" value={item.inlandStrasse} onChange={(e) => set({ inlandStrasse: e.target.value })} />
              <input type="text" className="short" placeholder="Hausnr." value={item.inlandHausnr} onChange={(e) => set({ inlandHausnr: e.target.value })} />
            </Row>
            <Row num="83" label="Postleitzahl / Ort" alt>
              <input type="text" className="short" placeholder="PLZ" value={item.inlandPlz} onChange={(e) => set({ inlandPlz: e.target.value })} />
              <input type="text" className="long" placeholder="Ort" value={item.inlandOrt} onChange={(e) => set({ inlandOrt: e.target.value })} />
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

export default function Section04({ onNext, onPrev, isFirst, isFinal }) {
  const { dispatch } = useForm();
  const [s] = useSection('s4');
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <SectionBlock title="Gesetzlicher Vertreter (Geschäftsführer/-in, Vorstand)">
        <table className="elster-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Vorname</th>
              <th>Geburtsdatum</th>
              <th>IdNr.</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {s.items.length === 0 ? (
              <tr><td colSpan={5} className="empty">Keine Einträge vorhanden</td></tr>
            ) : s.items.map((it, i) => (
              <tr key={i}>
                <td>{it.name}</td>
                <td>{it.vorname}</td>
                <td>{it.geburtsdatum}</td>
                <td>{it.idnr}</td>
                <td>
                  <button className="btn small secondary" type="button" onClick={() => dispatch({ type: 'REMOVE_ITEM', section: 's4', idx: i })}>Löschen</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-actions">
          <button className="btn add" type="button" onClick={() => setShowModal(true)}>
            + Weitere gesetzliche Vertreter hinzufügen
          </button>
        </div>
      </SectionBlock>

      {showModal ? (
        <AddVertreterModal
          onClose={() => setShowModal(false)}
          onAdd={(item) => dispatch({ type: 'ADD_ITEM', section: 's4', item })}
        />
      ) : null}

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
