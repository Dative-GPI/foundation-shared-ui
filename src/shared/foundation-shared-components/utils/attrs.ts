// Répartition des attributs non déclarés d'un composant qui enveloppe un autre composant (inheritAttrs: false).
// Chacun arrive une seule fois là où il agit :
// - la classe et le style habillent le composant entier : la racine seulement, comme les champs Vuetify ;
// - un écouteur va à l'élément interne seulement, sinon l'événement qui remonte de l'un à l'autre l'appelle deux fois ;
// - les autres attributs (maxWidth, hideHeader…) restent transmis aux deux, comme sans inheritAttrs: false.
const isListener = (key: string): boolean => /^on[A-Z]/.test(key);

export const rootAttrs = (attrs: Record<string, unknown>): Record<string, unknown> =>
  Object.fromEntries(Object.entries(attrs).filter(([key]) => !isListener(key)));

export const innerAttrs = (attrs: Record<string, unknown>): Record<string, unknown> =>
  Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== "class" && key !== "style"));
