function normaliser(texte) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function useCountryFilter(pays, recherche, continent = "Tous") {
  const texte = normaliser(recherche.trim());

  return pays.filter((p) => {
    const bonContinent = continent === "Tous" || p.continent === continent;
    const bonTexte = normaliser(`${p.nom} ${p.capitale}`).includes(texte);
    return bonContinent && bonTexte;
  });
}

export default useCountryFilter;