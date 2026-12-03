export const API_URL = "https://api.restcountries.com/countries/v5";

export const API_OPTIONS = {
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_COUNTRIES_API_KEY}`,
  },
};