import { useEffect, useState } from "react";

function useFetch(url, options) {
  const [donnees, setDonnees] = useState(null);
  const [chargement, setChargement] = useState(Boolean(url));
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    // Pas d'adresse (ex. aucun pays choisi) : on ne charge rien
    if (!url) {
      setDonnees(null);
      setChargement(false);
      setErreur(null);
      return;
    }

    let annule = false;
    setDonnees(null);
    setChargement(true);
    setErreur(null);

    fetch(url, options)
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
        return reponse.json();
      })
      .then((json) => {
        if (!annule) setDonnees(json);
      })
      .catch((e) => {
        if (!annule) setErreur(e.message);
      })
      .finally(() => {
        if (!annule) setChargement(false);
      });

    return () => {
      annule = true;
    };
  }, [url]);

  return { donnees, chargement, erreur };
}

export default useFetch;