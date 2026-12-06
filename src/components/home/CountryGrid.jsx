import CountryCard from "./CountryCard";
import "./CountryGrid.css";

function CountryGrid({ pays }) {
  return (
    <section className="country-grid">
      {pays.map((p) => (
        <CountryCard
          key={p.code}
          nom={p.nom}
          capitale={p.capitale}
          continent={p.continent}
          code={p.code}
          image={p.image}
        />
      ))}
    </section>
  );
}

export default CountryGrid;