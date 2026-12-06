import { Link } from 'react-router'
import illustration from '../assets/illustration-404.png'

function NotFoundPage() {
  return (
    <section className="introuvable">
      <img src={illustration} alt="" width="500" height="400" />
      <div>
        <h1>404</h1>
        <h2>Oups ! Cette page est introuvable.</h2>
        <p>
          La page que vous recherchez a peut-être été déplacée, supprimée ou
          n’existe plus.
        </p>
        <Link to="/" className="bouton">Retour à l’accueil</Link>
      </div>
    </section>
  )
}

export default NotFoundPage
