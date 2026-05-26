import { useSection } from '../FormContext';
import { SectionBlock, Row, CheckboxRow } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

const ITEMS = [
  { key: 'vollmacht', label: 'Vollmacht über die steuerliche Beratung' },
  { key: 'empfangsvollmacht', label: 'Empfangsvollmacht' },
  { key: 'sepa', label: 'Teilnahmeerklärung SEPA-Lastschriftverfahren' },
  { key: 'gesellschaftsvertrag', label: 'Gesellschaftsvertrag / Satzung' },
  { key: 'vertraegeGesellschafter', label: 'Verträge zwischen Gesellschaft und Gesellschafter (z. B. Anstellungsverträge der Geschäftsführer)' },
  { key: 'treuhand', label: 'Vertrag über Treuhandverhältnisse' },
  { key: 'sachgruendungsbericht', label: 'Sachgründungsbericht' },
  { key: 'umwandlungsbeschluss', label: 'Umwandlungsbeschluss' },
  { key: 'atypischStilleVertrag', label: 'Vertrag über atypisch stille Beteiligung' },
  { key: 'listeOrgangesellschaften', label: 'Liste der Organgesellschaften' },
  { key: 'gewinnabfuehrung', label: 'Gewinnabführungsvertrag' },
];

export default function Section22({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s22');

  return (
    <>
      <SectionBlock title="Beigefügte Unterlagen">
        {ITEMS.map((it, i) => (
          <CheckboxRow
            key={it.key}
            num={601 + i}
            label={it.label}
            checked={s[it.key]}
            onChange={(v) => update({ [it.key]: v })}
            alt={i % 2 === 1}
          />
        ))}
        <Row num="620" label="Weitere Unterlagen" full alt>
          <textarea value={s.weitereUnterlagen} onChange={(e) => update({ weitereUnterlagen: e.target.value })} placeholder="Bezeichnung weiterer Unterlagen..." />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
