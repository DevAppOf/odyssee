import { useEffect, useState } from "react";
import { geoMercator, geoPath, geoCentroid, geoArea, geoDistance } from "d3-geo";
import { feature } from "topojson-client";
import "./CountryMap.css";

const LARGEUR = 900;
const HAUTEUR = 560;
// Zoom maximum : sinon un tout petit pays (Monaco) remplirait toute la carte
const ECHELLE_MAX = 9000;

// Le fond de carte (Natural Earth) n'est chargé que quand une fiche l'affiche
let promesseMonde = null;
const nomOuId = (f) => f.properties?.name || "";
function chargerMonde() {
  if (!promesseMonde) {
    promesseMonde = import("world-atlas/countries-50m.json").then(
      (m) => feature(m.default, m.default.objects.countries).features
    );
  }
  return promesseMonde;
}

// Pour cadrer la carte : on garde la plus grande terre du pays et les îles proches,
// sans les territoires lointains (sinon la France montre aussi la Guyane et la carte dézoome)
function partiePrincipale(forme) {
  if (forme.geometry.type !== "MultiPolygon") return forme;
  const morceaux = forme.geometry.coordinates.map((coordinates) => {
    const f = { type: "Feature", geometry: { type: "Polygon", coordinates } };
    return { f, aire: geoArea(f), centre: geoCentroid(f) };
  });
  const plusGrand = morceaux.reduce((a, b) => (b.aire > a.aire ? b : a));
  const gardes = morceaux.filter((m) => {
    const distance = geoDistance(m.centre, plusGrand.centre); // en radians (0,1 ≈ 640 km)
    return distance < 0.15 || (distance < 0.6 && m.aire > plusGrand.aire * 0.005);
  });
  return {
    type: "Feature",
    geometry: { type: "MultiPolygon", coordinates: gardes.map((m) => m.f.geometry.coordinates) },
  };
}

// Carte simplifiée : le pays en vert foncé, ses voisins nommés, la capitale marquée.
// pays = fiche de useCountry, voisins = liste de useCountry
function CountryMap({ pays, voisins }) {
  const [monde, setMonde] = useState(null);
  const [erreur, setErreur] = useState(false);

  useEffect(() => {
    let annule = false;
    chargerMonde()
      .then((pays) => !annule && setMonde(pays))
      .catch(() => !annule && setErreur(true));
    return () => {
      annule = true;
    };
  }, []);

  if (erreur) return null;
  if (!monde) {
    return <div className="carte carte--chargement" aria-hidden="true"></div>;
  }

  const forme = monde.find((f) => f.id === pays.code3num);
  if (!forme) return null;

  // Projection centrée sur le pays (évite les soucis de ligne de changement de date)
  const cadre = partiePrincipale(forme);
  const centre = geoCentroid(cadre);
  const projection = geoMercator().rotate([-centre[0], 0]);
  projection.fitExtent(
    [
      [LARGEUR * 0.22, HAUTEUR * 0.16],
      [LARGEUR * 0.78, HAUTEUR * 0.84],
    ],
    cadre
  );
  if (projection.scale() > ECHELLE_MAX) {
    projection.scale(ECHELLE_MAX);
    const [x, y] = projection(centre);
    const [tx, ty] = projection.translate();
    projection.translate([tx + LARGEUR / 2 - x, ty + HAUTEUR / 2 - y]);
  }
  const chemin = geoPath(projection);

  const codesVoisins = new Map(voisins.map((v) => [v.code3num, v.nom]));
  const dansLaCarte = ([x, y]) => x > 40 && x < LARGEUR - 40 && y > 30 && y < HAUTEUR - 30;

  // Noms des voisins, seulement s'ils tombent dans le cadre et ne sont pas minuscules
  const etiquettes = monde
    .filter((f) => codesVoisins.has(f.id))
    .map((f) => {
      const [[x0, y0], [x1, y1]] = chemin.bounds(f);
      return { id: f.id + nomOuId(f), nom: codesVoisins.get(f.id), point: chemin.centroid(f), taille: (x1 - x0) * (y1 - y0) };
    })
    .filter((e) => e.taille > 250 && dansLaCarte(e.point));

  const capitale = pays.coordonneesCapitale ? projection(pays.coordonneesCapitale) : null;
  const centreForme = chemin.centroid(cadre);

  return (
    <svg
      className="carte"
      viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`}
      role="img"
      aria-label={`Carte : ${pays.nom} et ses pays voisins`}
    >
      <rect width={LARGEUR} height={HAUTEUR} className="carte__mer" />
      {monde.map((f, i) =>
        f.id === pays.code3num ? null : (
          <path
            key={i}
            d={chemin(f) || undefined}
            className={codesVoisins.has(f.id) ? "carte__terre carte__terre--voisin" : "carte__terre"}
          />
        )
      )}
      <path d={chemin(forme) || undefined} className="carte__pays" />

      {etiquettes.map((e) => (
        <text key={e.id} x={e.point[0]} y={e.point[1]} className="carte__voisin">
          {e.nom.toUpperCase()}
        </text>
      ))}

      {dansLaCarte(centreForme) && (
        <text
          x={centreForme[0]}
          y={centreForme[1] + (capitale && Math.abs(capitale[1] - centreForme[1]) < 26 ? 30 : 0)}
          className="carte__nom"
        >
          {pays.nom.toUpperCase()}
        </text>
      )}

      {capitale && dansLaCarte(capitale) && (
        <g className="carte__capitale" transform={`translate(${capitale[0]} ${capitale[1]})`}>
          <circle r="6" />
          <text x="12" y="5">{pays.capitale}</text>
        </g>
      )}
    </svg>
  );
}

export default CountryMap;
