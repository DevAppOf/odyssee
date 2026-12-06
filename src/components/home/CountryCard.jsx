import useCountryPhoto from "../../hooks/useCountryPhoto";
import "./CountryCard.css";

function CountryCard({ nom, capitale, continent, code, image }) {
  const photo = useCountryPhoto(nom, code, image);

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
    </article>
  );
}

export default CountryCard;