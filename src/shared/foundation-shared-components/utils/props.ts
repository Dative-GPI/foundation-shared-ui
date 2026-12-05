// Réutiliser les props d'un composant dans un composant qui l'enveloppe (FSNumberField autour de FSTextField…),
// sans les recopier : l'enveloppe déclare `{ ...omitProps(textFieldProps, ["modelValue"]), modelValue: … }`, puis
// transmet au composant enveloppé `pickProps(props, …)`. Une prop déclarée sort de `$attrs` : sans `pickProps`,
// `v-bind="$attrs"` ne la transmettrait plus.

// Les définitions de props `definitions`, sans celles de `keys` (que l'enveloppe redéfinit ou fixe elle-même).
export const omitProps = <D extends object, K extends keyof D>(definitions: D, keys: readonly K[]): Omit<D, K> =>
  // Object.fromEntries ne connaît pas les clés : le type est celui de `definitions` privé de `keys`.
  Object.fromEntries(Object.entries(definitions).filter(([key]) => !(keys as readonly PropertyKey[]).includes(key))) as Omit<D, K>;

// Les valeurs de `props` pour les seules props que déclare `definitions` : à transmettre au composant enveloppé.
export const pickProps = <D extends object>(props: object, definitions: D): Record<string, unknown> =>
  Object.fromEntries(Object.keys(definitions).map((key) => [key, (props as Record<string, unknown>)[key]]));
