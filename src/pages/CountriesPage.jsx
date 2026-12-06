import { useState } from "react";
import useCountries from "../hooks/useCountries";
import useCountryFilter from "../hooks/useCountryFilter";
import SearchBar from "../components/home/SearchBar";
<<<<<<< HEAD
=======
import ContinentFilter from "../components/home/ContinentFilter";
>>>>>>> f3c8433f2deb6a548d6f4edbae850c82a3090f92
import CountryGrid from "../components/home/CountryGrid";
import "./CountriesPage.css";

const AU_DEPART = 6;
const PLUS = 9;

function CountriesPage() {
  const [recherche, setRecherche] = useState("");
<<<<<<< HEAD
  const [nombre, setNombre] = useState(AU_DEPART);

  const { pays, chargement, erreur } = useCountries();
  const resultats = useCountryFilter(pays, recherche);
=======
  const [continent, setContinent] = useState("Tous");
  const [nombre, setNombre] = useState(AU_DEPART);

  const { pays, chargement, erreur } = useCountries();
  const resultats = useCountryFilter(pays, recherche, continent);
>>>>>>> f3c8433f2deb6a548d6f4edbae850c82a3090f92
  const visibles = resultats.slice(0, nombre);

  function changerRecherche(texte) {
    setRecherche(texte);
    setNombre(AU_DEPART);
  }

<<<<<<< HEAD
  return (
    <main className="countries-page">
      <h1 className="countries-page__titre">Où partir ?</h1>

      <SearchBar
        valeur={recherche}
        onChange={changerRecherche}
        placeholder="Rechercher un pays ou une capitale"
      />

      {chargement && <p className="countries-page__message">Chargement des pays…</p>}
=======
  function changerContinent(nouveauContinent) {
    setContinent(nouveauContinent);
    setNombre(AU_DEPART);
  }

  return (
    <main className="countries-page page">
      <div className="destinations-entete">
        <div>
          <p className="surtitre">Destinations</p>
          <h1 className="countries-page__titre">
            Trouvez votre <em>ailleurs.</em>
          </h1>
        </div>
        <p className="destinations-intro">
          Des terres sauvages aux capitales vibrantes, découvrez une sélection
          de pays qui ne demandent qu’à être vécus.
        </p>
      </div>

      <div className="barre-filtres">
        <SearchBar
          valeur={recherche}
          onChange={changerRecherche}
          placeholder="Rechercher un pays ou une capitale"
        />
        <ContinentFilter actif={continent} onChange={changerContinent} />
      </div>

      {chargement && (
        <p className="countries-page__message">Chargement des pays…</p>
      )}
>>>>>>> f3c8433f2deb6a548d6f4edbae850c82a3090f92

      {erreur && (
        <p className="countries-page__message countries-page__message--erreur">
          Impossible de charger les pays. Réessaie dans un instant.
        </p>
      )}

      {!chargement && !erreur && (
        <>
          <p className="countries-page__compteur">
            {resultats.length} destinations à explorer
          </p>

          {resultats.length === 0 ? (
<<<<<<< HEAD
            <p className="countries-page__message">Aucun résultat pour « {recherche} ».</p>
=======
            <p className="countries-page__message">
              Aucun résultat pour « {recherche} ».
            </p>
>>>>>>> f3c8433f2deb6a548d6f4edbae850c82a3090f92
          ) : (
            <CountryGrid pays={visibles} />
          )}

          {nombre < resultats.length && (
            <button
              className="countries-page__plus"
              onClick={() => setNombre(nombre + PLUS)}
            >
              Voir plus de destinations
            </button>
          )}
        </>
      )}

<<<<<<< HEAD
     <p className="countries-page__credit">
  Photos fournies par{" "}
  <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>
  {" "}et{" "}
  <a href="https://pixabay.com" target="_blank" rel="noreferrer">Pixabay</a>
</p>
=======
      <p className="countries-page__credit">
        Photos fournies par{" "}
        <a href="https://unsplash.com" target="_blank" rel="noreferrer">
          Unsplash
        </a>{" "}
        et{" "}
        <a href="https://pixabay.com" target="_blank" rel="noreferrer">
          Pixabay
        </a>
      </p>
>>>>>>> f3c8433f2deb6a548d6f4edbae850c82a3090f92
    </main>
  );
}

export default CountriesPage;