import { useState, useEffect } from "react";
import { API_OPTIONS } from "../api/countries";

export function useFetch(url) {
  const [donnees, setDonnees] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    async function charger() {
      setChargement(true);
      setErreur(null);
      try {
        const reponse = await fetch(url, API_OPTIONS);
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
        setDonnees(await reponse.json());
      } catch (e) {
        setErreur(e.message);
      } finally {
        setChargement(false);
      }
    }
    charger();
  }, [url]);

  return { donnees, chargement, erreur };
}