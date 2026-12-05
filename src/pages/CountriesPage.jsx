import { useState } from 'react'
import SearchBar from '../components/home/SearchBar.jsx'
import ContinentFilter from '../components/home/ContinentFilter.jsx'

function CountriesPage() {
  const [recherche, setRecherche] = useState('')
  const [continent, setContinent] = useState('Tous')

  return (
    <section className="page">
      <div className="destinations-entete">
        <div>
          <p className="surtitre">Destinations</p>
          <h2>Trouvez votre <em>ailleurs.</em></h2>
        </div>
        <p className="destinations-intro">
          Des terres sauvages aux capitales vibrantes, découvrez une sélection
          de pays qui ne demandent qu’à être vécus.
        </p>
      </div>

      <div className="barre-filtres">
        <SearchBar valeur={recherche} onChange={setRecherche} />
        <ContinentFilter actif={continent} onChange={setContinent} />
      </div>
    </section>
  )
}

export default CountriesPage