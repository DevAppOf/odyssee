import { Link } from 'react-router'
import logo from '../../assets/logo.jpeg'

function Logo() {
  return (
    <Link to="/" className="logo">
      <img src={logo} alt="Explorateur de pays, accueil" width="52" height="52" />
    </Link>
  )
}

export default Logo
