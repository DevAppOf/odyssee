import { useContext } from "react";
import { FavoritesContext } from "../context/favoritesStore";

// Donne accès aux favoris depuis n'importe quel composant :
// const { favoris, estFavori, basculerFavori } = useFavorites();
function useFavorites() {
  const contexte = useContext(FavoritesContext);
  if (!contexte) {
    throw new Error("useFavorites doit être utilisé dans <FavoritesProvider>");
  }
  return contexte;
}

export default useFavorites;
