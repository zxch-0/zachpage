"use client";

/* Petits composants de formulaire réutilisés par le Studio. */

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      {label && <span className="field-label">{label}</span>}
      {children}
      {hint && (
        <span className="mt-1 block text-[11px]" style={{ color: "color-mix(in srgb, var(--muted) 80%, transparent)" }}>
          {hint}
        </span>
      )}
    </label>
  );
}

export function Text({
  label,
  value,
  onChange,
  placeholder,
  hint,
  type = "text",
  maxLength = 200,
}) {
  return (
    <Field label={label} hint={hint}>
      <input
        className="input"
        type={type}
        value={value ?? ""}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

export function Area({ label, value, onChange, placeholder, rows = 3, hint, maxLength = 900 }) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        className="input"
        rows={rows}
        value={value ?? ""}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

export function Color({ label, value, onChange }) {
  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          className="color-input"
          value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
          onChange={(e) => onChange(e.target.value)}
        />
        <input
          className="input !py-2 font-mono !text-[12px]"
          value={value}
          maxLength={7}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}

export function Slider({ label, value, onChange, min = 0, max = 1, step = 0.01, suffix = "" }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="field-label !mb-0">{label}</span>
        <span className="font-mono text-[11.5px]" style={{ color: "var(--muted)" }}>
          {Math.round(Number(value) * 100) / 100}
          {suffix}
        </span>
      </div>
      <input
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function Toggle({ label, checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-[13px]"
      style={{
        borderColor: checked ? "color-mix(in srgb, var(--accent) 45%, transparent)" : "color-mix(in srgb, var(--text) 12%, transparent)",
        background: checked ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
      }}
      role="switch"
      aria-checked={checked}
    >
      <span>{label}</span>
      <span
        className="relative h-[18px] w-[32px] rounded-full transition-colors"
        style={{ background: checked ? "var(--accent)" : "color-mix(in srgb, var(--text) 20%, transparent)" }}
      >
        <span
          className="absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white transition-all"
          style={{ left: checked ? "16px" : "2px" }}
        />
      </span>
    </button>
  );
}

export function Segmented({ label, value, options, onChange }) {
  return (
    <div>
      {label && <span className="field-label">{label}</span>}
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className="chip"
            data-active={value === o.id}
            onClick={() => onChange(o.id)}
            title={o.description || o.label}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function IconBtn({ children, label, onClick, disabled, danger }) {
  return (
    <button
      type="button"
      className={`icon-btn ${danger ? "danger" : ""}`}
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function Card({ title, subtitle, right, children, className = "" }) {
  return (
    <section className={`admin-card p-5 ${className}`}>
      {(title || right) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="display text-[15px] font-semibold">{title}</h3>}
            {subtitle && (
              <p className="mt-1 text-[11.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
                {subtitle}
              </p>
            )}
          </div>
          {right}
        </header>
      )}
      {children}
    </section>
  );
}

export const Icons = {
  plus: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  trash: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
    </svg>
  ),
  up: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  ),
  down: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  ),
  image: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="M21 16l-5-5-6 7" />
    </svg>
  ),
  external: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  ),
  eye: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  logout: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path d="M15 17l5-5-5-5M20 12H9M12 4H5v16h7" />
    </svg>
  ),
};
