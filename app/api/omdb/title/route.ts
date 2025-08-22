import { NextResponse } from 'next/server';
import type { OmdbTitle } from '@/types/omdb';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const plot = searchParams.get('plot') || 'short';

  if (!id) {
    return NextResponse.json(
      { Response: 'False', Error: 'ID parameter not found' },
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

  const params = new URLSearchParams({ apikey: key, i: id, plot });
  const url = `https://www.omdbapi.com/?${params.toString()}`;

  const res = await fetch(url, { cache: 'no-store' });
  const data = (await res.json()) as OmdbTitle;

  return NextResponse.json<OmdbTitle>(data, { status: 200 });
}
