'use client';
import styles from './Filters.module.css';
import type { OmdbType } from '@/types/omdb';

type Props = {
  type: OmdbType | 'all';
  onTypeChange: (t: OmdbType | 'all') => void;
  year?: string;
  onYearChange: (y?: string) => void;
  total?: number | null;
};

const years = (() => {
  const now = new Date().getFullYear();
  const out: string[] = [];
  for (let y = now; y >= 1950; y--) out.push(String(y));
  return out;
})();

export default function Filters({ type, onTypeChange, year, onYearChange, total }: Props) {
  return (
    <div className={styles.bar}>
      <div className={styles.segment} role="tablist" aria-label="Type">
        {(['all', 'movie', 'series'] as const).map(t => (
          <button
            key={t}
            className={t === type ? 'active ' + styles.active : undefined}
            onClick={() => onTypeChange(t)}
            aria-pressed={t === type}
          >
            {t === 'all' ? 'All' : t === 'movie' ? 'Movies' : 'Series'}
          </button>
        ))}
      </div>

      <select
        className={styles.select}
        value={year ?? ''}
        onChange={e => onYearChange(e.target.value || undefined)}
        aria-label="Year"
      >
        <option value="">Any year</option>
        {years.map(y => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      {typeof total === 'number' && (
        <span className={styles.count} aria-live="polite">Found: {total}</span>
      )}
    </div>
  );
}
