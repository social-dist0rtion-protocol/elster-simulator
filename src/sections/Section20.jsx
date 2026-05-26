import { useState } from 'react';
import { useForm, useSection } from '../FormContext';
import { SectionBlock, Row } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

function AddMarktplatzModal({ onClose, onAdd }) {
  const [item, setItem] = useState({ name: '', merkmal: '' });
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">Elektronischer Marktplatz hinzufügen</div>
        <div className="modal-body">
          <SectionBlock title="Marktplatz">
            <Row num="218" label="Name des Marktplatzes">
              <input type="text" className="xlong" value={item.name} onChange={(e) => setItem({ ...item, name: e.target.value })} />
            </Row>
            <Row num="219" label="Identifikationsmerkmal" alt>
              <input type="text" className="xlong" value={item.merkmal} onChange={(e) => setItem({ ...item, merkmal: e.target.value })} />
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

export default function Section20({ onNext, onPrev, isFirst, isFinal }) {
  const { dispatch } = useForm();
  const [s, update] = useSection('s20');
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <SectionBlock title="Vertriebsweg">
        <Row num="215" label="" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.vertrieb215} onChange={(e) => update({ vertrieb215: e.target.checked })} />
            <span>Verkauf über die eigene Internetseite (Online-Shop)</span>
          </label>
        </Row>
        <Row num="217" label="" alt checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.vertrieb217} onChange={(e) => update({ vertrieb217: e.target.checked })} />
            <span>Verkauf über elektronische Marktplätze Dritter (Plattformen)</span>
          </label>
        </Row>
        <Row num="216" label="Web-Adresse">
          <input type="url" className="xlong" placeholder="https://" value={s.webadresse} onChange={(e) => update({ webadresse: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionBlock title="Elektronische Marktplätze">
        <table className="elster-table">
          <thead>
            <tr><th>Name des Marktplatzes</th><th>Identifikationsmerkmal</th><th /></tr>
          </thead>
          <tbody>
            {s.marktplaetze.length === 0 ? (
              <tr><td colSpan={3} className="empty">Keine Einträge vorhanden</td></tr>
            ) : s.marktplaetze.map((it, i) => (
              <tr key={i}>
                <td>{it.name}</td>
                <td>{it.merkmal}</td>
                <td>
                  <button className="btn small secondary" type="button" onClick={() => dispatch({ type: 'REMOVE_NESTED', section: 's20', field: 'marktplaetze', idx: i })}>Löschen</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-actions">
          <button className="btn add" type="button" onClick={() => setShowModal(true)}>
            + Weiteren Marktplatz hinzufügen
          </button>
        </div>
      </SectionBlock>

      {showModal ? (
        <AddMarktplatzModal
          onClose={() => setShowModal(false)}
          onAdd={(item) => dispatch({ type: 'ADD_NESTED', section: 's20', field: 'marktplaetze', item })}
        />
      ) : null}

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
