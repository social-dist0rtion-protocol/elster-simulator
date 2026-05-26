import { useEffect, useState } from 'react';
import { SECTIONS } from '../sectionDefs';
import { useForm } from '../FormContext';

function formatCountdown(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function Header() {
  const [seconds, setSeconds] = useState(30 * 60);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <div className="app-header">
        <div className="brand">
          <span className="logo">ELSTER</span>
          <span className="subtitle">Ihr Online-Finanzamt</span>
        </div>
        <div className="header-right">
          <span className="logout-timer">
            Automatisches Logout in{' '}
            <span className="countdown">{formatCountdown(seconds)}</span>
          </span>
          <a
            className="help-link"
            href="#"
            onClick={(e) => { e.preventDefault(); }}
          >
            Hilfe / Chat
          </a>
          <a
            className="help-link"
            href="#"
            onClick={(e) => { e.preventDefault(); }}
          >
            Abmelden
          </a>
        </div>
      </div>
      <div className="sub-nav">
        <a href="#" onClick={(e) => e.preventDefault()}>Mein ELSTER</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Formulare &amp; Leistungen</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Benutzergruppen</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Einstellungen</a>
        <span style={{ marginLeft: 'auto', color: '#888' }}>
          Fragebogen zur steuerlichen Erfassung — Kapitalgesellschaft
        </span>
      </div>
    </>
  );
}

export function Sidebar({ currentIndex, onJump }) {
  const { state } = useForm();
  return (
    <aside className="sidebar">
      <h3>Abschnitte</h3>
      <ol>
        {SECTIONS.map((sec, idx) => (
          <li
            key={sec.id}
            className={idx === currentIndex ? 'active' : ''}
          >
            <button type="button" onClick={() => onJump(idx)}>
              {state.visited[idx] ? <span className="check">✓</span> : null}
              <span className="num">{sec.id}.</span>
              {sec.title.length > 50 ? sec.title.slice(0, 48) + '…' : sec.title}
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function FooterNav({ onPrev, onNext, nextLabel = 'Nächste Seite >', prevLabel = '< Vorherige Seite', hidePrev, hideNext }) {
  return (
    <div className="footer-nav">
      {!hidePrev ? (
        <button className="btn secondary" type="button" onClick={onPrev}>
          {prevLabel}
        </button>
      ) : <span />}
      {!hideNext ? (
        <button className="btn" type="button" onClick={onNext}>
          {nextLabel}
        </button>
      ) : <span />}
    </div>
  );
}
