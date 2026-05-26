import { useState } from 'react';
import { useForm, useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { ANREDEN, BUNDESLAENDER, JA_NEIN } from '../constants';

function AddAnteilseignerModal({ onClose, onAdd }) {
  const [item, setItem] = useState({
    lfdNr: '', anrede: '', name: '', vorname: '', namensvorsatz: '', namenszusatz: '',
    geburtsdatum: '', idnr: '', taetigkeit: '',
    inlandStrasse: '', inlandPlz: '', inlandOrt: '',
    bundesland: '', steuernummer: '', finanzamt: 'Wird automatisch ermittelt', wIdNr: '',
    firmenname: '', artBetrieb: '',
    nominellEuro: '', nominellCent: '', prozent: '',
    natuerlich: true,
  });
  const set = (p) => setItem({ ...item, ...p });

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">Anteilseigner hinzufügen</div>
        <div className="modal-body">
          <SectionBlock title="Allgemein">
            <Row num="221" label="Laufende Nummer der Geschäftsanteile">
              <input type="text" className="short" value={item.lfdNr} onChange={(e) => set({ lfdNr: e.target.value })} />
            </Row>
            <Row num="222" label="Natürliche Person?" alt>
              <label className="checkbox-label">
                <input type="checkbox" checked={item.natuerlich} onChange={(e) => set({ natuerlich: e.target.checked })} />
                <span>Ja, natürliche Person</span>
              </label>
            </Row>
          </SectionBlock>

          {item.natuerlich ? (
            <>
              <SectionBlock title="Natürliche Person">
                <Row num="231" label="Anrede">
                  <KeineAngabeSelect value={item.anrede} onChange={(v) => set({ anrede: v })} options={ANREDEN} />
                </Row>
                <Row num="232" label="Name" alt>
                  <input type="text" className="long" value={item.name} onChange={(e) => set({ name: e.target.value })} />
                </Row>
                <Row num="233" label="Vorname">
                  <input type="text" className="long" value={item.vorname} onChange={(e) => set({ vorname: e.target.value })} />
                </Row>
                <Row num="234" label="Namensvorsatz" alt>
                  <input type="text" className="medium" value={item.namensvorsatz} onChange={(e) => set({ namensvorsatz: e.target.value })} />
                </Row>
                <Row num="235" label="Namenszusatz">
                  <input type="text" className="medium" value={item.namenszusatz} onChange={(e) => set({ namenszusatz: e.target.value })} />
                </Row>
                <Row num="236" label="Geburtsdatum" alt>
                  <input type="date" value={item.geburtsdatum} onChange={(e) => set({ geburtsdatum: e.target.value })} />
                </Row>
                <Row num="237" label="Identifikationsnummer">
                  <input type="text" className="medium" maxLength={11} value={item.idnr} onChange={(e) => set({ idnr: e.target.value })} />
                </Row>
                <Row num="238" label="Berufliche Tätigkeit" alt>
                  <input type="text" className="xlong" value={item.taetigkeit} onChange={(e) => set({ taetigkeit: e.target.value })} />
                </Row>
              </SectionBlock>

              <SectionBlock title="Adresse im Inland">
                <Row num="241" label="Straße">
                  <input type="text" className="xlong" value={item.inlandStrasse} onChange={(e) => set({ inlandStrasse: e.target.value })} />
                </Row>
                <Row num="243" label="PLZ / Ort" alt>
                  <input type="text" className="short" placeholder="PLZ" value={item.inlandPlz} onChange={(e) => set({ inlandPlz: e.target.value })} />
                  <input type="text" className="long" placeholder="Ort" value={item.inlandOrt} onChange={(e) => set({ inlandOrt: e.target.value })} />
                </Row>
              </SectionBlock>

              <SectionBlock title="Weitere Angaben zur natürlichen Person">
                <Row num="251" label="Bundesland">
                  <KeineAngabeSelect value={item.bundesland} onChange={(v) => set({ bundesland: v })} options={BUNDESLAENDER} />
                </Row>
                <Row num="252" label="Steuernummer" alt>
                  <input type="text" className="medium" value={item.steuernummer} onChange={(e) => set({ steuernummer: e.target.value })} />
                </Row>
                <Row num="253" label="Finanzamt">
                  <input type="text" className="long" readOnly style={{ background: '#f0f0f0', color: '#888' }} value={item.finanzamt} />
                </Row>
                <Row num="254" label="W-IdNr" alt>
                  <input type="text" className="medium" value={item.wIdNr} onChange={(e) => set({ wIdNr: e.target.value })} />
                </Row>
              </SectionBlock>
            </>
          ) : (
            <SectionBlock title="Nicht natürliche Person">
              <Row num="261" label="Anrede">
                <KeineAngabeSelect value={item.anrede} onChange={(v) => set({ anrede: v })} options={ANREDEN} />
              </Row>
              <Row num="262" label="Firmenname" alt>
                <input type="text" className="xlong" value={item.firmenname} onChange={(e) => set({ firmenname: e.target.value })} />
              </Row>
              <Row num="263" label="Art des Betriebes">
                <input type="text" className="xlong" value={item.artBetrieb} onChange={(e) => set({ artBetrieb: e.target.value })} />
              </Row>
              <Row num="265" label="Adresse — Straße" alt>
                <input type="text" className="xlong" value={item.inlandStrasse} onChange={(e) => set({ inlandStrasse: e.target.value })} />
              </Row>
              <Row num="267" label="PLZ / Ort">
                <input type="text" className="short" placeholder="PLZ" value={item.inlandPlz} onChange={(e) => set({ inlandPlz: e.target.value })} />
                <input type="text" className="long" placeholder="Ort" value={item.inlandOrt} onChange={(e) => set({ inlandOrt: e.target.value })} />
              </Row>
            </SectionBlock>
          )}

          <SectionBlock title="Beteiligung">
            <Row num="271" label="Höhe nominell (Euro / Cent)">
              <input type="text" className="medium" placeholder="EUR" value={item.nominellEuro} onChange={(e) => set({ nominellEuro: e.target.value })} />
              <input type="text" className="short" placeholder="Cent" value={item.nominellCent} onChange={(e) => set({ nominellCent: e.target.value })} />
            </Row>
            <Row num="273" label="Höhe in Prozent" alt>
              <input type="number" className="short" step="0.01" min="0" max="100" value={item.prozent} onChange={(e) => set({ prozent: e.target.value })} />
              <span>%</span>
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

export default function Section10({ onNext, onPrev, isFirst, isFinal }) {
  const { dispatch } = useForm();
  const [s, update] = useSection('s10');
  const [showModal, setShowModal] = useState(false);
  const sum = s.items.reduce((acc, it) => acc + (parseFloat(it.prozent) || 0), 0);

  const validate = () => {
    const errs = [];
    if (s.items.length > 0 && Math.abs(sum - 100) > 0.001) {
      errs.push(`Die Summe der Beteiligungen muss 100,00 % betragen. Aktuell: ${sum.toFixed(2)} %.`);
    }
    return errs;
  };

  return (
    <>
      <SectionBlock title="Angaben zu den Anteilseignern">
        <table className="elster-table">
          <thead>
            <tr>
              <th>Name / Firma</th>
              <th>Vorname</th>
              <th>Höhe der Beteiligung in Prozent</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {s.items.length === 0 ? (
              <tr><td colSpan={4} className="empty">Keine Einträge vorhanden</td></tr>
            ) : s.items.map((it, i) => (
              <tr key={i}>
                <td>{it.natuerlich ? it.name : it.firmenname}</td>
                <td>{it.natuerlich ? it.vorname : ''}</td>
                <td>{it.prozent} %</td>
                <td>
                  <button className="btn small secondary" type="button" onClick={() => dispatch({ type: 'REMOVE_ITEM', section: 's10', idx: i })}>Löschen</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2} style={{ textAlign: 'right', fontWeight: 'bold' }}>Summe der Beteiligungen</td>
              <td style={{ fontWeight: 'bold' }}>{sum.toFixed(2)} %</td>
              <td />
            </tr>
          </tfoot>
        </table>
        <div className="table-actions">
          <button className="btn add" type="button" onClick={() => setShowModal(true)}>
            + Weitere Anteilseigner hinzufügen
          </button>
        </div>
      </SectionBlock>

      <SectionBlock title="Treuhandverhältnisse">
        <Row num="281" label="Treuhandverhältnisse">
          <KeineAngabeSelect value={s.treuhand} onChange={(v) => update({ treuhand: v })} options={JA_NEIN} />
        </Row>
      </SectionBlock>

      {showModal ? (
        <AddAnteilseignerModal
          onClose={() => setShowModal(false)}
          onAdd={(item) => dispatch({ type: 'ADD_ITEM', section: 's10', item })}
        />
      ) : null}

      <SectionFooter onPrev={onPrev} onNext={() => onNext(validate())} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
