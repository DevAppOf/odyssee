const continents = [
  { nom: 'Tous', valeur: 'Tous' },
  { nom: 'Afrique', valeur: 'Africa' },
  { nom: 'Amériques', valeur: 'Americas' },
  { nom: 'Asie', valeur: 'Asia' },
  { nom: 'Europe', valeur: 'Europe' },
  { nom: 'Océanie', valeur: 'Oceania' },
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