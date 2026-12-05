function SearchBar({ valeur, onChange }) {
  return (
    <label className="recherche">
      <span aria-hidden="true">⌕</span>
      <input
        type="search"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Rechercher un pays, une capitale..."
        aria-label="Rechercher un pays ou une capitale"
      />
    </label>
  )
}

export default SearchBar