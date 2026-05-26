import { useSection } from '../FormContext';
import { SectionBlock, Row, HelpBubble, KeineAngabeSelect } from '../components/Row';
import SectionFooter from '../components/SectionFooter';
import { ANREDEN, TITEL } from '../constants';

export default function Section01({ onNext, onPrev, isFirst, isFinal }) {
  const [s, update] = useSection('s1');
  const charsLeft = 200 - (s.taetigkeiten || '').length;

  const validate = () => {
    const errs = [];
    // Force the user to type something pointless: Art der Tätigkeit is required.
    if (!s.taetigkeiten || s.taetigkeiten.trim().length === 0) {
      errs.push('Bitte füllen Sie das Pflichtfeld "Art der ausgeübten Tätigkeit" aus.');
    }
    return errs;
  };

  return (
    <>
      <SectionBlock title="Allgemeine Angaben zur Gesellschaft">
        <Row num="11" label={<>Anrede / Titel <HelpBubble /></>}>
          <KeineAngabeSelect value={s.anrede} onChange={(v) => update({ anrede: v })} options={ANREDEN} />
          <KeineAngabeSelect value={s.titel} onChange={(v) => update({ titel: v })} options={TITEL.filter(Boolean)} />
        </Row>
        <Row num="13" label="Postfach" alt>
          <input type="text" className="long" value={s.postfach} onChange={(e) => update({ postfach: e.target.value })} />
        </Row>
        <Row num="14" label="Postleitzahl / Ort des Postfachs">
          <input type="text" className="short" placeholder="PLZ" value={s.plzPostfach} onChange={(e) => update({ plzPostfach: e.target.value })} />
          <input type="text" className="long" placeholder="Ort" value={s.ortPostfach} onChange={(e) => update({ ortPostfach: e.target.value })} />
        </Row>
        <Row num="20" label={<>Telefon <HelpBubble /></>} alt>
          <input type="text" className="short" placeholder="Internat. Vorwahl" value={s.telLandeskennzahl} onChange={(e) => update({ telLandeskennzahl: e.target.value })} />
          <input type="text" className="short" placeholder="Vorwahl" value={s.telVorwahl} onChange={(e) => update({ telVorwahl: e.target.value })} />
          <input type="text" className="medium" placeholder="Rufnummer" value={s.telRufnummer} onChange={(e) => update({ telRufnummer: e.target.value })} />
        </Row>
        <Row num="23" label="Internet-Adresse">
          <input type="url" className="xlong" placeholder="https://" value={s.internet} onChange={(e) => update({ internet: e.target.value })} />
        </Row>
        <Row num="25" label="Art der ausgeübten Tätigkeit (Pflichtfeld)" alt full>
          <div style={{ width: '100%', maxWidth: 520 }}>
            <textarea
              maxLength={200}
              value={s.taetigkeiten}
              onChange={(e) => update({ taetigkeiten: e.target.value })}
              placeholder="Bitte beschreiben Sie kurz die Art der Tätigkeit..."
            />
            <div className="char-counter">{charsLeft} Zeichen verbleiben</div>
          </div>
        </Row>
        <Row num="28" label="Vermögensverwaltende Tätigkeit" checkbox>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={s.vermoegensverwaltend}
              onChange={(e) => update({ vermoegensverwaltend: e.target.checked })}
            />
            <span>
              Die Gesellschaft ist ausschließlich vermögensverwaltend tätig. <em>Hinweis: Angaben im Bereich Umsatzsteuer-Anmeldung und Abführung sind nicht zu machen.</em>
            </span>
          </label>
        </Row>
      </SectionBlock>

      <SectionFooter
        onPrev={onPrev}
        onNext={() => onNext(validate())}
        isFirst={isFirst}
        isFinal={isFinal}
      />
    </>
  );
}
