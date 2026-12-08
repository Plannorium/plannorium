/**
 * The hero's cards: small, true-to-life Curenium surfaces drawn as plain HTML.
 * Wording and colours follow the Curenium app (DESIGN.md, the pharmacy, care hub,
 * dialysis and surgery screens). Every patient is one of Curenium's made-up demo
 * patients. The words live in lib/translations.ts, in English and Arabic.
 */
import type { CSSProperties } from 'react';
import {
  Activity, CalendarCheck, CalendarDays, Check, ClipboardList, Clock, FileText, FlaskConical, Gauge, Hourglass,
  ListChecks, MessagesSquare, NotebookPen, Package, Pill, Receipt, ShieldCheck, Smile, TestTube, TriangleAlert, UserCheck,
  type LucideIcon,
} from 'lucide-react';

type Tone = 'green' | 'amber' | 'rust';
type Extra = 'days' | 'teeth' | 'barcode';
type Card = {
  id: string;
  /** 0 Hospitals, 1 Pharmacies, 2 Clinics, 3 Labs, 4 Dialysis */
  industry: number;
  icon: LucideIcon;
  pill?: Tone;
  bar?: [number, Tone];
  extra?: Extra;
  /** For a checklist: how many steps are done. */
  done?: number;
  /** The last row is a total. */
  total?: boolean;
};

export const CARDS = [
  { id: 'med', industry: 0, icon: Pill, pill: 'amber' },
  { id: 'handover', industry: 0, icon: ClipboardList },
  { id: 'chat', industry: 0, icon: MessagesSquare },
  { id: 'shift', industry: 0, icon: Clock, pill: 'green', bar: [0.64, 'green'] },
  { id: 'who', industry: 0, icon: ShieldCheck, done: 2 },
  { id: 'receipt', industry: 1, icon: Receipt, total: true },
  { id: 'stock', industry: 1, icon: Package, pill: 'amber', bar: [0.27, 'amber'] },
  { id: 'rx', industry: 1, icon: FileText, pill: 'green' },
  { id: 'expiry', industry: 1, icon: Hourglass, pill: 'amber' },
  { id: 'appt', industry: 2, icon: UserCheck, pill: 'green' },
  { id: 'week', industry: 2, icon: CalendarDays, extra: 'days' },
  { id: 'dental', industry: 2, icon: Smile, extra: 'teeth' },
  { id: 'note', industry: 2, icon: NotebookPen },
  { id: 'result', industry: 3, icon: FlaskConical, pill: 'green' },
  { id: 'sample', industry: 3, icon: TestTube, extra: 'barcode' },
  { id: 'critical', industry: 3, icon: TriangleAlert, pill: 'rust' },
  { id: 'queue', industry: 3, icon: ListChecks },
  { id: 'station', industry: 4, icon: Activity, pill: 'green' },
  { id: 'quality', industry: 4, icon: Gauge },
  { id: 'session', industry: 4, icon: CalendarCheck, total: true },
  { id: 'limits', industry: 4, icon: TriangleAlert, pill: 'amber' },
] as const satisfies readonly Card[];

export type CardId = (typeof CARDS)[number]['id'];
export const INDUSTRY_COUNT = 5;
/** The cards that land on the device's screen, in slot order. */
export const DEVICE_SLOTS: CardId[] = ['med', 'stock', 'chat', 'appt', 'result', 'station'];

export type CardCopy = {
  area: string;
  title?: string;
  meta?: string;
  line?: string;
  avatar?: string;
  chips?: readonly string[];
  pill?: string;
  rows?: readonly (readonly string[])[];
  checks?: readonly string[];
  foot?: string;
  action?: string;
};

/** Tooth states for the small dental chart: f finding, w existing work, m missing. */
const TEETH = ['m', '', 'w', 'f', 'w', '', '', 'w'];

export function HeroCard({ id, copy, days }: { id: CardId; copy: CardCopy; days: readonly string[] }) {
  const card: Card = CARDS.find((c) => c.id === id)!;
  const Icon = card.icon;
  return (
    <article className="hc-body" data-card={id}>
      <header className="hc-head">
        {copy.avatar ? <span className="hc-avatar">{copy.avatar}</span> : <span className="hc-icon"><Icon size={14} strokeWidth={1.8} aria-hidden="true" /></span>}
        <span className="hc-area">{copy.area}</span>
        {copy.pill && card.pill && !copy.title && <span className="hc-pill" data-tone={card.pill}>{copy.pill}</span>}
      </header>
      {copy.title && (
        <div className="hc-title">
          <strong>{copy.title}</strong>
          {copy.meta && <span>{copy.meta}</span>}
        </div>
      )}
      {copy.line && <p className="hc-line">{copy.line}</p>}
      {copy.chips && <div className="hc-chips">{copy.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>}
      {copy.pill && card.pill && copy.title && <span className="hc-pill" data-tone={card.pill}>{copy.pill}</span>}
      {card.bar && <span className="hc-bar" data-tone={card.bar[1]} style={{ '--v': card.bar[0] } as CSSProperties}><span /></span>}
      {copy.rows && (
        <dl className="hc-rows" data-total={card.total || undefined} data-stack={copy.rows.some(([, value]) => value.length > 14) || undefined}>
          {copy.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
      {copy.checks && (
        <ol className="hc-checks">
          {copy.checks.map((step, i) => (
            <li key={step} data-done={i < (card.done ?? 0)}><span>{i < (card.done ?? 0) && <Check size={10} strokeWidth={3} aria-hidden="true" />}</span>{step}</li>
          ))}
        </ol>
      )}
      {card.extra === 'days' && (
        <div className="hc-days">{days.map((day, i) => <span key={day} data-today={i === 1}><small>{day}</small>{7 + i}</span>)}</div>
      )}
      {card.extra === 'teeth' && <div className="hc-teeth">{TEETH.map((state, i) => <span key={i} data-state={state || undefined} />)}</div>}
      {card.extra === 'barcode' && <span className="hc-barcode" />}
      {copy.foot && <p className="hc-foot">{copy.foot}</p>}
      {copy.action && <span className="hc-action">{copy.action}</span>}
    </article>
  );
}
