import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-1 text-xl font-semibold text-stone-900">{children}</h2>;
}

export function FieldLabel({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <label className="mb-1 block text-sm font-medium text-stone-700">
      {children}
      {hint && <span className="ml-1 font-normal text-stone-400">({hint})</span>}
    </label>
  );
}

interface NumberFieldProps {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}

export function NumberField({ label, hint, value, onChange, min, max, step = 1, suffix }: NumberFieldProps) {
  return (
    <div>
      <FieldLabel hint={hint}>{label}</FieldLabel>
      <div className="relative">
        <input
          type="number"
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
          value={Number.isFinite(value) ? value : ''}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(e.target.value === '' ? NaN : Number(e.target.value))}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

interface SelectFieldProps<T extends string> {
  label: string;
  hint?: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}

export function SelectField<T extends string>({ label, hint, value, onChange, options }: SelectFieldProps<T>) {
  return (
    <div>
      <FieldLabel hint={hint}>{label}</FieldLabel>
      <select
        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ToggleField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition ${
        value ? 'border-rose-300 bg-rose-50' : 'border-stone-300 bg-white hover:bg-stone-50'
      }`}
    >
      <span>
        <span className="block text-sm font-medium text-stone-700">{label}</span>
        {hint && <span className="block text-xs text-stone-400">{hint}</span>}
      </span>
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
          value ? 'bg-rose-500' : 'bg-stone-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
            value ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  );
}

export function UnitToggle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-lg border border-stone-300 bg-stone-100 p-0.5 text-sm">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-md px-3 py-1 font-medium transition ${
            value === o.value ? 'bg-white text-rose-600 shadow-sm' : 'text-stone-500 hover:text-stone-700'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

type Tone = 'green' | 'yellow' | 'orange' | 'red' | 'stone';

const TONE_CLASSES: Record<Tone, string> = {
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  yellow: 'bg-amber-50 text-amber-700 border-amber-200',
  orange: 'bg-orange-50 text-orange-700 border-orange-200',
  red: 'bg-rose-50 text-rose-700 border-rose-200',
  stone: 'bg-stone-100 text-stone-600 border-stone-200',
};

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold ${TONE_CLASSES[tone]}`}>
      {children}
    </span>
  );
}

export function ResultStat({
  label,
  value,
  tone = 'stone',
  big = false,
}: {
  label: string;
  value: string;
  tone?: Tone;
  big?: boolean;
}) {
  return (
    <div className={`rounded-xl border p-4 ${TONE_CLASSES[tone]}`}>
      <div className="text-xs font-medium uppercase tracking-wide opacity-70">{label}</div>
      <div className={big ? 'mt-1 text-3xl font-bold' : 'mt-1 text-lg font-bold'}>{value}</div>
    </div>
  );
}

export function GuidelinePanel({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-800">
        <span aria-hidden>📋</span> {title}
      </div>
      <ul className="space-y-1.5 text-sm text-sky-900/80">
        {points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Grid({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={`grid grid-cols-1 gap-4 ${cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>{children}</div>;
}
