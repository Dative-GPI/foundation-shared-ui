<template>
  <div
    v-bind="rootAttrs($attrs)"
  >
    <FSButton
      
      :prependIcon="props.icon"
      :color="ColorEnum.Light"
      @click="onClick"
      v-bind="innerAttrs($attrs)"
    />
    <form>
      <!-- eslint-disable-next-line no-native-controls/no-native-controls -- Le sélecteur de fichier du navigateur, caché : le bouton l'ouvre, et la lib n'en a pas d'autre. -->
      <input
        v-show="false"
        type="file"
        ref="input"
        :accept="props.accept"
        @input="onInput"
      />
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { useFiles } from "@dative-gpi/foundation-shared-services/composables";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { innerAttrs, rootAttrs } from "@dative-gpi/foundation-shared-components/utils";

import FSButton from "../FSButton.vue";

export default defineComponent({
  name: "FSButtonFileMini",
  inheritAttrs: false,
  components: {
    FSButton
  },
  props: {
    accept: {
      type: String,
      required: false,
      default: ""
    },
    readFile: {
      type: Boolean,
      required: false,
      default: true
    },
    icon: {
      type: String,
      required: false,
      default: "mdi-upload-outline"
    }
  },
  emits: ["update:modelValue", "update:metadata"],
  setup(props, { emit }) {
    const { readFile } = useFiles();

    const input = ref<HTMLFormElement | null>(null);

    const clear = (): void => {
      if (input.value && input.value.form) {
        input.value.form.reset();
      }
    };

    const onClick = (): void => {
      if (input.value) {
        input.value.click();
      }
    }

    const onInput = async (): Promise<void> => {
      if (!input.value) {
        return;
      }
      const file = input.value.files && input.value.files[0];
      if (!file) {
        return;
      }
      emit("update:metadata", file);
      if (!props.readFile) {
        clear();
      }
      else {
        const content = await readFile(file);
        emit("update:modelValue", content);
      }
    };

    return {
      innerAttrs,
      rootAttrs,
      props,
      ColorEnum,
      input,
      onClick,
      onInput
    };
  }
});
</script>
