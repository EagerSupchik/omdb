'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { OmdbSearchItem, OmdbSearchResponse, OmdbType } from '@/types/omdb';

interface Options {
  query: string;
  type: OmdbType | 'all';
  year?: string;
}

function dedupeById(arr: OmdbSearchItem[]): OmdbSearchItem[] {
  const map = new Map<string, OmdbSearchItem>();
  for (const it of arr) {
    if (!map.has(it.imdbID)) map.set(it.imdbID, it);
  }
  return Array.from(map.values());
}

export function useInfiniteOmdb({ query, type, year }: Options) {
  const [items, setItems] = useState<OmdbSearchItem[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasMore = total === null ? false : items.length < (total ?? 0);

  const lastQueryRef = useRef<string>('');
  const lastTypeRef = useRef<string>('');
  const lastYearRef = useRef<string>('');

  const effectiveType = type === 'all' ? '' : type;

  const resetAndLoad = useCallback(async () => {
    setItems([]);
    setPage(1);
    setTotal(null);
    setError(null);

    if (!query.trim()) return;

    setInitialLoading(true);
    try {
      const p = new URLSearchParams({ s: query, page: '1' });
      if (effectiveType) p.set('type', effectiveType);
      if (year) p.set('y', year);

      const res = await fetch(`/api/omdb/search?${p.toString()}`);
      const data = (await res.json()) as OmdbSearchResponse;

      if (data.Response === 'False') {
        const err = (data as any)?.Error || '';
        if (err === 'Movie not found!') {
          setItems([]);
          setTotal(0);
          setError(null);
        } else {
          setItems([]);
          setTotal(0);
          setError(err || 'Unable to load this page');
        }
      } else {
        setItems(dedupeById(data.Search));
        setTotal(Number(data.totalResults));
        setPage(2);
      }
    } catch (e: any) {
      setError(e?.message ?? 'Network error');
    } finally {
      setInitialLoading(false);
    }
  }, [query, effectiveType, year]);

  useEffect(() => {
    if (
      query !== lastQueryRef.current ||
      effectiveType !== lastTypeRef.current ||
      (year || '') !== lastYearRef.current
    ) {
      lastQueryRef.current = query;
      lastTypeRef.current = effectiveType;
      lastYearRef.current = year || '';
      void resetAndLoad();
    }
  }, [query, effectiveType, year, resetAndLoad]);

  const loadMore = useCallback(async () => {
    if (loading || initialLoading || !hasMore || !query.trim()) return;
    if (total !== null) {
      const maxPage = Math.max(1, Math.ceil((total || 0) / 10));
      if (page > maxPage) {
        setTotal(items.length);
        return;
      }
    }
    setLoading(true);
    try {
      const p = new URLSearchParams({ s: query, page: String(page) });
      if (effectiveType) p.set('type', effectiveType);
      if (year) p.set('y', year);

      const res = await fetch(`/api/omdb/search?${p.toString()}`);
      const data = (await res.json()) as OmdbSearchResponse;

      if (data.Response === 'False') {
        const err = (data as any)?.Error || '';
        if (err === 'Movie not found!') {
          setTotal(items.length);
        } else {
          setError(err || 'This page could not be loaded.');
          setTotal(items.length);
        }
      } else if (!('Search' in data) || !(data as any).Search?.length) {
        setTotal(items.length);
      } else {
        setItems(prev => dedupeById([...prev, ...data.Search]));
        setTotal(Number(data.totalResults));
        setPage(prev => prev + 1);
      }
    } catch (e: any) {
      setError(e?.message ?? 'Network error');
    } finally {
      setLoading(false);
    }
  }, [loading, initialLoading, hasMore, query, effectiveType, year, page, items.length]);

  return useMemo(
    () => ({
      items,
      total,
      hasMore,
      initialLoading,
      loading,
      error,
      reload: resetAndLoad,
      loadMore
    }),
    [items, total, hasMore, initialLoading, loading, error, resetAndLoad, loadMore]
  );
}
