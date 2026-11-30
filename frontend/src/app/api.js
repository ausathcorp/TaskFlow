import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { createSelector } from '@reduxjs/toolkit'

const { VITE_API_URL = "http://localhost:5000/api" } = import.meta.env;

const api = createApi({
  reducerPath: "api",
  tagTypes: ['Auth'],
  baseQuery: fetchBaseQuery({
    baseUrl: VITE_API_URL,
    credentials: "include",
  }),
  endpoints: (builder) => ({ }),
});

export default api;
