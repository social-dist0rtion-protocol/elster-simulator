import { useState, useEffect } from 'react';
import { FormProvider, useForm } from './FormContext';
import { Header, Sidebar } from './components/Layout';
import { SECTIONS } from './sectionDefs';
import { generateTransferticket, formatGermanTimestamp } from './constants';

import Section01 from './sections/Section01';
import Section02 from './sections/Section02';
import Section03 from './sections/Section03';
import Section04 from './sections/Section04';
import Section05 from './sections/Section05';
import Section06 from './sections/Section06';
import Section07 from './sections/Section07';
import Section08 from './sections/Section08';
import Section09 from './sections/Section09';
import Section10 from './sections/Section10';
import Section11 from './sections/Section11';
import Section12 from './sections/Section12';
import Section13 from './sections/Section13';
import Section14 from './sections/Section14';
import Section15 from './sections/Section15';
import Section16 from './sections/Section16';
import Section17 from './sections/Section17';
import Section18 from './sections/Section18';
import Section19 from './sections/Section19';
import Section20 from './sections/Section20';
import Section21 from './sections/Section21';
import Section22 from './sections/Section22';
import Anhaenge from './sections/Anhaenge';
import Pruefungsmodus from './sections/Pruefungsmodus';
import Review from './sections/Review';
import Versand from './sections/Versand';

const SECTION_COMPONENTS = [
  Section01, Section02, Section03, Section04, Section05,
  Section06, Section07, Section08, Section09, Section10,
  Section11, Section12, Section13, Section14, Section15,
  Section16, Section17, Section18, Section19, Section20,
  Section21, Section22, Anhaenge, Pruefungsmodus, Review,
];

function Landing({ onStart }) {
  return (
    <div className="landing">
      <h1>Mein ELSTER</h1>
      <p className="lead">
        Willkommen im Online-Finanzamt. Hier können Sie Ihre Steuererklärungen, Anträge und sonstige Mitteilungen elektronisch an die Finanzverwaltung übermitteln.
      </p>
      <div className="start-card">
        <h2>Fragebogen zur steuerlichen Erfassung — Gründung einer Kapitalgesellschaft / Genossenschaft</h2>
        <p>
          Mit diesem Fragebogen werden die für die Besteuerung erforderlichen Angaben einer neu gegründeten Kapitalgesellschaft oder Genossenschaft erhoben. Bitte beachten Sie, dass die Übermittlung nach amtlich vorgeschriebenem Datensatz innerhalb eines Monats nach Aufnahme der Tätigkeit zu erfolgen hat.
        </p>
        <p>
          <span className="subtle">
            Voraussichtliche Bearbeitungszeit: 30-45 Minuten. Eine Zwischenspeicherung ist möglich.
          </span>
        </p>
        <button className="btn" type="button" onClick={onStart}>
          Formular starten
        </button>
      </div>
    </div>
  );
}

function Spinner({ label }) {
  return (
    <div className="spinner-overlay">
      <div className="spinner" />
      <div>{label}</div>
    </div>
  );
}

function FormShell() {
  const { dispatch } = useForm();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [globalErrors, setGlobalErrors] = useState([]);
  const [spinner, setSpinner] = useState(null);
  const [versandDone, setVersandDone] = useState(false);

  useEffect(() => {
    dispatch({ type: 'MARK_VISITED', index: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (idx) => {
    setGlobalErrors([]);
    setCurrentIndex(idx);
    dispatch({ type: 'MARK_VISITED', index: idx });
    window.scrollTo(0, 0);
  };

  // Sections call this to attempt advancing. Returns nothing — App handles the rest.
  const requestNext = (validationErrors) => {
    if (validationErrors && validationErrors.length > 0) {
      setGlobalErrors(validationErrors);
      window.scrollTo(0, 0);
      return;
    }
    setGlobalErrors([]);

    const isFinal = currentIndex === SECTIONS.length - 1;

    // ~10% random "Verbindungsfehler" on non-final pages
    if (!isFinal && Math.random() < 0.1) {
      setGlobalErrors(['Verbindungsfehler. Bitte erneut versuchen.']);
      window.scrollTo(0, 0);
      return;
    }

    if (isFinal) {
      setSpinner('Übermittlung läuft. Bitte schließen Sie das Browserfenster nicht...');
      setTimeout(() => {
        const ticket = generateTransferticket();
        const ts = formatGermanTimestamp(new Date());
        dispatch({ type: 'SET_TRANSFERTICKET', value: ticket, timestamp: ts });
        setSpinner(null);
        setVersandDone(true);
      }, 5000);
      return;
    }

    setSpinner('Daten werden geprüft...');
    setTimeout(() => {
      setSpinner(null);
      goTo(currentIndex + 1);
    }, 1500);
  };

  const requestPrev = () => {
    setGlobalErrors([]);
    if (currentIndex > 0) goTo(currentIndex - 1);
  };

  if (versandDone) {
    return (
      <>
        <Header />
        <div className="form-layout">
          <Sidebar currentIndex={SECTIONS.length} onJump={() => {}} />
          <main className="main-pane">
            <Versand />
          </main>
        </div>
      </>
    );
  }

  const SectionComponent = SECTION_COMPONENTS[currentIndex];
  const sectionDef = SECTIONS[currentIndex];
  const isFinal = currentIndex === SECTIONS.length - 1;

  return (
    <>
      {spinner ? <Spinner label={spinner} /> : null}
      <Header />
      <div className="form-layout">
        <Sidebar currentIndex={currentIndex} onJump={(idx) => goTo(idx)} />
        <main className="main-pane">
          <h1 className="page-title">{sectionDef.title}</h1>
          <div className="page-subtitle">
            Abschnitt {sectionDef.id} von {SECTIONS.length}
          </div>

          {globalErrors.length > 0 ? (
            <div className="error-banner">
              <strong>Es sind Fehler aufgetreten. Bitte überprüfen Sie Ihre Eingaben.</strong>
              <ul>
                {globalErrors.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          ) : null}

          <SectionComponent
            onNext={requestNext}
            onPrev={requestPrev}
            isFirst={currentIndex === 0}
            isFinal={isFinal}
          />
        </main>
      </div>
    </>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  return (
    <FormProvider>
      {!started ? (
        <>
          <Header />
          <Landing onStart={() => setStarted(true)} />
        </>
      ) : (
        <FormShell />
      )}
    </FormProvider>
  );
}
