// Réutiliser les props d'un composant dans un composant qui l'enveloppe (FSNumberField autour de FSTextField…),
// sans les recopier. Vocabulaire : `textFieldPropsDefinition`, la définition des props de FSTextField ;
// `textFieldForwardedProps = omitProps(textFieldPropsDefinition, ["modelValue"])`, la définition de celles que
// l'enveloppe déclare et transmet ; `textFieldProps = computed(() => pickProps(props, textFieldForwardedProps))`,
// leurs valeurs, liées par `v-bind="textFieldProps"`. Une prop déclarée sort de `$attrs` : sans `pickProps`,
// elle n'arriverait plus au composant enveloppé.
// Les événements, de même : `textFieldEmitsDefinition`, `textFieldForwardedEmits = omitEmits(…)`, et
// `textFieldListeners = relayEmits(emit, textFieldForwardedEmits)`, liés par `v-on="textFieldListeners"`. Un événement
// déclaré sort de `$attrs` : sans relais, le parent ne le reçoit plus.

// Les définitions de props `definitions`, sans celles de `keys` (que l'enveloppe redéfinit ou fixe elle-même).
export const omitProps = <D extends object, K extends keyof D>(definitions: D, keys: readonly K[]): Omit<D, K> =>
  // Object.fromEntries ne connaît pas les clés : le type est celui de `definitions` privé de `keys`.
  Object.fromEntries(Object.entries(definitions).filter(([key]) => !(keys as readonly PropertyKey[]).includes(key))) as Omit<D, K>;

// Les valeurs de `props` pour les seules props que déclare `definitions` : à transmettre au composant enveloppé.
export const pickProps = <D extends object>(props: object, definitions: D): Record<string, unknown> =>
  Object.fromEntries(Object.keys(definitions).map((key) => [key, (props as Record<string, unknown>)[key]]));

// Les définitions d'événements `definitions`, sans celles de `keys` (que l'enveloppe émet elle-même).
export const omitEmits = omitProps;

// Pour chaque événement de `definitions`, un écouteur qui le réémet avec les mêmes arguments : à lier au composant
// enveloppé par `v-on`. `emit` est celui de l'enveloppe, qui déclare ces mêmes événements.
// `any[]` : l'`emit` d'un composant est une intersection de signatures, une par événement déclaré ; seule une liste
// d'arguments `any` les accepte toutes.
export const relayEmits = <D extends object>(emit: (...args: any[]) => void, definitions: D): Record<string, (...args: unknown[]) => void> =>
  Object.fromEntries(Object.keys(definitions).map((event) => [event, (...args: unknown[]) => emit(event, ...args)]));
