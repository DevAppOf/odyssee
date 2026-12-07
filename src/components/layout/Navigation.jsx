import { Link, NavLink, useNavigate } from 'react-router'
import Logo from './Logo.jsx'

function Navigation({ nombreFavoris = 0 }) {
  const navigate = useNavigate()

  function deconnecter() {
    sessionStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <header className="entete">
      <Logo />
      <nav className="menu" aria-label="Menu principal">
        <NavLink to="/pays" className="lien">Explorer</NavLink>
        <NavLink to="/comparer" className="lien">Comparer</NavLink>
        <Link to="/#inspiration" className="lien">Inspiration</Link>
      </nav>
      <div className="entete-actions">
        <NavLink
          to="/favoris"
          className="compteur"
          aria-label={`Favoris : ${nombreFavoris}`}
        >
          <span aria-hidden="true">♡</span> {nombreFavoris}
        </NavLink>
        <button type="button" className="deconnexion" onClick={deconnecter} title="Se déconnecter">
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="M16 17l5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
          <span className="deconnexion__texte">Déconnexion</span>
        </button>
      </div>
    </header>
  )
}

export default Navigation
