const entier = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
const compact = new Intl.NumberFormat("fr-FR", { notation: "compact", maximumFractionDigits: 1 });

// 125681593 → "125 681 593"
export function nombre(n) {
  return n == null ? "—" : entier.format(n);
}

// 125681593 → "125,7 M"
export function nombreCourt(n) {
  return n == null ? "—" : compact.format(n);
}

export function superficie(km2) {
  return km2 == null ? "—" : `${entier.format(km2)} km²`;
}

export function densite(hab) {
  if (hab == null) return "—";
  return `${hab < 10 ? decimal.format(hab) : entier.format(hab)} hab./km²`;
}

// ["Anglais", "Français"] → "Anglais, Français"
export function liste(valeurs) {
  return valeurs && valeurs.length > 0 ? valeurs.join(", ") : "—";
}

// Les fuseaux horaires peuvent être très nombreux (France : 13), on résume
export function fuseaux(liste) {
  if (!liste || liste.length === 0) return "—";
  if (liste.length <= 2) return liste.join(", ");
  return `${liste.length} fuseaux (${liste[0]} → ${liste[liste.length - 1]})`;
}

// "UTC+01:00" → "UTC+1", "UTC+05:30" → "UTC+5:30", "UTC" → "UTC"
export function utc(fuseau) {
  return (fuseau || "").replace(/([+-])0?(\d+):00$/, "$1$2").replace(/([+-])0(\d)/, "$1$2");
}

// ["UTC+01:00"] → "UTC+1" ; 2 fuseaux → "UTC+1 / UTC+2" ; plus → "13 fuseaux"
export function fuseauCourt(liste) {
  if (!liste || liste.length === 0) return "—";
  if (liste.length <= 2) return liste.map(utc).join(" / ");
  return `${liste.length} fuseaux`;
}
