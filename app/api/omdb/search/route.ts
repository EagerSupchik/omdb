import { NextResponse } from 'next/server';
import type { OmdbSearchResponse } from '@/types/omdb';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const s = searchParams.get('s') || '';
  const page = searchParams.get('page') || '1';
  const type = searchParams.get('type') || '';
  const y = searchParams.get('y') || '';

  if (!s.trim()) {
    return NextResponse.json<OmdbSearchResponse>(
      { Response: 'False', Error: 'Search query is empty' },
      { status: 400 }
    );
  }

  const key = process.env.OMDB_API_KEY;
  if (!key) {
    return NextResponse.json(
      { Response: 'False', Error: 'OMDB_API_KEY not found!' },
      { status: 500 }
    );
  }

  const params = new URLSearchParams({
    apikey: key,
    s,
    page
  });

  if (type) params.set('type', type);
  if (y) params.set('y', y);

  const url = `https://www.omdbapi.com/?${params.toString()}`;

  const res = await fetch(url, { cache: 'no-store' });
  const data = (await res.json()) as OmdbSearchResponse;
  return NextResponse.json<OmdbSearchResponse>(data, { status: 200 });
}
