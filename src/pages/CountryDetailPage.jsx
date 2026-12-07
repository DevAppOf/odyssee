import { useEffect } from "react";
import { Link, useParams } from "react-router";
import useCountry from "../hooks/useCountry";
import useCountryPhoto from "../hooks/useCountryPhoto";
import photosPays from "../data/PhotosPays";
import FavoriteButton from "../components/home/FavoriteButton";
import CountryMap from "../components/country/CountryMap";
import * as format from "../utils/format";
import "./CountryDetailPage.css";

function CountryDetailPage() {
  // /pays/fr → code = "FR"
  const { code } = useParams();
  const codePays = (code || "").toUpperCase();
  const { pays, voisins, chargement, erreur, introuvable } = useCountry(codePays);

  // Titre de l'onglet du navigateur
  useEffect(() => {
    if (pays) document.title = `${pays.nom} · Odyssée`;
    return () => {
      document.title = "Odyssée";
    };
  }, [pays]);

  if (chargement) {
    return (
      <div className="fiche-etat" role="status">
        <span className="fiche-etat__rond" aria-hidden="true"></span>
        <p>Chargement de la fiche…</p>
      </div>
    );
  }

  if (introuvable) {
    return (
      <div className="fiche-etat">
        <p className="surtitre">Code « {codePays} »</p>
        <h1>Ce pays n’existe pas… encore.</h1>
        <p>Aucun pays ne correspond à cette adresse.</p>
        <Link to="/pays" className="bouton">Voir toutes les destinations</Link>
      </div>
    );
  }

  if (erreur || !pays) {
    return (
      <div className="fiche-etat">
        <h1>Impossible de charger ce pays.</h1>
        <p>Vérifie ta connexion puis réessaie dans un instant.</p>
        <button type="button" className="bouton" onClick={() => window.location.reload()}>
          Réessayer
        </button>
      </div>
    );
  }

  return <Fiche pays={pays} voisins={voisins} />;
}

function Fiche({ pays, voisins }) {
  // La photo sert d'image au pays quand il est ajouté aux favoris
  const photo = useCountryPhoto(pays.nom, pays.code);
  const image = photo || photosPays[pays.code] || pays.drapeau;

  const [langue, ...autresLangues] = pays.langues;
  const monnaie = pays.monnaies[0];

  const bref = [
    {
      titre: "Capitale",
      valeur: pays.capitale,
      note: pays.capitales.length > 1 ? `Aussi : ${pays.capitales.slice(1).join(", ")}` : "Siège du gouvernement",
    },
    {
      titre: "Population",
      valeur: pays.population ? `≈ ${format.nombreCourt(pays.population)}` : "—",
      note: pays.population ? `${format.nombre(pays.population)} habitants` : "",
    },
    {
      titre: "Superficie",
      valeur: format.nombre(pays.superficie),
      note: `km² · ${format.densite(pays.densite)}`,
    },
    { titre: "Continent", valeur: pays.continent, note: pays.sousRegion || "" },
  ];

  const reperes = [
    {
      titre: pays.langues.length > 1 ? "Langues officielles" : "Langue officielle",
      valeur: langue || "—",
      note: autresLangues.length > 0 ? `Aussi : ${autresLangues.join(", ")}` : "Langue parlée dans tout le pays",
    },
    {
      titre: "Monnaie",
      valeur: monnaie ? (monnaie.symbole ? `${monnaie.nom} (${monnaie.symbole})` : monnaie.nom) : "—",
      note: monnaie ? `${monnaie.code} · monnaie officielle` : "",
    },
    {
      titre: pays.fuseaux.length > 1 ? "Fuseaux horaires" : "Fuseau horaire",
      valeur: format.fuseauCourt(pays.fuseaux),
      note:
        pays.fuseaux.length > 2
          ? `De ${format.utc(pays.fuseaux[0])} à ${format.utc(pays.fuseaux.at(-1))}`
          : "Heure locale",
    },
  ];

  return (
    <article className="fiche">
      <nav className="fiche-ariane" aria-label="Fil d’Ariane">
        <Link to="/pays">Destinations</Link>
        <span aria-hidden="true">/</span>
        <span>{pays.continent}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{pays.nom}</span>
      </nav>

      <header className="fiche-entete">
        <div className="fiche-entete__titre">
          <h1>{pays.nom}</h1>
          <span className="fiche-puce">{pays.continent}</span>
        </div>

        <div className="fiche-entete__texte">
          <p className="fiche-accroche">Un pays, mille horizons.</p>
          <p className="fiche-intro">
            {pays.nomOfficiel && pays.nomOfficiel !== pays.nom ? `${pays.nomOfficiel}. ` : ""}
            Les repères essentiels pour découvrir ce pays, d’un coup d’œil.
          </p>
          <div className="fiche-actions">
            <FavoriteButton pays={{ ...pays, image }} variante="clair" />
            <Link to={`/comparer?a=${pays.code}`} className="fiche-comparer">
              Comparer <span aria-hidden="true">⇄</span>
            </Link>
          </div>
        </div>

        {pays.drapeau && (
          <img className="fiche-drapeau" src={pays.drapeau} alt={`Drapeau : ${pays.nom}`} />
        )}
      </header>

      <section className="fiche-situer" aria-label="Situer le pays">
        <figure className="fiche-carte">
          <span className="fiche-carte__pastille">Situer le pays</span>
          <span className="fiche-carte__nord" aria-hidden="true">N ↑</span>
          <CountryMap pays={pays} voisins={voisins} />
          <figcaption>
            <span>
              {pays.nom}
              {pays.sousRegion ? ` · ${pays.sousRegion}` : ""}
            </span>
            <span>Carte simplifiée · non à l’échelle</span>
          </figcaption>
        </figure>

        <aside className="fiche-bref">
          <p className="fiche-bref__titre">{pays.nom} en bref</p>
          <dl>
            {bref.map((b) => (
              <div key={b.titre}>
                <dt>{b.titre}</dt>
                <dd className="fiche-bref__valeur">{b.valeur}</dd>
                <dd className="fiche-bref__note">{b.note}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="fiche-bloc" aria-labelledby="titre-reperes">
        <h2 id="titre-reperes">Les repères pratiques</h2>
        <p className="fiche-bloc__sous-titre">Pour mieux comprendre le pays, en un coup d’œil.</p>
        <ol className="fiche-reperes">
          {reperes.map((r, i) => (
            <li key={r.titre}>
              <span className="fiche-reperes__numero">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="fiche-reperes__titre">{r.titre}</p>
                <p className="fiche-reperes__valeur">{r.valeur}</p>
                <p className="fiche-reperes__note">{r.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="fiche-bloc" aria-labelledby="titre-voisins">
        <div className="fiche-bloc__entete">
          <h2 id="titre-voisins">Au-delà des frontières</h2>
          <p>
            {voisins.length === 0
              ? "Aucun voisin terrestre"
              : `${voisins.length} ${voisins.length > 1 ? "pays voisins" : "pays voisin"}`}
          </p>
        </div>
        {voisins.length === 0 ? (
          <p className="fiche-vide">
            Aucune frontière terrestre : on n’y arrive que par la mer ou par les airs.
          </p>
        ) : (
          <ul className="fiche-voisins">
            {voisins.map((v) => (
              <li key={v.code}>
                <Link to={`/pays/${v.code.toLowerCase()}`}>
                  <span>{v.nom}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <p className="fiche-source">
          Repères : REST Countries · fond de carte : Natural Earth
          {pays.liens.wikipedia && (
            <>
              {" · "}
              <a href={pays.liens.wikipedia} target="_blank" rel="noreferrer">
                En savoir plus sur Wikipédia ↗
              </a>
            </>
          )}
        </p>
      </section>
    </article>
  );
}

export default CountryDetailPage;
