import { useState, useEffect } from "react";

const CLE_UNSPLASH = import.meta.env.VITE_UNSPLASH_KEY;
const CLE_PIXABAY = import.meta.env.VITE_PIXABAY_KEY;

// Pixabay demande de ne garder les liens que 24 h : on les garde 20 h
const DUREE = 20 * 60 * 60 * 1000;

// Enlève les accents et met en minuscules, pour comparer "Sénégal" et "senegal"
function normaliser(texte) {
  return (texte || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

async function depuisUnsplash(requete, nom) {
  if (!CLE_UNSPLASH) return null;
  try {
    const url =
      "https://api.unsplash.com/search/photos?per_page=10&orientation=squarish&query=" +
      encodeURIComponent(requete);
    const r = await fetch(url, {
      headers: { Authorization: "Client-ID " + CLE_UNSPLASH },
    });
    if (!r.ok) throw new Error("Unsplash " + r.status);
    const data = await r.json();
    const cherche = normaliser(nom);
    const bonne = (data.results || []).find((p) =>
      normaliser(
        [p.alt_description, p.description, ...(p.tags || []).map((t) => t.title)].join(" ")
      ).includes(cherche)
    );
    return bonne?.urls?.regular || null;
  } catch (e) {
    console.warn("Unsplash :", e.message);
    return null;
  }
}

async function depuisPixabay(requete, nom) {
  if (!CLE_PIXABAY) return null;
  try {
    const url =
      "https://pixabay.com/api/?key=" +
      CLE_PIXABAY +
      "&image_type=photo&orientation=horizontal&safesearch=true&per_page=20&lang=fr&q=" +
      encodeURIComponent(requete);
    const r = await fetch(url);
    if (!r.ok) throw new Error("Pixabay " + r.status);
    const data = await r.json();
    const cherche = normaliser(nom);
    const bonne = (data.hits || []).find((h) => normaliser(h.tags).includes(cherche));
    return bonne?.largeImageURL || null;
  } catch (e) {
    console.warn("Pixabay :", e.message);
    return null;
  }
}

async function trouverPhoto(nom) {
  for (const requete of [nom + " paysage", nom]) {
    const lien =
      (await depuisUnsplash(requete, nom)) || (await depuisPixabay(requete, nom));
    if (lien) return lien;
  }
  return null;
}

function lireCache(code) {
  try {
    const brut = localStorage.getItem("photo-" + code);
    if (!brut) return undefined;
    const { lien, t } = JSON.parse(brut);
    if (Date.now() - t > DUREE) return undefined;
    return lien; // peut être null = "déjà cherché, rien trouvé"
  } catch {
    return undefined;
  }
}

function ecrireCache(code, lien) {
  try {
    localStorage.setItem(
      "photo-" + code,
      JSON.stringify({ lien, t: Date.now() })
    );
  } catch {}
}

function useCountryPhoto(nom, code) {
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    setPhoto(null);
    if (!CLE_UNSPLASH && !CLE_PIXABAY) {
      console.log("Aucune clé de photos (Unsplash / Pixabay) dans .env");
      return;
    }

    const enCache = lireCache(code);
    if (enCache !== undefined) {
      setPhoto(enCache);
      return;
    }

    let annule = false;
    trouverPhoto(nom).then((lien) => {
      if (annule) return;
      ecrireCache(code, lien);
      setPhoto(lien);
    });

    return () => {
      annule = true;
    };
  }, [nom, code]);

  return photo;
}

export default useCountryPhoto;