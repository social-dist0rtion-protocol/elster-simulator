export default function SectionFooter({ onPrev, onNext, isFirst, isFinal }) {
  return (
    <div className="footer-nav">
      {!isFirst ? (
        <button className="btn secondary" type="button" onClick={onPrev}>
          &lt; Vorherige Seite
        </button>
      ) : <span />}
      <button className="btn" type="button" onClick={onNext}>
        {isFinal ? 'Absenden >' : 'Nächste Seite >'}
      </button>
    </div>
  );
}
