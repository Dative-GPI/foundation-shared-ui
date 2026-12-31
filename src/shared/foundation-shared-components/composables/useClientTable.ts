import { computed, ref, watch, type Ref } from "vue";

/**
 * Ce qu'une liste donne à sa table (`FSVirtualTableUI`) quand elle charge toutes ses entités en une requête. Rend les
 * mêmes valeurs que `useServerTable` : une liste a le même template dans les deux modes.
 *
 * - `items` : les entités, toutes chargées ;
 * - `loading` : la liste attend une réponse. Vrai dès l'ouverture, avant même le départ de la requête : `fetching` seul
 *   ne le dit pas, et la table annoncerait une liste vide ;
 * - `onUpdateRange` : rien à charger au défilement.
 * @param entities les entités de `getMany`
 * @param fetching `getMany` attend une réponse
 */
export const useClientTable = <T>(entities: Ref<T[]>, fetching: Ref<boolean>) => {
  const loaded = ref(false);

  const items = computed((): (T | null)[] => entities.value);

  const loading = computed((): boolean => fetching.value || !loaded.value);

  const onUpdateRange = async (): Promise<void> => {};

  // `sync` : une réponse arrivée avant le rendu suivant remet `fetching` à sa valeur de départ, et un `watch` ordinaire
  // ne verrait aucun changement.
  watch(fetching, (isFetching) => {
    if (!isFetching) {
      loaded.value = true;
    }
  }, { flush: "sync" });

  return {
    items,
    loading,
    onUpdateRange
  };
};
