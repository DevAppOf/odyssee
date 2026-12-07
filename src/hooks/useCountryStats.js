import useFetch from "./useFetch";

// Indicateurs de la Banque mondiale (API gratuite, sans clé)
// https://data.worldbank.org — nom de l'indicateur → clé utilisée dans l'appli
export const INDICATEURS = {
  "NY.GDP.MKTP.CD": "pib",
  "NY.GDP.PCAP.CD": "pibHabitant",
  "SP.DYN.LE00.IN": "esperanceVie",
  "IT.NET.USER.ZS": "internet",
  "SP.URB.TOTL.IN.ZS": "urbain",
  "SL.UEM.TOTL.ZS": "chomage",
  "EN.GHG.CO2.PC.CE.AR5": "co2",
};

const BASE = "https://api.worldbank.org/v2/country";

// Une seule requête par pays : tous les indicateurs, dernière valeur connue (mrnev=1)
function adresse(code) {
  if (!code) return null;
  const liste = Object.keys(INDICATEURS).join(";");
  return `${BASE}/${encodeURIComponent(code)}/indicator/${liste}?source=2&format=json&mrnev=1&per_page=50`;
}

// Réponse : [ {page…}, [ { indicator: { id }, date: "2024", value: 82.9 }, … ] ]
// Si le pays n'est pas connu de la Banque mondiale : [ { message: […] } ]
function lire(json) {
  const stats = {};
  for (const ligne of (Array.isArray(json?.[1]) ? json[1] : [])) {
    const cle = INDICATEURS[ligne.indicator?.id];
    if (cle && ligne.value != null) {
      stats[cle] = { valeur: ligne.value, annee: Number(ligne.date) };
    }
  }
  return stats;
}

// code = code à 2 lettres (FR, CI…)
function useCountryStats(code) {
  const { donnees, chargement, erreur } = useFetch(adresse(code));
  return { stats: lire(donnees), chargement, erreur };
}

export default useCountryStats;
