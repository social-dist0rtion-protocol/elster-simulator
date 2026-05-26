import { useSection } from '../FormContext';
import { SectionBlock } from '../components/Row';
import SectionFooter from '../components/SectionFooter';

export default function Section15({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s15');

  const num = (key) => (
    <input
      type="number"
      step="0.01"
      value={s[key]}
      onChange={(e) => update({ [key]: e.target.value })}
    />
  );

  return (
    <>
      <SectionBlock title="Angaben zur Festsetzung von Vorauszahlungen">
        <table className="vorauszahlung-table">
          <thead>
            <tr>
              <th style={{ width: '40%' }}>Position</th>
              <th>für das Gründungsjahr (EUR)</th>
              <th>für das Folgejahr (EUR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Jahresüberschuss / Steuerbilanzgewinn</td>
              <td>{num('jahresueberschussG')}</td>
              <td>{num('jahresueberschussF')}</td>
            </tr>
            <tr>
              <td>Zu versteuerndes Einkommen</td>
              <td>{num('versteuerndesG')}</td>
              <td>{num('versteuerndesF')}</td>
            </tr>
            <tr>
              <td>Steueranrechnungsbeträge (insb. KapESt, SolZ)</td>
              <td>{num('anrechnungG')}</td>
              <td>{num('anrechnungF')}</td>
            </tr>
            <tr>
              <td>Gewerbeertrag</td>
              <td>{num('gewerbeertragG')}</td>
              <td>{num('gewerbeertragF')}</td>
            </tr>
          </tbody>
        </table>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext([])} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
