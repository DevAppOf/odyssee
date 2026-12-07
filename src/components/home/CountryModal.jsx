import { useEffect, useRef } from "react";
import { Link } from "react-router";
import useCountry from "../../hooks/useCountry";
import FavoriteButton from "./FavoriteButton";
import * as format from "../../utils/format";
import "./CountryModal.css";

// Petite fiche qui s'ouvre quand on clique sur une carte, avant la fiche détaillée.
// pays = { code, nom, capitale, continent }, photo = image de la carte
function CountryModal({ pays, photo, onFermer }) {
  const fenetre = useRef(null);
  const { pays: fiche, chargement, erreur } = useCountry(pays.code);

  // <dialog> en mode modal : Échap ferme, le focus reste dedans, le fond est bloqué
  // (pas de close() au démontage : sinon l'évènement "close" referme la fiche
  // aussitôt ouverte en mode dev, et la fenêtre disparaît de toute façon avec le composant)
  useEffect(() => {
    if (!fenetre.current.open) fenetre.current.showModal();
  }, []);

  // Clic sur le fond sombre (en dehors de la carte) = fermer
  function cliquer(e) {
    if (e.target === fenetre.current) onFermer();
  }

  const lien = `/pays/${pays.code.toLowerCase()}`;
  const reperes = fiche
    ? [
        { titre: "Capitale", valeur: fiche.capitale },
        { titre: "Population", valeur: fiche.population ? `≈ ${format.nombreCourt(fiche.population)}` : "—" },
        { titre: "Superficie", valeur: format.superficie(fiche.superficie) },
        { titre: fiche.langues.length > 1 ? "Langues" : "Langue", valeur: format.liste(fiche.langues.slice(0, 2)) },
        { titre: "Monnaie", valeur: format.liste(fiche.monnaies.slice(0, 1).map((m) => m.nom)) },
      ].filter((r) => r.valeur)
    : [];

  return (
    <dialog
      ref={fenetre}
      className="apercu"
      aria-labelledby={`apercu-${pays.code}`}
      onClose={onFermer}
      onClick={cliquer}
    >
      <div className="apercu__carte">
        <div className="apercu__haut">
          {photo && <img src={photo} alt="" className="apercu__photo" />}
          <span className="apercu__code">{pays.code}</span>
          <button type="button" className="apercu__fermer" onClick={onFermer} aria-label="Fermer">
            ×
          </button>
          <div className="apercu__titre">
            <p className="apercu__continent">{fiche?.sousRegion || pays.continent}</p>
            <h2 id={`apercu-${pays.code}`}>{pays.nom}</h2>
          </div>
        </div>

        <div className="apercu__corps">
          {fiche?.drapeau && (
            <p className="apercu__officiel">
              <img src={fiche.drapeau} alt="" />
              <span>{fiche.nomOfficiel}</span>
            </p>
          )}

          {chargement && <p className="apercu__etat" role="status">Chargement des repères…</p>}
          {erreur && !chargement && (
            <p className="apercu__etat">Impossible de charger les repères pour l’instant.</p>
          )}

          {reperes.length > 0 && (
            <dl className="apercu__reperes">
              {reperes.map((r) => (
                <div key={r.titre}>
                  <dt>{r.titre}</dt>
                  <dd>{r.valeur}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="apercu__actions">
            <Link to={lien} className="apercu__bouton apercu__bouton--plein">
              Voir la fiche détaillée <span aria-hidden="true">→</span>
            </Link>
            <FavoriteButton pays={{ ...pays, image: photo }} variante="clair" />
            <Link to={`/comparer?a=${pays.code}`} className="apercu__bouton">
              Comparer <span aria-hidden="true">⇄</span>
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default CountryModal;
