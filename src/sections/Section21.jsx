import { useSection } from '../FormContext';
import { SectionBlock, Row } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

export default function Section21({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s21');

  return (
    <>
      <SectionBlock title="Freistellungsbescheinigung gemäß § 48b EStG (Bauabzugssteuer)">
        <Row num="223" label="Antrag" checkbox>
          <label className="checkbox-label">
            <input type="checkbox" checked={s.check223} onChange={(e) => update({ check223: e.target.checked })} />
            <span>Es wird die Erteilung einer Bescheinigung zur Freistellung von Steuerabzug bei Bauleistungen gemäß § 48b EStG beantragt.</span>
          </label>
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
