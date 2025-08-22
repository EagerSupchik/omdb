'use client';
import Link from 'next/link';
import styles from './MovieCard.module.css';
import FallbackImage from './FallbackImage';
import type { OmdbSearchItem } from '@/types/omdb';

export default function MovieCard({ item }: { item: OmdbSearchItem }) {
  const poster = item.Poster && item.Poster !== 'N/A' ? item.Poster : '/no-poster.svg';

  return (
    <Link className={styles.card} href={`/movie/${item.imdbID}`} prefetch>
      <div className={styles.posterWrap}>
        <FallbackImage className={styles.poster} src={poster} alt={item.Title} />
      </div>
      <div className={styles.meta}>
        <div className={styles.title} title={item.Title}>{item.Title}</div>
        <div className={styles.sub}>{item.Year} • {item.Type}</div>
      </div>
    </Link>
  );
}
