import { useState } from "react";
import useCountryPhoto from "../../hooks/useCountryPhoto";
import FavoriteButton from "./FavoriteButton";
import CountryModal from "./CountryModal";
import "./CountryCard.css";

function CountryCard({ nom, capitale, continent, code, image }) {
  const photo = useCountryPhoto(nom, code, image);
  const [ouvert, setOuvert] = useState(false);

  return (
    <article className="country-card">
      <img
        className="country-card__image"
        src={photo}
        alt={`Paysage : ${nom}`}
        loading="lazy"
      />

      <span className="country-card__code">{code}</span>

      <div className="country-card__texte">
        <p className="country-card__continent">{continent}</p>
        <h2 className="country-card__nom">{nom}</h2>
        <p className="country-card__capitale">Capitale · {capitale}</p>
      </div>

      <span className="country-card__fleche" aria-hidden="true">→</span>

      {/* Toute la carte est cliquable : elle ouvre la petite fiche du pays */}
      <button
        type="button"
        className="country-card__lien"
        onClick={() => setOuvert(true)}
        aria-haspopup="dialog"
        aria-label={`Aperçu : ${nom}`}
      ></button>

      <div className="country-card__favori">
        <FavoriteButton pays={{ code, nom, capitale, continent, image }} />
      </div>

      {ouvert && (
        <CountryModal
          pays={{ code, nom, capitale, continent }}
          photo={photo}
          onFermer={() => setOuvert(false)}
        />
      )}
    </article>
  );
}

export default CountryCard;