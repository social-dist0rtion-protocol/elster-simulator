import { useSection } from '../FormContext';
import { SectionBlock, Row } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

const INLAND_LABELS = {
  c203: 'Es wird die Teilnahme an der EU-Regelung für im Inland ansässige Unternehmer beantragt (§ 18j UStG).',
  c204: 'Es wird die Teilnahme an der Nicht-EU-Regelung beantragt (§ 18i UStG).',
  c205: 'Es wird die Teilnahme an der Importregelung beantragt (§ 18k UStG).',
  c206: 'Die Voraussetzungen des § 3a Abs. 5 Satz 3 UStG (Umsatzschwelle 10.000 EUR) sind nicht erfüllt.',
  c207: 'Es wird auf die Anwendung der Umsatzschwelle nach § 3a Abs. 5 Satz 4 UStG verzichtet.',
  c208: 'Es liegt eine Vorregistrierung in einem anderen EU-Mitgliedstaat vor.',
};

const AUSLAND_LABELS = {
  c209: 'Es wird die Teilnahme an der EU-Regelung für in einem anderen EU-Mitgliedstaat ansässige Unternehmer beantragt.',
  c210: 'Es wird die Teilnahme an der Importregelung beantragt (Vertretung durch Fiskalvertreter).',
  c211: 'Es liegt eine Registrierung in einem anderen Mitgliedstaat vor (MOSS-Vorregistrierung).',
  c212: 'Die elektronische Schnittstelle wird ausschließlich für Fernverkäufe genutzt.',
  c213: 'Es liegt eine Bevollmächtigung eines Fiskalvertreters im Sinne des § 22a UStG vor.',
  c214: 'Es liegt eine Teilnahme am IOSS-Verfahren mit Schwellenwert 150 EUR vor.',
};

export default function Section19({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s19');

  const renderBlock = (group, labels, startNum) => (
    <SectionBlock title={group === 'inland' ? 'Im Inland ansässige Unternehmer' : 'In anderem EU-Mitgliedstaat ansässige Unternehmer'}>
      {Object.entries(labels).map(([key, label], i) => (
        <Row key={key} num={startNum + i} label="" alt={i % 2 === 1} checkbox>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={s[group][key]}
              onChange={(e) => update({ [group]: { ...s[group], [key]: e.target.checked } })}
            />
            <span>{label}</span>
          </label>
        </Row>
      ))}
    </SectionBlock>
  );

  return (
    <>
      <p className="subtle" style={{ marginBottom: 12 }}>
        Besonderes Besteuerungsverfahren "One-Stop-Shop" (OSS) für innergemeinschaftliche Fernverkäufe und sonstige Leistungen an Nichtunternehmer im Gemeinschaftsgebiet.
      </p>
      {renderBlock('inland', INLAND_LABELS, 203)}
      {renderBlock('ausland', AUSLAND_LABELS, 209)}

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
