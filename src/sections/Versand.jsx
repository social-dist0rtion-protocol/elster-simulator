import { useForm } from '../FormContext';

export default function Versand() {
  const { state } = useForm();

  return (
    <>
      <h1 className="page-title">Versandbestätigung</h1>
      <p className="page-subtitle">
        Ihre Daten wurden erfolgreich an die Finanzverwaltung übermittelt.
      </p>

      <div className="versand">
        <h2>
          <span className="check-icon">✓</span>
          Übermittlung erfolgreich
        </h2>
        <dl>
          <dt>Transferticket</dt>
          <dd><span className="ticket">{state.transferticket}</span></dd>
          <dt>Auftrag</dt>
          <dd>Fragebogen zur steuerlichen Erfassung — Kapitalgesellschaft</dd>
          <dt>Ordnungskriterium</dt>
          <dd>Ohne Steuernummer (Finanzamt für Körperschaften II)</dd>
          <dt>Abgesendet</dt>
          <dd>{state.versandTimestamp}</dd>
        </dl>
        <p className="subtle" style={{ marginTop: 16 }}>
          Sie erhalten in Kürze eine Eingangsbestätigung in Ihrem ELSTER-Posteingang. Bitte bewahren Sie das Transferticket für Rückfragen sorgfältig auf.
        </p>
      </div>
    </>
  );
}
