import { useEffect, useState } from "react";

// Charge une adresse et renvoie { donnees, chargement, erreur }.
// Sans adresse (ex. aucun pays choisi), on ne charge rien.
function useFetch(url, options) {
  // On retient pour quelle adresse on a reçu une réponse :
  // tant qu'elle ne correspond pas à l'adresse actuelle, c'est que ça charge.
  const [resultat, setResultat] = useState({ url: null, donnees: null, erreur: null });

  useEffect(() => {
    if (!url) return;
    let annule = false;

    fetch(url, options)
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
        return reponse.json();
      })
      .then((json) => {
        if (!annule) setResultat({ url, donnees: json, erreur: null });
      })
      .catch((e) => {
        if (!annule) setResultat({ url, donnees: null, erreur: e.message });
      });

    return () => {
      annule = true;
    };
    // options est recréé à chaque rendu : on ne recharge que si l'adresse change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  const aJour = Boolean(url) && resultat.url === url;
  return {
    donnees: aJour ? resultat.donnees : null,
    chargement: Boolean(url) && !aJour,
    erreur: aJour ? resultat.erreur : null,
  };
}

export default useFetch;
