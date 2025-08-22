'use client';
import styles from './SearchBar.module.css';

type Props = {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value, onChange, placeholder }: Props) {
  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder ?? 'Search movie or series...'}
        aria-label="Search"
      />
    </div>
  );
}
