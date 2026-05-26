import { useSection, useForm } from '../FormContext';
import { SectionBlock } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

export default function Anhaenge({ onNext, onPrev, isFirst, isFinal }) {
  const [s] = useSection('s23');
  const { dispatch } = useForm();

  const handleFiles = (fileList) => {
    const files = Array.from(fileList).filter((f) => /\.(pdf|xml)$/i.test(f.name));
    const newAttachments = [
      ...s.attachments,
      ...files.map((f) => ({ name: f.name, size: f.size })),
    ];
    dispatch({ type: 'UPDATE_SECTION', section: 's23', patch: { attachments: newAttachments } });
  };

  const remove = (i) => {
    dispatch({
      type: 'UPDATE_SECTION',
      section: 's23',
      patch: { attachments: s.attachments.filter((_, idx) => idx !== i) },
    });
  };

  return (
    <>
      <div className="legalese">
        Ihre Anhänge werden auf den Servern der Finanzverwaltung automatisiert auf schadhafte Inhalte (zum Beispiel Viren, Trojaner, et cetera) geprüft. Zudem werden zum Schutz der Systeme in der Finanzverwaltung aktive Inhalte (etwa JavaScript, eingebettete Formularfelder, externe Verweise, Skripte in PDF-Dokumenten) automatisiert entfernt oder unter Umständen die Annahme der Datei vollständig verweigert. Bitte beachten Sie, dass die maximale Größe einer einzelnen Datei 20 MB nicht überschreiten darf und die Gesamtgröße aller Anhänge in einem Übermittlungsvorgang auf 100 MB begrenzt ist. Zulässige Dateiformate sind ausschließlich PDF/A-1, PDF/A-2 (jeweils ohne aktive Inhalte) sowie XML-Dateien gemäß der jeweils gültigen Schemadefinition der Steuerverwaltung. Anhänge mit verschlüsselten Inhalten, Passwortschutz, digitalen Signaturen außerhalb der zulässigen Verfahren, OCR-Layern aus nicht zugelassenen Programmen oder eingebetteten Schriftarten in einem unzulässigen Format können nicht angenommen werden. Mit dem Hochladen versichern Sie, dass die übermittelten Anhänge vollständig, inhaltlich richtig und frei von schadhaftem Code sind. Eine Quittung über den Empfang der Anhänge erhalten Sie nach erfolgreicher Übermittlung im Bereich "Mein ELSTER &gt; Posteingang &gt; Eingangsbestätigungen". Bei Rückfragen wenden Sie sich bitte an die zuständige Stelle der Finanzverwaltung Ihres Landes.
      </div>

      <SectionBlock title="Anhänge hochladen">
        <div className="upload-area">
          <p>Ziehen Sie Ihre Anhänge hierher oder wählen Sie eine Datei aus.</p>
          <input
            type="file"
            multiple
            accept=".pdf,.xml,application/pdf,application/xml,text/xml"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <p className="subtle">Nur PDF/A oder XML, max. 20 MB pro Datei.</p>
        </div>

        {s.attachments.length > 0 ? (
          <ul className="attachments-list">
            {s.attachments.map((a, i) => (
              <li key={i}>
                <strong>{a.name}</strong>
                <span className="subtle"> ({Math.round(a.size / 1024)} kB)</span>
                <button
                  className="btn small secondary"
                  type="button"
                  style={{ float: 'right' }}
                  onClick={() => remove(i)}
                >
                  Entfernen
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="subtle" style={{ padding: 12 }}>Es sind keine Anhänge hinzugefügt.</p>
        )}
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
