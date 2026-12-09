import { computed, ref } from "vue";

const host = ref<string | null>(null);

export const useAppHost = () => {
  const setAppHost = (payload: string) => {
    host.value = payload;
  };

  const ready = computed(() => host.value !== null);

  return {
    host,
    ready,
    setAppHost
  };
}