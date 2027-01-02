<template>
  <v-menu
    v-if="isMounted"
    :modelValue="props.modelValue"
    :scrollStrategy="props.scrollStrategy"
    :offset="props.offset ?? undefined"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
  >
    <template
      v-for="(_, name) in $slots"
      v-slot:[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData"
      />
    </template>
    <slot />
  </v-menu>
  <!-- `lazy`, jamais ouvert : l'activateur seul, avec de quoi ouvrir le menu, que le clic monte. -->
  <slot
    v-else
    name="activator"
    v-bind="lazyActivator"
  />
</template>

<script lang="ts">
import { defineComponent, ref, watch, type PropType } from "vue";

export default defineComponent({
  name: "FSMenu",
  // Les attributs (`location`, `closeOnContentClick`…) vont au menu, pas à l'activateur rendu seul tant qu'il n'est pas
  // monté (`lazy`).
  inheritAttrs: false,
  props: {
    modelValue: {
      type: Boolean,
      default: false
    },
    scrollStrategy: {
      type: String as PropType<"close" | "block" | "none" | "reposition">,
      default: "close"
    },
    offset: {
      type: [String, Number] as PropType<string | number | null>,
      default: "4px"
    },
    // Le menu (`v-menu` et son overlay) n'est monté qu'à sa première ouverture, par un clic sur l'activateur ou par
    // `v-model` : un menu fermé par ligne d'une liste ne coûte plus que son activateur. Le parent tient `v-model`.
    lazy: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const isMounted = ref(!props.lazy || props.modelValue);

    // Un clic sur l'activateur monte le menu et l'ouvre.
    const onLazyOpen = (): void => {
      isMounted.value = true;
      emit("update:modelValue", true);
    };

    // Ce que Vuetify donne à l'activateur d'un menu fermé : son état pour les lecteurs d'écran, et le clic qui l'ouvre.
    const lazyActivator = {
      isActive: false,
      props: {
        "aria-haspopup": "menu",
        "aria-expanded": "false",
        onClick: onLazyOpen
      }
    };

    // Ouvert par `v-model` : le menu se monte.
    watch(() => props.modelValue, (value) => {
      if (value) {
        isMounted.value = true;
      }
    });

    return {
      props,
      isMounted,
      lazyActivator
    };
  }
});
</script>
