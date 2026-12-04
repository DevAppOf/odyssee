import { Link } from 'react-router'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-texte">
        <p className="surtitre">Le monde vous attend</p>
        <h1>
          Votre prochaine <br />
          histoire commence <em>ici.</em>
        </h1>
        <p className="hero-description">
          Explorez les cultures, les paysages et les merveilles de notre monde,
          un pays à la fois.
        </p>
        <Link to="/pays" className="hero-lien">
          Commencer l’exploration <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="globe" aria-hidden="true">
        <span className="terre terre-1"></span>
        <span className="terre terre-2"></span>
        <span className="terre terre-3"></span>
        <span className="point point-1"></span>
        <span className="point point-2"></span>
      </div>

      <p className="decouvrir" aria-hidden="true">Découvrir</p>
    </section>
  )
}

export default Hero
