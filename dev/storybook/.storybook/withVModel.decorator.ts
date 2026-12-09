import { defineComponent, h } from "vue";

// Une story passe ses args en props : sans v-model, une valeur émise (`update:modelValue`, `update:translations`…) ne
// redescend pas, et le composant garde l'ancienne. Ce décorateur tient lieu de v-model : pour chaque event `update:x`
// que le composant déclare, la valeur émise devient l'arg `x`. Le renderer Vue rend la story avec des args réactifs :
// les modifier la met à jour tout de suite. Pas d'`updateArgs` : Storybook relancerait la `play` à chaque valeur émise ;
// le panneau Controls garde donc la valeur de départ. Les listeners de la story (`fn()` d'une `play`) reçoivent
// toujours l'event.
export const withVModel = (storyFn, context) => {
  const component = context.component;
  const emits: string[] = Array.isArray(component?.emits) ? component.emits : Object.keys(component?.emits ?? {});
  const models = emits.filter((event) => event.startsWith("update:")).map((event) => event.slice("update:".length));
  const story = storyFn();
  if (models.length === 0) {
    return story;
  }

  const listeners = Object.fromEntries(models.map((model) => [`onUpdate:${model}`, (value: unknown) => {
    context.args[model] = value;
  }]));

  return defineComponent({
    name: "WithVModel",
    inheritAttrs: false,
    setup(_, { attrs }) {
      // Les args que reçoit le décorateur passent à la story (une story à `render` les lit en props), sauf leurs
      // listeners : la story a déjà les siens, et un listener transmis une seconde fois serait appelé deux fois. Les
      // listeners du décorateur passent au composant, à côté de ceux des args.
      return () => h(story, {
        ...Object.fromEntries(Object.entries(attrs).filter(([key]) => !/^on[A-Z]/.test(key))),
        ...listeners
      });
    }
  });
};
