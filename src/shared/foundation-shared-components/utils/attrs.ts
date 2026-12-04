// Répartition des attributs non déclarés d'un composant qui enveloppe un autre composant (inheritAttrs: false),
// comme le font les champs Vuetify : la classe et le style habillent le composant entier (sa racine),
// le reste (props destinées au composant enveloppé, écouteurs) va à l'élément qui les relaie.
export const rootAttrs = (attrs: Record<string, unknown>): Record<string, unknown> => ({
  class: attrs.class,
  style: attrs.style
});

export const innerAttrs = (attrs: Record<string, unknown>): Record<string, unknown> => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
};
