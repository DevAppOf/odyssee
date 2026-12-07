import { Link, NavLink } from 'react-router'
import Logo from './Logo.jsx'

function Navigation({ nombreFavoris = 0 }) {
  return (
    <header className="entete">
      <Logo />
      <nav className="menu" aria-label="Menu principal">
        <NavLink to="/pays" className="lien">Explorer</NavLink>
        <NavLink to="/comparer" className="lien">Comparer</NavLink>
        <Link to="/#inspiration" className="lien">Inspiration</Link>
      </nav>
      <NavLink
        to="/favoris"
        className="compteur"
        aria-label={`Favoris : ${nombreFavoris}`}
      >
        <span aria-hidden="true">♡</span> {nombreFavoris}
      </NavLink>
    </header>
  )
}

export default Navigation
