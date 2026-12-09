<template>
  <FSCol>
    <FSRow
      align="center-left"
    >
      <FSButtonFile
        :readFile="false"
        @update:modelValue="onUpload"
      />
      <FSText>
        {{ $tr("ui.button-file.uploaded-file", "Uploaded file: {0}", fileName) }}
      </FSText>
    </FSRow>
    <FSRow>
      <FSButtonFileLabel
        :readFile="false"
        @update:modelValue="onUpload"
      />
      <FSButtonFileMini
        :readFile="false"
        @update:modelValue="onUpload"
      />
      <FSButtonFileIcon
        :readFile="false"
        @update:modelValue="onUpload"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import { useTranslations } from "@dative-gpi/bones-ui/composables";

export default defineComponent({
  name: "ButtonFile",
  setup() {
    const { $tr } = useTranslations();

    const file = ref<File | null>(null);

    const fileName = computed((): string => file.value?.name ?? $tr("ui.common.none", "None"));

    const onUpload = (value: File): void => {
      file.value = value;
    };

    return {
      fileName,
      onUpload
    };
  }
});
</script>
