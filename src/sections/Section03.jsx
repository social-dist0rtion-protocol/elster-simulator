import { useState } from 'react';
import { useForm, useSection } from '../FormContext';
import { SectionBlock, Row } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

function AddBetriebsstaetteModal({ onClose, onAdd }) {
  const [item, setItem] = useState({
    bezeichnung: '',
    strasse: '',
    hausnr: '',
    plz: '',
    ort: '',
    art: '',
  });
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">Weitere Betriebsstätte hinzufügen</div>
        <div className="modal-body">
          <SectionBlock title="Angaben zur Betriebsstätte">
            <Row num="51" label="Bezeichnung der Betriebsstätte">
              <input type="text" className="xlong" value={item.bezeichnung} onChange={(e) => setItem({ ...item, bezeichnung: e.target.value })} />
            </Row>
            <Row num="52" label="Art der Betriebsstätte" alt>
              <input type="text" className="xlong" value={item.art} onChange={(e) => setItem({ ...item, art: e.target.value })} />
            </Row>
            <Row num="53" label="Straße / Hausnummer">
              <input type="text" className="long" placeholder="Straße" value={item.strasse} onChange={(e) => setItem({ ...item, strasse: e.target.value })} />
              <input type="text" className="short" placeholder="Hausnr." value={item.hausnr} onChange={(e) => setItem({ ...item, hausnr: e.target.value })} />
            </Row>
            <Row num="54" label="Postleitzahl / Ort" alt>
              <input type="text" className="short" placeholder="PLZ" value={item.plz} onChange={(e) => setItem({ ...item, plz: e.target.value })} />
              <input type="text" className="long" placeholder="Ort" value={item.ort} onChange={(e) => setItem({ ...item, ort: e.target.value })} />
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

export default function Section03({ onNext, onPrev, isFirst, isFinal }) {
  const { dispatch } = useForm();
  const [s] = useSection('s3');
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <SectionBlock title="Betriebsstätten">
        <table className="elster-table">
          <thead>
            <tr>
              <th>Bezeichnung</th>
              <th>Art</th>
              <th>Straße</th>
              <th>PLZ / Ort</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {s.items.length === 0 ? (
              <tr><td colSpan={5} className="empty">Keine Einträge vorhanden</td></tr>
            ) : s.items.map((it, i) => (
              <tr key={i}>
                <td>{it.bezeichnung}</td>
                <td>{it.art}</td>
                <td>{it.strasse} {it.hausnr}</td>
                <td>{it.plz} {it.ort}</td>
                <td>
                  <button className="btn small secondary" type="button" onClick={() => dispatch({ type: 'REMOVE_ITEM', section: 's3', idx: i })}>Löschen</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-actions">
          <button className="btn add" type="button" onClick={() => setShowModal(true)}>
            + Weitere Betriebsstätten hinzufügen
          </button>
        </div>
      </SectionBlock>

      {showModal ? (
        <AddBetriebsstaetteModal
          onClose={() => setShowModal(false)}
          onAdd={(item) => dispatch({ type: 'ADD_ITEM', section: 's3', item })}
        />
      ) : null}

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
