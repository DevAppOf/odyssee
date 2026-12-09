import useFetch from "./useFetch";
import photosPays from "../data/PhotosPays";

const BASE = "https://api.restcountries.com/countries/v5";
const CHAMPS = "names.common,names.translations.fra,codes.alpha_2,capitals,region,flag.url_svg";
const OPTIONS = {
  headers: { Authorization: `Bearer ${import.meta.env.VITE_RESTCOUNTRIES_KEY}` },
};

const CONTINENTS = {
  Africa: "Afrique",
  Americas: "Amériques",
  Asia: "Asie",
  Europe: "Europe",
  Oceania: "Océanie",
  Antarctic: "Antarctique",
};

function url(offset) {
  return `${BASE}?limit=100&offset=${offset}&response_fields=${CHAMPS}`;
}

function versPays(p) {
  const code = p.codes.alpha_2;
  return {
    code,
    nom: p.names?.translations?.fra?.common || p.names?.common,
    capitale: p.capitals?.[0]?.name || "—",
    continent: CONTINENTS[p.region] || p.region,
    image: photosPays[code] || p.flag?.url_svg,
  };
}

function useCountries() {
  const page1 = useFetch(url(0), OPTIONS);
  const page2 = useFetch(url(100), OPTIONS);
  const page3 = useFetch(url(200), OPTIONS);

  const chargement = page1.chargement || page2.chargement || page3.chargement;
  const erreur = page1.erreur || page2.erreur || page3.erreur;

  const tous = [page1, page2, page3].flatMap((page) => page.donnees?.data?.objects ?? []);

  const pays = tous
    .filter((p) => p.codes?.alpha_2)
    .map(versPays)
    .sort(
      (a, b) =>
        (photosPays[b.code] ? 1 : 0) - (photosPays[a.code] ? 1 : 0) ||
        a.nom.localeCompare(b.nom, "fr")
    );

  return { pays, chargement, erreur };
}

export default useCountries;