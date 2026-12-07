import { useEffect, useState } from "react";
import { FavoritesContext } from "./favoritesStore";

const CLE = "favoris";

// Lit les favoris enregistrés. Si rien n'est enregistré (ou si c'est abîmé), on part d'une liste vide.
function lireFavoris() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE));
    return Array.isArray(brut) ? brut : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  // La fonction n'est lue qu'une seule fois, au premier affichage
  const [favoris, setFavoris] = useState(lireFavoris);

  // À chaque changement, on sauvegarde : les favoris restent après un rechargement
  useEffect(() => {
    localStorage.setItem(CLE, JSON.stringify(favoris));
  }, [favoris]);

  // Si les favoris changent dans un autre onglet, on se met à jour
  useEffect(() => {
    function surChangement(e) {
      if (e.key === CLE) setFavoris(lireFavoris());
    }
    window.addEventListener("storage", surChangement);
    return () => window.removeEventListener("storage", surChangement);
  }, []);

  function estFavori(code) {
    return favoris.some((p) => p.code === code);
  }

  // pays = { code, nom, capitale, continent, image }
  function basculerFavori(pays) {
    setFavoris((actuels) =>
      actuels.some((p) => p.code === pays.code)
        ? actuels.filter((p) => p.code !== pays.code)
        : [...actuels, pays]
    );
  }

  function retirerFavori(code) {
    setFavoris((actuels) => actuels.filter((p) => p.code !== code));
  }

  function viderFavoris() {
    setFavoris([]);
  }

  return (
    <FavoritesContext.Provider
      value={{ favoris, estFavori, basculerFavori, retirerFavori, viderFavoris }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
