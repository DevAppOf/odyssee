import { useState } from "react";
import useCountries from "../hooks/useCountries";
import useCountryFilter from "../hooks/useCountryFilter";
import SearchBar from "../components/home/SearchBar";
import ContinentFilter from "../components/home/ContinentFilter";
import CountryGrid from "../components/home/CountryGrid";
import "./CountriesPage.css";

const AU_DEPART = 6;
const PLUS = 9;

function CountriesPage() {
  const [recherche, setRecherche] = useState("");
  const [continent, setContinent] = useState("Tous");
  const [nombre, setNombre] = useState(AU_DEPART);

  const { pays, chargement, erreur } = useCountries();
  const resultats = useCountryFilter(pays, recherche, continent);
  const visibles = resultats.slice(0, nombre);

  function changerRecherche(texte) {
    setRecherche(texte);
    setNombre(AU_DEPART);
  }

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
            <p className="countries-page__message">
              {recherche.trim()
                ? `Aucun résultat pour « ${recherche} »${continent !== "Tous" ? ` en ${continent}` : ""}.`
                : "Aucun pays dans ce continent."}
            </p>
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
    </main>
  );
}

export default CountriesPage;