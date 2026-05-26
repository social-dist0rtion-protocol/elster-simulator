import { createContext, useContext, useReducer, useEffect } from 'react';

const STORAGE_KEY = 'elster-simulator-state-v1';

const initialState = {
  // Section 1
  s1: {
    anrede: '',
    titel: '',
    postfach: '',
    plzPostfach: '',
    ortPostfach: '',
    telLandeskennzahl: '',
    telVorwahl: '',
    telRufnummer: '',
    internet: '',
    taetigkeiten: '',
    vermoegensverwaltend: false,
  },
  // Section 2
  s2: {
    inlandStrasse: '',
    inlandHausnr: '',
    inlandZusatz: '',
    inlandAdressergaenzung: '',
    inlandPlz: '',
    inlandOrt: '',
    auslandStrasse: '',
    auslandHausnr: '',
    auslandZusatz: '',
    auslandAdressergaenzung: '',
    auslandPlz: '',
    auslandOrt: '',
    auslandStaat: '',
  },
  // Section 3 — Betriebsstätten list
  s3: { items: [] },
  // Section 4 — Vertreter list
  s4: { items: [] },
  // Section 5
  s5: {
    anrede: '', name: '', vorname: '', namensvorsatz: '', namenszusatz: '',
    inlandStrasse: '', inlandHausnr: '', inlandPlz: '', inlandOrt: '',
    auslandStrasse: '', auslandPlz: '', auslandOrt: '', auslandStaat: '',
    postfach: '', plzPostfach: '', ortPostfach: '',
  },
  // Section 6
  s6: {
    beratungEmpfangs: false,
    anrede: '', name: '', vorname: '',
    inlandStrasse: '', inlandHausnr: '', inlandPlz: '', inlandOrt: '',
  },
  // Section 7
  s7: {
    ibanInland: '',
    ibanAusland: '',
    bic: '',
    kontoinhaber: '',
    abweichenderName: '',
  },
  // Section 8
  s8: {
    errichtungsdatum: '',
    antragGestellt: false,
    antragsdatum: '',
    eintragungErfolgt: '',
    tagEintragung: '',
    ortAmtsgericht: '',
    register: '',
    registernummer: '',
    notarAnrede: '',
    notarName: '',
    notarVorname: '',
    notarStrasse: '',
    notarHausnr: '',
    notarPlz: '',
    notarOrt: '',
    rechtsform: '',
  },
  // Section 9
  s9: {
    beginnTaetigkeit: '',
    abweichendesWirtschaftsjahr: '',
    wirtschaftsjahrBeginn: '',
    stammkapital: '',
    eingezahlt: '',
  },
  // Section 10
  s10: {
    items: [],
    treuhand: '',
  },
  // Section 11
  s11: {
    entstandenDurch: '',
    bargruendungWg: '',
    sachgruendungsbericht: '',
    ausBetriebsvermoegen: false,
    ausPrivatvermoegen: false,
    einbringungBezeichnung: '',
    einbringungStichtag: '',
    einbringungLand: '',
    einbringungSteuernummer: '',
    einbringungFinanzamt: '',
    einbringungUstId: '',
    einbringungWId: '',
    anteilstauschBezeichnung: '',
    anteilstauschStichtag: '',
    anteilstauschLand: '',
    anteilstauschSteuernummer: '',
    anteilstauschFinanzamt: '',
    anteilstauschUstId: '',
    anteilstauschWId: '',
    anteilstauschAuslBezeichnung: '',
    anteilstauschAuslStichtag: '',
    anteilstauschAuslStaat: '',
    anteilstauschAuslUstId: '',
    umwandlungBezeichnung: '',
    umwandlungStichtag: '',
    umwandlungLand: '',
    umwandlungSteuernummer: '',
    umwandlungFinanzamt: '',
    bewertung: '',
  },
  // Section 12
  s12: {
    betriebsaufspaltung: false,
    besitzBezeichnung: '',
    besitzLand: '',
    besitzSteuernummer: '',
    besitzFinanzamt: '',
    besitzUstId: '',
    besitzWId: '',
    besitzStrasse: '',
    besitzPlz: '',
    besitzOrt: '',
    grundlagen: '',
    mietvertragDatum: '',
    nutzungBeginn: '',
  },
  // Section 13
  s13: {
    komplementaerin1: false,
    komplementaerin2: false,
    kgBezeichnung: '',
    kgLand: '',
    kgSteuernummer: '',
    kgFinanzamt: '',
    kgWId: '',
    atypischStille: false,
    asLand: '',
    asSteuernummer: '',
    asFinanzamt: '',
    asWId: '',
  },
  // Section 14
  s14: {
    organtraegerCheck1: false,
    organtraegerCheck2: false,
    organtraegerCheck3: false,
    organgesellschaften: [],
    konzernzugehoerigkeit: false,
    konzernName: '',
    konzernLand: '',
    konzernSteuernummer: '',
    konzernFinanzamt: '',
    konzernWId: '',
    registerOrt: '',
    registerArt: '',
    registerNummer: '',
    befreiungKst: '',
    befreiungNummer: '',
    par5a9: '',
    par5a9Zweck: '',
  },
  // Section 15
  s15: {
    jahresueberschussG: '',
    jahresueberschussF: '',
    versteuerndesG: '',
    versteuerndesF: '',
    anrechnungG: '',
    anrechnungF: '',
    gewerbeertragG: '',
    gewerbeertragF: '',
  },
  // Section 16
  s16: {
    anInsgesamt: '',
    anGesellschafterEhe: '',
    anMinijobber: '',
    beginnLohnzahlungen: '',
    voraussichtlicheLst: '',
    lstBetriebsstaetteBezeichnung: '',
    lstBetriebsstaetteStrasse: '',
    lstBetriebsstaetteZusatz: '',
    lstBetriebsstaettePlz: '',
    lstBetriebsstaetteOrt: '',
  },
  // Section 17
  s17: {
    geschaeftsveraeusserung: '',
    umsatzG: '',
    umsatzF: '',
    kleinunternehmer1: false,
    kleinunternehmer2: false,
    voraussichtlicheUst: '',
    voraussichtlicheUstBetrag: '',
    voranmeldungMonatlich: false,
    steuerbefreiung: '',
    steuerbefreiungNummer: '',
    steuerbefreiungArt: '',
    ermaessigt: '',
    ermaessigtNummer: '',
    ermaessigtArt: '',
    null12abs3: '',
    null12abs3_n1: false,
    null12abs3_n2: false,
    null12abs3_n3: false,
    null12abs3_n4: false,
    null12abs3Art: '',
    landforstw: '',
    landforstw1: false,
    landforstw2: false,
    sollist: '',
    sollist1: false,
    sollist2: false,
  },
  // Section 18
  s18: {
    check197: false,
    zusatz198: '',
    ustIdBereitsVergeben: '',
    ustIdVergabedatum: '',
    bauleistungen1: false,
    gebaeudereinigung1: false,
    sonstige1: false,
  },
  // Section 19
  s19: {
    inland: {
      c203: false, c204: false, c205: false, c206: false, c207: false, c208: false,
    },
    ausland: {
      c209: false, c210: false, c211: false, c212: false, c213: false, c214: false,
    },
  },
  // Section 20
  s20: {
    vertrieb215: false,
    vertrieb217: false,
    webadresse: '',
    marktplaetze: [],
  },
  // Section 21
  s21: {
    check223: false,
  },
  // Section 22
  s22: {
    vollmacht: false,
    empfangsvollmacht: false,
    sepa: false,
    gesellschaftsvertrag: false,
    vertraegeGesellschafter: false,
    treuhand: false,
    sachgruendungsbericht: false,
    umwandlungsbeschluss: false,
    atypischStilleVertrag: false,
    listeOrgangesellschaften: false,
    gewinnabfuehrung: false,
    weitereUnterlagen: '',
  },
  // Section 23 — Anhänge (in-browser only, filenames)
  s23: {
    attachments: [],
  },
  // Progress / runtime
  visited: {},
  transferticket: '',
  versandTimestamp: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'UPDATE_SECTION':
      return { ...state, [action.section]: { ...state[action.section], ...action.patch } };
    case 'SET_SECTION':
      return { ...state, [action.section]: action.value };
    case 'MARK_VISITED':
      return { ...state, visited: { ...state.visited, [action.index]: true } };
    case 'ADD_ITEM': {
      const sec = state[action.section];
      return { ...state, [action.section]: { ...sec, items: [...sec.items, action.item] } };
    }
    case 'REMOVE_ITEM': {
      const sec = state[action.section];
      return {
        ...state,
        [action.section]: { ...sec, items: sec.items.filter((_, i) => i !== action.idx) },
      };
    }
    case 'ADD_NESTED': {
      const sec = state[action.section];
      const arr = sec[action.field] || [];
      return {
        ...state,
        [action.section]: { ...sec, [action.field]: [...arr, action.item] },
      };
    }
    case 'REMOVE_NESTED': {
      const sec = state[action.section];
      const arr = sec[action.field] || [];
      return {
        ...state,
        [action.section]: { ...sec, [action.field]: arr.filter((_, i) => i !== action.idx) },
      };
    }
    case 'SET_TRANSFERTICKET':
      return { ...state, transferticket: action.value, versandTimestamp: action.timestamp };
    case 'RESET':
      return initialState;
    case 'HYDRATE':
      return { ...initialState, ...action.value };
    default:
      return state;
  }
}

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...init, ...parsed };
      }
    } catch (e) {
      // ignore
    }
    return init;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore
    }
  }, [state]);

  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
}

export function useForm() {
  return useContext(FormContext);
}

export function useSection(key) {
  const { state, dispatch } = useForm();
  const data = state[key];
  const update = (patch) => dispatch({ type: 'UPDATE_SECTION', section: key, patch });
  return [data, update];
}
