import { SectionBlock } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

export default function Pruefungsmodus({ onNext, onPrev, isFirst, isFinal }) {
  return (
    <>
      <SectionBlock title="Prüfungsergebnis">
        <div style={{ padding: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 32, color: '#5a8a1a', marginBottom: 12 }}>✓</div>
          <p style={{ fontSize: 14, fontWeight: 'bold', margin: '0 0 8px 0' }}>
            Es sind keine Fehler vorhanden.
          </p>
          <p className="subtle">
            Im nächsten Schritt erhalten Sie eine Übersicht Ihrer Eingaben. Bitte prüfen Sie diese sorgfältig vor der Übermittlung an die Finanzverwaltung.
          </p>
        </div>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
