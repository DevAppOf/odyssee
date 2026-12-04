import { Routes, Route } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CountriesPage from './pages/CountriesPage.jsx'
import CountryDetailPage from './pages/CountryDetailPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import LoginForm from './components/auth/LoginForm.jsx'

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={<LoginForm titre="connexion" bouton="se connecter" />}
      />
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/pays" element={<CountriesPage />} />
        <Route path="/pays/:code" element={<CountryDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App