// La valeur doit être la même que le champ "continent" des pays,
// qui est déjà traduit en français dans useCountries ("Afrique", "Amériques"…)
const continents = [
  { nom: 'Tous', valeur: 'Tous' },
  { nom: 'Afrique', valeur: 'Afrique' },
  { nom: 'Amériques', valeur: 'Amériques' },
  { nom: 'Asie', valeur: 'Asie' },
  { nom: 'Europe', valeur: 'Europe' },
  { nom: 'Océanie', valeur: 'Océanie' },
]

function ContinentFilter({ actif, onChange }) {
  return (
    <div className="filtres" role="group" aria-label="Filtrer par continent">
      {continents.map((c) => (
        <button
          key={c.valeur}
          type="button"
          className={actif === c.valeur ? 'filtre actif' : 'filtre'}
          aria-pressed={actif === c.valeur}
          onClick={() => onChange(c.valeur)}
        >
          {c.nom}
        </button>
      ))}
    </div>
  )
}

export default ContinentFilter