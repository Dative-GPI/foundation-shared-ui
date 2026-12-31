const asString = (value: any): string => {
  if (value == null) {
    return "";
  }
  switch (typeof value) {
    case "string"  : return value;
    case "boolean" : return value ? "1" : "0";
    case "number"  :
    case "bigint"  :
    case "symbol"  :
    case "function": return value.toString();
    default        : return JSON.stringify(value);
  }
};

export const alphanumericSort = (a: any, b: any) => {
  if (a == null && b == null) {
    return 0;
  }
  if (a == null) {
    return -1;
  }
  if (b == null) {
    return 1;
  }
  a = asString(a).trim();
  b = asString(b).trim();
  return a.localeCompare(b, undefined, { numeric: true });
};
const collator = new Intl.Collator("und", { numeric: true });

/**
 * Compare deux valeurs comme la base de données trie une liste en mode serveur : le texte selon l'algorithme d'Unicode
 * (collation ICU `und-u-kn-true` de PostgreSQL, « Pompe 2 » avant « Pompe 10 »), les nombres, booléens et dates par
 * valeur, et une valeur vide après les autres, comme PostgreSQL dans un tri croissant (avant, dans un tri décroissant).
 */
export const collatedSort = (a: unknown, b: unknown): number => {
  if (a == null || b == null) {
    return (a == null ? 1 : 0) - (b == null ? 1 : 0);
  }
  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }
  if (typeof a === "boolean" && typeof b === "boolean") {
    return Number(a) - Number(b);
  }
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }
  return collator.compare(String(a), String(b));
};
