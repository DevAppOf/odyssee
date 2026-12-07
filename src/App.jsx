import { Routes, Route, Navigate, useLocation } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CountriesPage from './pages/CountriesPage.jsx'
import CountryDetailPage from './pages/CountryDetailPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import ComparePage from './pages/ComparePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import LoginForm from './components/auth/LoginForm.jsx'

// La connexion est gardée dans sessionStorage : elle s'efface quand on ferme le navigateur,
// donc à chaque nouvelle visite on arrive d'abord sur la page de connexion
function RouteProtegee({ children }) {
  const location = useLocation()
  const connecte = sessionStorage.getItem('user')
  return connecte ? children : <Navigate to="/login" replace state={{ depuis: location.pathname + location.search }} />
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginForm />} />
      <Route element={<RouteProtegee><Layout /></RouteProtegee>}>
        <Route path="/" element={<HomePage />} />
        <Route path="/pays" element={<CountriesPage />} />
        <Route path="/pays/:code" element={<CountryDetailPage />} />
        <Route path="/favoris" element={<FavoritesPage />} />
        <Route path="/comparer" element={<ComparePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App