import "./SearchBar.css";

<<<<<<< HEAD
function SearchBar({ valeur, onChange, placeholder = "Rechercher un pays, une capitale..." }) {
=======
function SearchBar({
  valeur,
  onChange,
  placeholder = "Rechercher un pays, une capitale...",
}) {
>>>>>>> f3c8433f2deb6a548d6f4edbae850c82a3090f92
  return (
    <label className="search-bar">
      <svg
        className="search-bar__icone"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>

      <input
        className="search-bar__champ"
        type="search"
        placeholder={placeholder}
<<<<<<< HEAD
=======
        aria-label={placeholder}
>>>>>>> f3c8433f2deb6a548d6f4edbae850c82a3090f92
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export default SearchBar;