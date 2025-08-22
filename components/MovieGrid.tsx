'use client';
import styles from './MovieGrid.module.css';
import MovieCard from './MovieCard';
import type { OmdbSearchItem } from '@/types/omdb';

type Props = {
  items: OmdbSearchItem[];
  loading?: boolean;
  loadingMore?: boolean;
};

export default function MovieGrid({ items, loading, loadingMore }: Props) {
  if (loading && items.length === 0) {
    return (
      <div className={styles.grid} aria-busy="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className={styles.skeleton} />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className={styles.grid}>
        {items.map(item => (
          <MovieCard key={item.imdbID} item={item} />
        ))}
      </div>

      {loadingMore && (
        <div style={{ marginTop: '1rem' }}>
          <div className={styles.skeleton} />
        </div>
      )}
    </>
  );
}
