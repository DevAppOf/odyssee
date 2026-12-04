import { useFetch } from "./hooks/useFetch";
import { API_URL } from "./api/countries";
import { Routes, Route } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CountriesPage from './pages/CountriesPage.jsx'
import CountryDetailPage from './pages/CountryDetailPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  const { donnees, chargement, erreur } = useFetch(
    //`${API_URL}?limit=10&response_fields=names.common,codes.alpha_3`
  );

  if (chargement) return <p>Chargement…</p>;
  if (erreur) return <p>{erreur}</p>;

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/pays" element={<CountriesPage />} />
          <Route path="/pays/:code" element={<CountryDetailPage />} />
          <Route path="/favoris" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <ul>
        {donnees.data.objects.map((pays) => (
          <li key={pays.codes.alpha_3}>{pays.names.common}</li>
        ))}
      </ul>
    </>
  );
}

export default App;