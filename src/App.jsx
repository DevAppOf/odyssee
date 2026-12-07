import { Routes, Route, Navigate } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CountriesPage from './pages/CountriesPage.jsx'
import CountryDetailPage from './pages/CountryDetailPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import ComparePage from './pages/ComparePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import LoginForm from './components/auth/LoginForm.jsx'

function RouteProtegee({ children }) {
  const connecte = localStorage.getItem('user')
  return connecte ? children : <Navigate to="/login" replace />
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