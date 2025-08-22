'use client';

import { useState, useCallback } from 'react';
import SearchBar from '@/components/SearchBar';
import Filters from '@/components/Filters';
import MovieGrid from '@/components/MovieGrid';
import InfiniteScrollSentinel from '@/components/InfiniteScrollSentinel';
import ErrorBlock from '@/components/ErrorBlock';
import EmptyState from '@/components/EmptyState';
import { useDebounce } from '@/hooks/useDebounce';
import { useInfiniteOmdb } from '@/hooks/useInfiniteOmdb';
import type { OmdbType } from '@/types/omdb';

export default function HomePage() {
  const [query, setQuery] = useState('red');
  const [type, setType] = useState<OmdbType | 'all'>('all');
  const [year, setYear] = useState<string | undefined>(undefined);

  const debounced = useDebounce(query, 350);

  const {
    items, total, hasMore, initialLoading, loading, error, reload, loadMore
  } = useInfiniteOmdb({ query: debounced, type, year });

  const onRetry = useCallback(() => reload(), [reload]);

  return (
    <div className="section">
      <SearchBar value={query} onChange={setQuery} placeholder="Matrix, Avatar, etc." />

      <Filters
        type={type}
        onTypeChange={setType}
        year={year}
        onYearChange={setYear}
        total={typeof total === 'number' ? total : undefined}
      />

      {error === 'Too many results.' ? (
        <EmptyState text="Too many results. Please refine your query" />
      ) : error ? (
        <ErrorBlock message={error} onRetry={onRetry} />
      ) : null}

      {!initialLoading && !error && debounced.trim() && items.length === 0 && (
        <EmptyState text="Nothing found matching your request" />
      )}

      <MovieGrid items={items} loading={initialLoading} loadingMore={loading && items.length > 0} />

      <InfiniteScrollSentinel
        onVisible={loadMore}
        disabled={!hasMore || !!error || initialLoading}
      />
    </div>
  );
}
