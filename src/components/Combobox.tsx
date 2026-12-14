import { useEffect, useId, useMemo, useRef, useState } from 'react';

export type Option = { value: string; label: string; hint?: string };

type Props = {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  id?: string;
  compact?: boolean;
  /** text shown in the input when an option is selected */
  display?: (o: Option) => string;
  hideLabel?: boolean;
};

/**
 * Accessible, searchable combobox (WAI-ARIA 1.2 pattern) with text filtering,
 * full keyboard support and click selection. No chevron: the open state is
 * shown with a typographic OPEN / CLOSE hint.
 */
export function Combobox({ label, options, value, onChange, placeholder, required, error, id, compact, display, hideLabel }: Props) {
  const autoId = useId();
  const inputId = id ?? `cb-${autoId}`;
  const listId = `${inputId}-list`;
  const selected = options.find((o) => o.value === value);
  const show = (o?: Option) => (o ? (display ? display(o) : o.label) : '');

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q) || (o.hint ?? '').toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  });

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  function openList() {
    setOpen(true);
    const idx = filtered.findIndex((o) => o.value === value);
    setActive(Math.max(0, idx));
  }
  function close() {
    setOpen(false);
    setQuery('');
  }
  function choose(o: Option) {
    onChange(o.value);
    close();
    inputRef.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.min(filtered.length - 1, a + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.max(0, a - 1));
        break;
      case 'Home':
        if (open) { e.preventDefault(); setActive(0); }
        break;
      case 'End':
        if (open) { e.preventDefault(); setActive(filtered.length - 1); }
        break;
      case 'Enter':
        if (open && filtered[active]) {
          e.preventDefault();
          choose(filtered[active]);
        }
        break;
      case 'Escape':
        if (open) { e.preventDefault(); close(); }
        break;
      case 'Tab':
        if (open && query && filtered[active]) choose(filtered[active]);
        else close();
        break;
    }
  }

  const activeId = open && filtered[active] ? `${listId}-${active}` : undefined;

  return (
    <div className={`field combo${compact ? ' combo--compact' : ''}${error ? ' has-error' : ''}`} ref={wrapRef}>
      <label htmlFor={inputId} className={`field__label${hideLabel ? ' sr-only' : ''}`}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="combo__control">
        <input
          ref={inputRef}
          id={inputId}
          className="input"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeId}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-err` : undefined}
          autoComplete="off"
          placeholder={selected ? show(selected) : placeholder}
          value={open ? query : show(selected)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            if (!open) setOpen(true);
          }}
          onFocus={() => !open && openList()}
          onClick={() => !open && openList()}
          onKeyDown={onKeyDown}
        />
        <button
          type="button"
          className="combo__toggle"
          tabIndex={-1}
          aria-label={open ? `Close ${label} list` : `Open ${label} list`}
          onClick={() => (open ? close() : (openList(), inputRef.current?.focus()))}
        >
          {open ? 'CLOSE' : 'SELECT'}
        </button>
      </div>
      {open && (
        <ul className="combo__list" id={listId} role="listbox" ref={listRef} aria-label={label}>
          {filtered.length === 0 && <li className="combo__empty">No matches for “{query}”</li>}
          {filtered.map((o, i) => (
            <li
              key={o.value}
              id={`${listId}-${i}`}
              data-index={i}
              role="option"
              aria-selected={o.value === value}
              className={`combo__opt${i === active ? ' is-active' : ''}${o.value === value ? ' is-selected' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(o)}
            >
              <span>{o.label}</span>
              {o.hint && <span className="combo__hint">{o.hint}</span>}
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p className="field__error" id={`${inputId}-err`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
