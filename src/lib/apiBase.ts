import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { POKE_API_BASE_URL } from './netData';

export const pokemonBaseQuery = fetchBaseQuery({
  baseUrl: POKE_API_BASE_URL,
  prepareHeaders: headers => {
    headers.set('Accept', 'application/json');
    return headers;
  },
});

