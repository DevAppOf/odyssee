import useFavorites from "../../hooks/useFavorites";
import "./FavoriteButton.css";

// Bouton cœur pour ajouter / retirer un pays des favoris.
// variante "icone" : petit rond (sur les cartes) — variante "texte" : bouton avec libellé (sur la fiche)
function FavoriteButton({ pays, variante = "icone" }) {
  const { estFavori, basculerFavori } = useFavorites();
  const actif = estFavori(pays.code);
  const libelle = actif
    ? `Retirer ${pays.nom} des favoris`
    : `Ajouter ${pays.nom} aux favoris`;

  function cliquer(e) {
    // Sur une carte, le clic ne doit pas ouvrir la fiche du pays
    e.preventDefault();
    e.stopPropagation();
    basculerFavori({
      code: pays.code,
      nom: pays.nom,
      capitale: pays.capitale,
      continent: pays.continent,
      image: pays.image ?? null,
    });
  }

  return (
    <button
      type="button"
      className={`favori favori--${variante}${actif ? " favori--actif" : ""}`}
      aria-pressed={actif}
      aria-label={variante === "icone" ? libelle : undefined}
      title={libelle}
      onClick={cliquer}
    >
      <svg
        className="favori__coeur"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
      >
        <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.5 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.5 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
      </svg>
      {variante !== "icone" && (
        <span>{actif ? "Dans vos favoris" : "Ajouter aux favoris"}</span>
      )}
    </button>
  );
}

export default FavoriteButton;
