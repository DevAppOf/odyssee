import { useState } from "react";
import useCountries from "../hooks/useCountries";
import useCountryFilter from "../hooks/useCountryFilter";
import SearchBar from "../components/home/SearchBar";
import CountryGrid from "../components/home/CountryGrid";
import "./CountriesPage.css";

const AU_DEPART = 6;
const PLUS = 9;

function CountriesPage() {
  const [recherche, setRecherche] = useState("");
  const [nombre, setNombre] = useState(AU_DEPART);

  const { pays, chargement, erreur } = useCountries();
  const resultats = useCountryFilter(pays, recherche);
  const visibles = resultats.slice(0, nombre);

  function changerRecherche(texte) {
    setRecherche(texte);
    setNombre(AU_DEPART);
  }

  return (
    <main className="countries-page">
      <h1 className="countries-page__titre">Où partir ?</h1>

      <SearchBar
        valeur={recherche}
        onChange={changerRecherche}
        placeholder="Rechercher un pays ou une capitale"
      />

      {chargement && <p className="countries-page__message">Chargement des pays…</p>}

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
            <p className="countries-page__message">Aucun résultat pour « {recherche} ».</p>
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
  <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>
  {" "}et{" "}
  <a href="https://pixabay.com" target="_blank" rel="noreferrer">Pixabay</a>
</p>
    </main>
  );
}

export default CountriesPage;