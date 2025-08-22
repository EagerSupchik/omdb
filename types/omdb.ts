export type OmdbType = 'movie' | 'series' | 'episode';

export interface OmdbSearchItem {
  Title: string;
  Year: string;
  imdbID: string;
  Type: OmdbType;
  Poster: string;
}

export interface OmdbSearchResponseOk {
  Search: OmdbSearchItem[];
  totalResults: string;
  Response: 'True';
}

export interface OmdbErrorResponse {
  Response: 'False';
  Error: string;
}

export type OmdbSearchResponse = OmdbSearchResponseOk | OmdbErrorResponse;

export interface OmdbTitle {
  Title: string;
  Year: string;
  Rated?: string;
  Released?: string;
  Runtime?: string;
  Genre?: string;
  Director?: string;
  Writer?: string;
  Actors?: string;
  Plot?: string;
  Language?: string;
  Country?: string;
  Awards?: string;
  Poster: string;
  Ratings?: Array<{ Source: string; Value: string }>;
  Metascore?: string;
  imdbRating?: string;
  imdbVotes?: string;
  imdbID: string;
  Type: OmdbType;
  totalSeasons?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  Response: 'True' | 'False';
  Error?: string;
}
