import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import useCountries from "../hooks/useCountries";
import useCountry from "../hooks/useCountry";
import useFavorites from "../hooks/useFavorites";
import useCountryStats from "../hooks/useCountryStats";
import * as format from "../utils/format";
import "./ComparePage.css";

function ComparePage() {
  // Les deux pays sont dans l'adresse : /comparer?a=FR&b=CI (on peut partager le lien)
  const [params, setParams] = useSearchParams();
  const codeA = (params.get("a") || "").toUpperCase();
  const codeB = (params.get("b") || "").toUpperCase();

  const { pays: liste, chargement: chargementListe } = useCountries();
  const { favoris } = useFavorites();
  const a = useCountry(codeA);
  const b = useCountry(codeB);

  useEffect(() => {
    document.title =
      a.pays && b.pays ? `${a.pays.nom} ou ${b.pays.nom} · Odyssée` : "Comparer · Odyssée";
    return () => {
      document.title = "Odyssée";
    };
  }, [a.pays, b.pays]);

  function choisir(cote, code) {
    const suivants = new URLSearchParams(params);
    if (code) suivants.set(cote, code);
    else suivants.delete(cote);
    setParams(suivants, { replace: true });
  }

  function inverser() {
    const suivants = new URLSearchParams();
    if (codeB) suivants.set("a", codeB);
    if (codeA) suivants.set("b", codeA);
    setParams(suivants, { replace: true });
  }

  // Liste des pays pour les menus déroulants (sans doublon, triée)
  const tous = [...new Map(liste.map((p) => [p.code, p])).values()].sort((x, y) =>
    x.nom.localeCompare(y.nom, "fr")
  );
  const nombreChoisis = [codeA, codeB].filter(Boolean).length;
  const prets = a.pays && b.pays && codeA !== codeB;

  return (
    <div className="comparer">
      <nav className="comparer-ariane" aria-label="Fil d’Ariane">
        <Link to="/pays">Destinations</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Comparer des pays</span>
      </nav>

      <header className="comparer-entete">
        <h1>Comparer les pays</h1>
        <div>
          <p className="comparer-accroche">Deux pays. De nouvelles perspectives.</p>
          <p className="comparer-intro">
            Croisez les repères essentiels et visualisez ce qui les distingue — ou les rapproche.
          </p>
        </div>
      </header>

      <section className="comparer-choix" aria-label="Choisir les pays à comparer">
        <div className="comparer-choix__entete">
          <p>01 · Choisir les pays à comparer</p>
          <p>
            {nombreChoisis} {nombreChoisis > 1 ? "pays sélectionnés" : "pays sélectionné"}
          </p>
        </div>
        <div className="comparer-choix__champs">
          <ChoixPays
            id="pays-a"
            etiquette="Pays 01"
            valeur={codeA}
            autre={codeB}
            drapeau={a.pays?.drapeau}
            tous={tous}
            favoris={favoris}
            chargement={chargementListe}
            onChange={(code) => choisir("a", code)}
          />
          <button
            type="button"
            className="comparer-vs"
            onClick={inverser}
            disabled={!codeA && !codeB}
            title="Inverser les deux pays"
            aria-label="Inverser les deux pays"
          >
            VS
          </button>
          <ChoixPays
            id="pays-b"
            etiquette="Pays 02"
            valeur={codeB}
            autre={codeA}
            drapeau={b.pays?.drapeau}
            tous={tous}
            favoris={favoris}
            chargement={chargementListe}
            onChange={(code) => choisir("b", code)}
          />
        </div>
      </section>

      {(!codeA || !codeB) && (
        <p className="comparer-message">
          {nombreChoisis === 1
            ? "Plus qu’un pays à choisir pour lancer la comparaison."
            : "Choisissez deux pays pour lancer la comparaison."}
        </p>
      )}

      {codeA && codeB && codeA === codeB && (
        <p className="comparer-message">C’est le même pays des deux côtés : choisissez-en un autre.</p>
      )}

      {(a.chargement || b.chargement) && (
        <p className="comparer-message" role="status">Chargement des pays…</p>
      )}

      {(a.erreur || b.erreur) && (
        <p className="comparer-message comparer-message--erreur">
          Impossible de charger un des pays. Réessayez dans un instant.
        </p>
      )}

      {(a.introuvable || b.introuvable) && (
        <p className="comparer-message comparer-message--erreur">
          Le code « {a.introuvable ? codeA : codeB} » ne correspond à aucun pays.
        </p>
      )}

      {prets && <Comparaison a={a.pays} b={b.pays} />}
    </div>
  );
}

function ChoixPays({ id, etiquette, valeur, autre, drapeau, tous, favoris, chargement, onChange }) {
  const favorisDispo = favoris.filter((f) => f.code !== autre);
  // Si le pays de l'adresse n'est pas (encore) dans la liste, on l'ajoute pour que le menu l'affiche
  const absent =
    valeur && !tous.some((p) => p.code === valeur) && !favorisDispo.some((p) => p.code === valeur);

  return (
    <div className="comparer-select">
      <label htmlFor={id}>{etiquette}</label>
      <div className="comparer-select__champ">
        <select id={id} value={valeur} onChange={(e) => onChange(e.target.value)}>
          <option value="">{chargement ? "Chargement des pays…" : "Choisir un pays"}</option>
          {absent && <option value={valeur}>{valeur}</option>}
          {favorisDispo.length > 0 && (
            <optgroup label="Vos favoris">
              {favorisDispo.map((p) => (
                <option key={p.code} value={p.code}>♥ {p.nom}</option>
              ))}
            </optgroup>
          )}
          <optgroup label="Tous les pays">
            {tous
              .filter((p) => p.code !== autre)
              .map((p) => (
                <option key={p.code} value={p.code}>{p.nom}</option>
              ))}
          </optgroup>
        </select>
        {valeur && drapeau && <img src={drapeau} alt="" className="comparer-select__drapeau" />}
      </div>
    </div>
  );
}

const enCommun = (x, y) => x.filter((v) => y.includes(v));

function Comparaison({ a, b }) {
  const languesCommunes = enCommun(a.langues, b.langues);
  const monnaiesCommunes = enCommun(a.monnaies.map((m) => m.code), b.monnaies.map((m) => m.code));

  const lignes = [
    { titre: "Continent", a: a.continent, b: b.continent, commun: a.continent === b.continent && "Même continent" },
    { titre: "Capitale", a: a.capitale, b: b.capitale },
    {
      titre: "Monnaie",
      a: format.liste(a.monnaies.map((m) => m.nom)),
      b: format.liste(b.monnaies.map((m) => m.nom)),
      commun: monnaiesCommunes.length > 0 && "Monnaie commune",
    },
    {
      titre: a.langues.length > 1 || b.langues.length > 1 ? "Langues officielles" : "Langue officielle",
      a: format.liste(a.langues.slice(0, 3)),
      b: format.liste(b.langues.slice(0, 3)),
      commun: languesCommunes.length > 0 && (languesCommunes.length > 1 ? "Langues communes" : "Langue commune"),
    },
    { titre: "Population", a: environ(a.population), b: environ(b.population) },
  ];

  return (
    <>
      <section className="comparer-bloc" aria-labelledby="titre-cote">
        <div className="comparer-bloc__entete">
          <h2 id="titre-cote">Les informations, côte à côte</h2>
          <p>{lignes.length} repères essentiels</p>
        </div>

        <table className="comparer-tableau">
          <thead>
            <tr>
              <th scope="col">Informations</th>
              <th scope="col"><Pays pays={a} /></th>
              <th scope="col"><Pays pays={b} /></th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((l) => (
              <tr key={l.titre} className={l.commun ? "comparer-tableau__commun" : undefined}>
                <th scope="row">{l.titre}</th>
                <td>{l.a}</td>
                <td>
                  <span>{l.b}</span>
                  {l.commun && <span className="comparer-tableau__tag">{l.commun}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="comparer-note">
          Populations arrondies : valeurs de référence fournies par REST Countries.
        </p>
      </section>

      <section className="comparer-bloc" aria-labelledby="titre-perspective">
        <div className="comparer-bloc__entete">
          <h2 id="titre-perspective">Les différences en perspective</h2>
          <p>Population</p>
        </div>
        <div className="comparer-graphiques">
          <Habitants a={a} b={b} />
          <Reunies a={a} b={b} />
        </div>
      </section>

      <Indicateurs a={a} b={b} />
    </>
  );
}

function Pays({ pays }) {
  return (
    <Link to={`/pays/${pays.code.toLowerCase()}`} className="comparer-pays">
      {pays.drapeau && <img src={pays.drapeau} alt="" />}
      <span>{pays.nom}</span>
    </Link>
  );
}

// 68 373 433 → "~68 M"
function environ(n) {
  return n ? `~${format.nombreCourt(n)}` : "—";
}

// Une valeur "ronde" juste au-dessus du maximum, pour l'axe du graphique
function maximumRond(valeur) {
  const puissance = 10 ** Math.floor(Math.log10(valeur));
  const pas = [1, 2, 2.5, 4, 5, 8, 10].find((p) => p * puissance >= valeur) ?? 10;
  return pas * puissance;
}

function Habitants({ a, b }) {
  const max = Math.max(a.population || 0, b.population || 0);
  if (!max) return null;
  const enMillions = max >= 1_000_000;
  const unite = enMillions ? 1_000_000 : 1_000;
  const borne = maximumRond(max / unite);
  const graduations = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(borne * t * 10) / 10);

  return (
    <figure className="comparer-carte">
      <h3>Combien d’habitants ?</h3>
      <p className="comparer-carte__sous-titre">
        Population estimée, en {enMillions ? "millions" : "milliers"}
      </p>
      <div className="habitants">
        {[a, b].map((p, i) => (
          <div key={p.code} className="habitants__ligne">
            <span className="habitants__nom">{p.nom}</span>
            <span className="habitants__piste">
              <span
                className={`habitants__barre habitants__barre--${i === 0 ? "a" : "b"}`}
                style={{ width: `${((p.population || 0) / unite / borne) * 100}%` }}
              ></span>
              <span className="habitants__valeur">{environ(p.population)}</span>
            </span>
          </div>
        ))}
        <div className="habitants__axe" aria-hidden="true">
          {graduations.map((g) => (
            <span key={g}>{g.toLocaleString("fr-FR")}</span>
          ))}
        </div>
      </div>
      <figcaption className="comparer-note">Valeurs arrondies pour les deux pays.</figcaption>
    </figure>
  );
}

function Reunies({ a, b }) {
  const total = (a.population || 0) + (b.population || 0);
  if (!total) return null;
  const partA = Math.round(((a.population || 0) / total) * 100);
  const partB = 100 - partA;
  const [grand, petit] = (a.population || 0) >= (b.population || 0) ? [a, b] : [b, a];
  const ecart = (grand.population || 0) - (petit.population || 0);

  return (
    <figure className="comparer-carte comparer-carte--sombre">
      <h3>Deux populations réunies</h3>
      <p className="comparer-carte__sous-titre">
        Part de chaque pays dans le total comparé ({environ(total)})
      </p>
      <div className="reunies__parts">
        <span className="reunies__part reunies__part--a">{partA} %</span>
        <span className="reunies__part reunies__part--b">{partB} %</span>
      </div>
      <div className="reunies__barre" role="img" aria-label={`${a.nom} ${partA} %, ${b.nom} ${partB} %`}>
        <span className="reunies__morceau reunies__morceau--a" style={{ width: `${partA}%` }}></span>
        <span className="reunies__morceau reunies__morceau--b" style={{ width: `${partB}%` }}></span>
      </div>
      <ul className="reunies__legende">
        <li className="reunies__legende--a">{a.nom}</li>
        <li className="reunies__legende--b">{b.nom}</li>
      </ul>
      <p className="reunies__ecart">
        <strong>{environ(ecart)}</strong>
        <span>d’habitants de plus pour {grand.nom}</span>
      </p>
    </figure>
  );
}

// ---------- Économie et vie quotidienne ----------
const entier = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const virgule = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// 3 366 315 927 447 → "3 366 Md $" ; 650 000 000 → "650 M $"
function dollars(n) {
  if (n >= 1e9) return `${entier.format(n / 1e9)} Md $`;
  if (n >= 1e6) return `${entier.format(n / 1e6)} M $`;
  return `${entier.format(n)} $`;
}

// Chaque ligne : où trouver la valeur, comment l'écrire, et une courte explication
const LIGNES_INDICATEURS = [
  { cle: "pib", titre: "PIB", aide: "Richesse produite en un an", ecrire: dollars },
  { cle: "pibHabitant", titre: "PIB par habitant", aide: "Le PIB divisé par la population", ecrire: (n) => `${entier.format(n)} $` },
  { cle: "esperanceVie", titre: "Espérance de vie", aide: "À la naissance", ecrire: (n) => `${virgule.format(n)} ans` },
  { cle: "internet", titre: "Accès à Internet", aide: "Part de la population", ecrire: (n) => `${virgule.format(n)} %` },
  { cle: "urbain", titre: "Population urbaine", aide: "Part vivant en ville", ecrire: (n) => `${virgule.format(n)} %` },
  { cle: "chomage", titre: "Chômage", aide: "Part des actifs sans emploi", ecrire: (n) => `${virgule.format(n)} %` },
  { cle: "co2", titre: "CO₂ par habitant", aide: "Tonnes émises par an", ecrire: (n) => `${virgule.format(n)} t` },
  { cle: "superficie", titre: "Superficie", aide: "Terres et eaux intérieures", ecrire: format.superficie },
  { cle: "densite", titre: "Densité", aide: "Habitants au km²", ecrire: format.densite },
  { cle: "gini", titre: "Inégalités (Gini)", aide: "0 = égalité parfaite, 100 = maximum", ecrire: (n) => virgule.format(n) },
];

// Rassemble les chiffres de la Banque mondiale et ceux de REST Countries
function chiffres(pays, stats) {
  return {
    ...stats,
    superficie: pays.superficie ? { valeur: pays.superficie } : undefined,
    densite: pays.densite ? { valeur: pays.densite } : undefined,
    gini: pays.gini || undefined,
  };
}

function Indicateurs({ a, b }) {
  const statsA = useCountryStats(a.code);
  const statsB = useCountryStats(b.code);
  const chargement = statsA.chargement || statsB.chargement;

  const ca = chiffres(a, statsA.stats);
  const cb = chiffres(b, statsB.stats);
  const lignes = LIGNES_INDICATEURS.filter((l) => ca[l.cle] || cb[l.cle]);

  const annees = [ca, cb].flatMap((c) => Object.values(c).map((v) => v?.annee)).filter(Boolean);
  const debut = Math.min(...annees);
  const fin = Math.max(...annees);
  const periode = annees.length === 0 ? null : debut === fin ? `${fin}` : `${debut}–${fin}`;

  return (
    <section className="comparer-bloc" aria-labelledby="titre-indicateurs">
      <div className="comparer-bloc__entete">
        <h2 id="titre-indicateurs">L’économie et la vie quotidienne</h2>
        <p>{chargement ? "Chargement…" : `${lignes.length} indicateurs`}</p>
      </div>

      {chargement ? (
        <p className="comparer-message" role="status">Chargement des indicateurs…</p>
      ) : (
        <table className="comparer-tableau comparer-indicateurs">
          <thead>
            <tr>
              <th scope="col">Indicateurs</th>
              <th scope="col"><Pays pays={a} /></th>
              <th scope="col"><Pays pays={b} /></th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((l) => {
              const va = ca[l.cle]?.valeur;
              const vb = cb[l.cle]?.valeur;
              const max = Math.max(va ?? 0, vb ?? 0);
              return (
                <tr key={l.cle}>
                  <th scope="row">
                    <span className="indicateur__titre">{l.titre}</span>
                    <span className="indicateur__aide">{l.aide}</span>
                  </th>
                  <Valeur valeur={va} max={max} ecrire={l.ecrire} cote="a" />
                  <Valeur valeur={vb} max={max} ecrire={l.ecrire} cote="b" />
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      <p className="comparer-note">
        Sources : Banque mondiale{periode ? ` (dernières valeurs connues, ${periode})` : ""} et REST
        Countries. Montants en dollars américains courants.
      </p>
    </section>
  );
}

function Valeur({ valeur, max, ecrire, cote }) {
  if (valeur == null) {
    return <td className="indicateur__vide">Non disponible</td>;
  }
  return (
    <td>
      <span className="indicateur__valeur">{ecrire(valeur)}</span>
      <span className="indicateur__piste" aria-hidden="true">
        <span
          className={`indicateur__barre habitants__barre--${cote}`}
          style={{ width: `${max ? Math.max((valeur / max) * 100, 2) : 0}%` }}
        ></span>
      </span>
    </td>
  );
}

export default ComparePage;
