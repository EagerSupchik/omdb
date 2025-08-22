import { notFound } from 'next/navigation';
import type { OmdbTitle } from '@/types/omdb';
import styles from './MoviePage.module.css';
import FallbackImage from '@/components/FallbackImage';

async function getMovieDirect(imdbID: string): Promise<OmdbTitle> {
  const key = process.env.OMDB_API_KEY;
  if (!key) {
    throw new Error('OMDB_API_KEY is not set in .env.local');
  }

  const params = new URLSearchParams({ apikey: key, i: imdbID, plot: 'full' });
  const url = `https://www.omdbapi.com/?${params.toString()}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`OMDb HTTP ${res.status}`);
  }
  return (await res.json()) as OmdbTitle;
}

export default async function MoviePage({
  params
}: {
  params: Promise<{ imdbID: string }>;
}) {
  const { imdbID } = await params;

  const data = await getMovieDirect(imdbID);

  if (!data || data.Response === 'False') {
    notFound();
  }

  const poster = data.Poster && data.Poster !== 'N/A' ? data.Poster : '/no-poster.svg';

  return (
    <article className={styles.article}>
      <div className={styles.posterWrap}>
        <FallbackImage className={styles.poster} src={poster} alt={data.Title} />
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>{data.Title}</h1>
        <div className={styles.metaRow}>
          {data.Year} • {data.Runtime} • {data.Genre}
        </div>
        <div className={styles.chips}>
          {data.Rated && <span className={styles.chip}>{data.Rated}</span>}
          {data.Language && <span className={styles.chip}>{data.Language}</span>}
          {data.Country && <span className={styles.chip}>{data.Country}</span>}
          {data.Awards && <span className={styles.chip}>{data.Awards}</span>}
        </div>

        {data.Plot && <p className={styles.plot}>{data.Plot}</p>}

        <div className={styles.infoGrid}>
          <div className={styles.term}>Director</div>
          <div className={styles.desc}>{data.Director || '—'}</div>
          <div className={styles.term}>Writer</div>
          <div className={styles.desc}>{data.Writer || '—'}</div>
          <div className={styles.term}>Actors</div>
          <div className={styles.desc}>{data.Actors || '—'}</div>
          <div className={styles.term}>Released</div>
          <div className={styles.desc}>{data.Released || '—'}</div>
          <div className={styles.term}>Production</div>
          <div className={styles.desc}>{data.Production || '—'}</div>
        </div>

        <div className={styles.ratings}>
          {data.imdbRating && (
            <span className={styles.score}>IMDb {data.imdbRating}{data.imdbVotes ? ` · ${data.imdbVotes}` : ''}</span>
          )}
          {data.Ratings?.map(r => (
            <span className={styles.ratingChip} key={r.Source}>{r.Source}: {r.Value}</span>
          ))}
        </div>

        {data.BoxOffice && (
          <div className={styles.actions}>
            <span className={styles.ratingChip}>Box Office: {data.BoxOffice}</span>
          </div>
        )}
      </div>
    </article>
  );
}
