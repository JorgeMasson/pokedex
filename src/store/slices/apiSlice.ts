import { createApi } from '@reduxjs/toolkit/query/react';
import { pokemonBaseQuery } from '../../lib';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: pokemonBaseQuery,
  tagTypes: ['Pokemon'],
  endpoints: () => ({}),
});

