import { useSection } from '../FormContext';
import { SectionBlock, Row, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { KONTOINHABER } from '../constants';

export default function Section07({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s7');

  const validate = () => {
    const errs = [];
    if (s.ibanInland) {
      const cleaned = s.ibanInland.replace(/\s+/g, '');
      if (!/^DE\d{20}$/.test(cleaned)) {
        errs.push('IBAN (inländisch) muss mit "DE" beginnen und insgesamt 22 Zeichen lang sein.');
      }
    } else if (!s.ibanAusland) {
      errs.push('Bitte geben Sie eine IBAN an (inländisch oder ausländisch).');
    }
    if (s.kontoinhaber === 'abweichend' && !s.abweichenderName) {
      errs.push('Bei abweichendem Kontoinhaber ist der Name anzugeben.');
    }
    return errs;
  };

  return (
    <>
      <SectionBlock title="Bankverbindung für Steuererstattungen / SEPA-Lastschriftverfahren">
        <Row num="161" label="IBAN (inländisch)">
          <input type="text" className="xlong" placeholder="DE.. .. .. .. .. .." maxLength={34} value={s.ibanInland} onChange={(e) => update({ ibanInland: e.target.value.toUpperCase() })} />
        </Row>
        <Row num="163" label="IBAN (ausländisch)" alt>
          <input type="text" className="xlong" value={s.ibanAusland} onChange={(e) => update({ ibanAusland: e.target.value.toUpperCase() })} />
        </Row>
        <Row num="164" label="BIC (bei ausländischer IBAN)">
          <input type="text" className="medium" value={s.bic} onChange={(e) => update({ bic: e.target.value.toUpperCase() })} />
        </Row>
        <Row num="166" label="Kontoinhaber ist" alt>
          <KeineAngabeSelect value={s.kontoinhaber} onChange={(v) => update({ kontoinhaber: v })} options={KONTOINHABER} />
        </Row>
        <Row num="167" label="Name des abweichenden Kontoinhabers">
          <input type="text" className="xlong" value={s.abweichenderName} onChange={(e) => update({ abweichenderName: e.target.value })} />
        </Row>
      </SectionBlock>

      <SectionFooter onPrev={onPrev} onNext={() => onNext(validate())} isFirst={isFirst} isFinal={isFinal} />
    </>
  );
}
