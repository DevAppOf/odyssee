import useFetch from "./useFetch";

const BASE = "https://api.restcountries.com/countries/v5";
const OPTIONS = {
  headers: { Authorization: `Bearer ${import.meta.env.VITE_RESTCOUNTRIES_KEY}` },
};

// On ne demande à l'API que les champs affichés sur la fiche
const CHAMPS = [
  "names.common",
  "names.official",
  "names.translations.fra",
  "codes.alpha_2",
  "codes.alpha_3",
  "codes.ccn3",
  "coordinates",
  "capitals",
  "region",
  "subregion",
  "population",
  "area.kilometers",
  "languages",
  "currencies",
  "timezones",
  "calling_codes",
  "tlds",
  "cars.driving_side",
  "demonyms.fra",
  "landlocked",
  "flag.url_svg",
  "flag.colors.palette",
  "links",
  "memberships.eu",
  "memberships.un",
  "date.start_of_week",
  "economy.gini_coefficient",
].join(",");

const CHAMPS_VOISINS = "names.common,names.translations.fra,codes.alpha_2,codes.ccn3,flag.url_svg";

const CONTINENTS = {
  Africa: "Afrique",
  Americas: "Amériques",
  Asia: "Asie",
  Europe: "Europe",
  Oceania: "Océanie",
  Antarctic: "Antarctique",
};

const SOUS_REGIONS = {
  "North America": "Amérique du Nord",
  "Northern America": "Amérique du Nord",
  "Central America": "Amérique centrale",
  "South America": "Amérique du Sud",
  Caribbean: "Caraïbes",
  "Northern Europe": "Europe du Nord",
  "Western Europe": "Europe de l’Ouest",
  "Southern Europe": "Europe du Sud",
  "Eastern Europe": "Europe de l’Est",
  "Central Europe": "Europe centrale",
  "Southeast Europe": "Europe du Sud-Est",
  "Northern Africa": "Afrique du Nord",
  "Western Africa": "Afrique de l’Ouest",
  "Middle Africa": "Afrique centrale",
  "Eastern Africa": "Afrique de l’Est",
  "Southern Africa": "Afrique australe",
  "Western Asia": "Asie de l’Ouest",
  "Central Asia": "Asie centrale",
  "Southern Asia": "Asie du Sud",
  "Eastern Asia": "Asie de l’Est",
  "South-Eastern Asia": "Asie du Sud-Est",
  "Australia and New Zealand": "Australie et Nouvelle-Zélande",
  Melanesia: "Mélanésie",
  Micronesia: "Micronésie",
  Polynesia: "Polynésie",
};

const JOURS = {
  monday: "lundi",
  tuesday: "mardi",
  wednesday: "mercredi",
  thursday: "jeudi",
  friday: "vendredi",
  saturday: "samedi",
  sunday: "dimanche",
};

// Le navigateur sait traduire les codes de langue, de monnaie et de pays en français
const nomLangue = new Intl.DisplayNames(["fr"], { type: "language" });
const nomMonnaie = new Intl.DisplayNames(["fr"], { type: "currency" });
const nomPays = new Intl.DisplayNames(["fr"], { type: "region" });

function traduire(traducteur, code, secours) {
  try {
    return (code && traducteur.of(code)) || secours;
  } catch {
    return secours;
  }
}

function majuscule(texte) {
  return texte ? texte[0].toUpperCase() + texte.slice(1) : texte;
}

function nomFrancais(p) {
  return (
    p.names?.translations?.fra?.common ||
    traduire(nomPays, p.codes?.alpha_2, null) ||
    p.names?.common
  );
}

// Transforme la réponse de l'API en un objet simple, en français
export function versFiche(p) {
  const population = p.population ?? null;
  const superficie = p.area?.kilometers ?? null;
  const capitales = (p.capitals ?? []).map((c) => c.name);
  const capitale = p.capitals?.[0]?.coordinates;

  return {
    code: p.codes?.alpha_2,
    code3: p.codes?.alpha_3,
    // Code numérique (ex. "250"), le même que celui du fond de carte
    code3num: p.codes?.ccn3 || null,
    // [longitude, latitude], dans l'ordre attendu par la carte
    coordonnees:
      p.coordinates?.lng != null ? [p.coordinates.lng, p.coordinates.lat] : null,
    coordonneesCapitale: capitale?.lng != null ? [capitale.lng, capitale.lat] : null,
    nom: nomFrancais(p),
    nomOfficiel: p.names?.translations?.fra?.official || p.names?.official,
    capitale: capitales[0] || "—",
    capitales,
    continent: CONTINENTS[p.region] || p.region || "—",
    sousRegion: SOUS_REGIONS[p.subregion] || p.subregion || null,
    population,
    superficie,
    densite: population && superficie ? population / superficie : null,
    langues: (p.languages ?? []).map((l) =>
      majuscule(traduire(nomLangue, l.iso639_1 || l.bcp47, l.name))
    ),
    monnaies: (p.currencies ?? []).map((m) => ({
      code: m.code,
      nom: majuscule(traduire(nomMonnaie, m.code, m.name)),
      symbole: m.symbol,
    })),
    fuseaux: p.timezones ?? [],
    indicatifs: (p.calling_codes ?? []).map((c) => "+" + c),
    domaines: p.tlds ?? [],
    conduite:
      p.cars?.driving_side === "left"
        ? "À gauche"
        : p.cars?.driving_side === "right"
          ? "À droite"
          : "—",
    habitants: p.demonyms?.fra?.m || null,
    enclave: p.landlocked ?? null,
    debutSemaine: JOURS[p.date?.start_of_week] || null,
    drapeau: p.flag?.url_svg || null,
    couleurs: (p.flag?.colors?.palette ?? [])
      .filter((c) => c.proportion > 0.05)
      .sort((a, b) => b.proportion - a.proportion)
      .map((c) => c.hex),
    liens: {
      wikipedia: p.links?.wikipedia || null,
      carte: p.links?.google_maps || p.links?.open_street_maps || null,
      officiel: p.links?.official || null,
    },
    ue: p.memberships?.eu ?? false,
    onu: p.memberships?.un ?? false,
    gini: dernierGini(p.economy?.gini_coefficient),
  };
}

// { "2022": 31.2, "2023": 31.8 } → { valeur: 31.8, annee: 2023 }
function dernierGini(parAnnee) {
  const annees = Object.keys(parAnnee || {}).sort();
  if (annees.length === 0) return null;
  const annee = annees.at(-1);
  return { valeur: parAnnee[annee], annee: Number(annee) };
}

function versVoisin(p) {
  return {
    code: p.codes?.alpha_2,
    code3num: p.codes?.ccn3 || null,
    nom: nomFrancais(p),
    drapeau: p.flag?.url_svg || null,
  };
}

// Récupère la fiche d'un pays (code ISO à 2 lettres, ex. "JP") et ses pays voisins.
// Si code est vide, rien n'est chargé.
function useCountry(code) {
  const url = code
    ? `${BASE}/codes.alpha_2/${encodeURIComponent(code)}?response_fields=${CHAMPS}`
    : null;
  const { donnees, chargement, erreur } = useFetch(url, OPTIONS);

  const brut = donnees?.data?.objects?.[0];
  const pays = brut ? versFiche(brut) : null;

  // Deuxième requête : les pays qui ont une frontière avec celui-ci
  const urlVoisins = pays?.code3
    ? `${BASE}/borders/${pays.code3}?limit=30&response_fields=${CHAMPS_VOISINS}`
    : null;
  const voisins = useFetch(urlVoisins, OPTIONS);

  // L'API répond 404, ou une liste vide, quand aucun pays ne correspond au code
  const introuvable =
    erreur === "Erreur 404" || (!chargement && !erreur && donnees !== null && !brut);

  return {
    pays,
    introuvable,
    chargement,
    erreur: introuvable ? null : erreur,
    voisins: (voisins.donnees?.data?.objects ?? [])
      .filter((v) => v.codes?.alpha_2 && v.codes.alpha_2 !== pays?.code)
      .map(versVoisin)
      .sort((a, b) => a.nom.localeCompare(b.nom, "fr")),
  };
}

export default useCountry;
