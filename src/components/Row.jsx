export function SectionBlock({ title, children }) {
  return (
    <div className="section-block">
      <div className="section-block-title">{title}</div>
      <div className="section-block-body">{children}</div>
    </div>
  );
}

export function Row({ num, label, children, alt, error, full, checkbox }) {
  let cls = 'row';
  if (alt) cls += ' alt';
  if (full) cls += ' full';
  if (checkbox) cls += ' checkbox-row';
  return (
    <div className={cls}>
      <div className="row-num">{num || ''}</div>
      <div className="row-label">
        {label}
        {error ? <div className="field-error">{error}</div> : null}
      </div>
      <div className="row-input">{children}</div>
    </div>
  );
}

export function HelpBubble() {
  return (
    <span className="help-bubble" title="Bitte beachten Sie die Hinweise zum Formular">?</span>
  );
}

export function CheckboxRow({ num, label, checked, onChange, alt }) {
  return (
    <Row num={num} label={label} alt={alt} checkbox>
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
    </Row>
  );
}

export function KeineAngabeSelect({ value, onChange, options, error }) {
  return (
    <select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className={error ? 'has-error' : ''}
    >
      <option value="">- Keine Angabe -</option>
      {options.map((opt) => {
        const v = typeof opt === 'string' ? opt : opt.value;
        const l = typeof opt === 'string' ? opt : opt.label;
        return <option key={v} value={v}>{l}</option>;
      })}
    </select>
  );
}

export function AdresseBlock({ prefix, data, update, title = 'Adresse im Inland' }) {
  // Used inline within a section block; expects keys like
  // `${prefix}Strasse`, `${prefix}Hausnr`, `${prefix}Zusatz`, `${prefix}Adressergaenzung`,
  // `${prefix}Plz`, `${prefix}Ort` on `data`.
  const k = (suffix) => `${prefix}${suffix}`;
  const v = (suffix) => data[k(suffix)] || '';
  return (
    <div className="addr-block">
      <h4>{title}</h4>
      <div className="inline-fields">
        <input
          type="text"
          placeholder="Straße"
          className="long"
          value={v('Strasse')}
          onChange={(e) => update({ [k('Strasse')]: e.target.value })}
        />
        <input
          type="text"
          placeholder="Haus-Nr."
          className="short"
          value={v('Hausnr')}
          onChange={(e) => update({ [k('Hausnr')]: e.target.value })}
        />
        <input
          type="text"
          placeholder="Zusatz"
          className="short"
          value={v('Zusatz')}
          onChange={(e) => update({ [k('Zusatz')]: e.target.value })}
        />
      </div>
      <div className="inline-fields" style={{ marginTop: 6 }}>
        <input
          type="text"
          placeholder="Adressergänzung"
          className="long"
          value={v('Adressergaenzung')}
          onChange={(e) => update({ [k('Adressergaenzung')]: e.target.value })}
        />
      </div>
      <div className="inline-fields" style={{ marginTop: 6 }}>
        <input
          type="text"
          placeholder="PLZ"
          className="short"
          value={v('Plz')}
          onChange={(e) => update({ [k('Plz')]: e.target.value })}
        />
        <input
          type="text"
          placeholder="Ort"
          className="long"
          value={v('Ort')}
          onChange={(e) => update({ [k('Ort')]: e.target.value })}
        />
      </div>
    </div>
  );
}
