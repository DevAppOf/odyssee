import { useEffect } from "react";
import { Link } from "react-router";
import useFavorites from "../hooks/useFavorites";
import useCountries from "../hooks/useCountries";
import useCountryPhoto from "../hooks/useCountryPhoto";
import CountryCard from "../components/home/CountryCard";
import "./FavoritesPage.css";

// Pays proposés en premier dans « À ajouter ensuite »
const IDEES = ["MA", "NZ", "PE", "IS", "JP", "IT", "GR", "PT", "CA", "AR", "KE", "VN"];

function FavoritesPage() {
  const { favoris, retirerFavori } = useFavorites();
  const nombre = favoris.length;
  const compteur = String(nombre).padStart(2, "0");

  useEffect(() => {
    document.title = "Mes favoris · Odyssée";
    return () => {
      document.title = "Odyssée";
    };
  }, []);

  return (
    <div className="favoris">
      <section className="favoris-hero">
        <div className="favoris-hero__texte">
          <p className="surtitre">Mes favoris</p>
          <h1>
            Vos pays <em>enregistrés.</em>
          </h1>
          <p className="favoris-hero__intro">
            {nombre === 0
              ? "Vous n’avez encore enregistré aucun pays. Explorez l’atlas et appuyez sur le cœur pour constituer votre sélection."
              : "Retrouvez ici les destinations que vous avez enregistrées. Ouvrez leur fiche pour en savoir plus ou retirez-les à tout moment."}
          </p>
        </div>
        <div className="favoris-hero__compteur" aria-hidden="true">
          <span className="favoris-hero__nombre">{compteur}</span>
          <span className="favoris-hero__label">Pays enregistrés</span>
        </div>
      </section>

      <div className="favoris-contenu">
        <div className="favoris-barre">
          <p aria-live="polite">
            <span className="favoris-barre__nombre">{compteur}</span>
            pays dans vos favoris
          </p>
          <Link to="/pays" className="favoris-bouton favoris-bouton--plein">
            + Ajouter un pays
          </Link>
        </div>

        {nombre === 0 ? (
          <div className="favoris-vide">
            <span className="favoris-rond" aria-hidden="true">♡</span>
            <h2>
              Aucun favori pour <em>l’instant.</em>
            </h2>
            <p>
              Appuyez sur le cœur d’un pays pour l’enregistrer ici et retrouver ses détails à tout
              moment.
            </p>
            <Link to="/pays" className="favoris-bouton favoris-bouton--plein">
              Explorer les pays
            </Link>
          </div>
        ) : (
          <ul className="favoris-grille">
            {favoris.map((p) => (
              <li key={p.code} className="favoris-item">
                <CountryCard
                  nom={p.nom}
                  capitale={p.capitale}
                  continent={p.continent}
                  code={p.code}
                  image={p.image}
                />
                <div className="favoris-item__actions">
                  <Link to={`/pays/${p.code.toLowerCase()}`} className="favoris-bouton favoris-bouton--plein">
                    Voir les détails
                  </Link>
                  <button
                    type="button"
                    className="favoris-bouton"
                    onClick={() => retirerFavori(p.code)}
                    aria-label={`Retirer ${p.nom} des favoris`}
                  >
                    Retirer
                  </button>
                </div>
              </li>
            ))}
            <li className="favoris-ajouter">
              <span className="favoris-rond" aria-hidden="true">+</span>
              <h2>
                Ajouter <em>un pays</em>
              </h2>
              <p>Explorez le monde et enregistrez vos prochaines destinations en un clic.</p>
              <Link to="/pays" className="favoris-bouton favoris-bouton--plein">
                Explorer les pays
              </Link>
            </li>
          </ul>
        )}

        <Suggestions />
      </div>
    </div>
  );
}

// « À ajouter ensuite » : trois pays qui ne sont pas encore dans les favoris
function Suggestions() {
  const { pays, chargement, erreur } = useCountries();
  const { estFavori } = useFavorites();

  if (chargement || erreur) return null;

  const parCode = new Map(pays.map((p) => [p.code, p]));
  const proposes = [
    ...IDEES.map((code) => parCode.get(code)).filter(Boolean),
    ...pays,
  ].filter((p, i, liste) => !estFavori(p.code) && liste.findIndex((x) => x.code === p.code) === i);

  if (proposes.length === 0) return null;

  return (
    <section className="favoris-suggestions" aria-labelledby="titre-suggestions">
      <p className="surtitre">Suggestions</p>
      <h2 id="titre-suggestions">
        À ajouter <em>ensuite.</em>
      </h2>
      <ul>
        {proposes.slice(0, 3).map((p) => (
          <Suggestion key={p.code} pays={p} />
        ))}
      </ul>
    </section>
  );
}

function Suggestion({ pays }) {
  const { basculerFavori } = useFavorites();
  const photo = useCountryPhoto(pays.nom, pays.code);
  const image = photo || pays.image;

  return (
    <li className="suggestion">
      {image && <img src={image} alt="" className="suggestion__image" loading="lazy" />}
      <Link to={`/pays/${pays.code.toLowerCase()}`} className="suggestion__texte">
        <span className="suggestion__continent">{pays.continent}</span>
        <span className="suggestion__nom">{pays.nom}</span>
        <span className="suggestion__capitale">Capitale · {pays.capitale}</span>
      </Link>
      <button
        type="button"
        className="favoris-bouton"
        onClick={() => basculerFavori({ ...pays, image })}
        aria-label={`Ajouter ${pays.nom} aux favoris`}
      >
        + Ajouter
      </button>
    </li>
  );
}

export default FavoritesPage;
