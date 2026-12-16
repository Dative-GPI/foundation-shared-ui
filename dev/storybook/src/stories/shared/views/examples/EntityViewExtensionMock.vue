<template>
  <FSEntityView
    :title="$tr('ui.examples.extension', 'Extension')"
    :subtitle="$tr('ui.examples.subtitle-extttttttttt', 'subtitle extttttttttt')"
    :description="$tr('ui.examples.description-d-une-extension-lorem-ipsum', 'Description d\'une extension Lorem Ipsum en maquettes.')"
    imageId="1"
    :imageCover="true"
    icon="mdi-chemical-weapon"
    :color="ColorEnum.Primary"
    :breadcrumbs="breadcrumbs"
  >
    <template
      #toolbar
    >
      <FSButtonEdit />
      <FSButtonRemove />
    </template>
    <template
      #image="{ actualImageSize }"
    >
      <FSImage
        imageId="1"
        :cover="true"
        :height="actualImageSize"
        :width="actualImageSize"
      />
    </template>
    <FSCol
      gap="32px"
    >
      <template
        v-for="n in 5"
        :key="n"
      >
        <FSCol
          gap="16px"
        >
          <FSLoader
            variant="text-h3"
          />
          <FSCol>
            <FSLoader
              v-for="j in 4"
              :key="j"
              variant="text-body"
            />
          </FSCol>
        </FSCol>
      </template>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "EntityViewExtensionMock",
  setup() {
    const breadcrumbs = [
      { title: "Lorem", to: "/" },
      { title: "MIZAR CDC", disabled: true }
    ];

    return {
      ColorEnum,
      breadcrumbs
    };
  }
});
</script>
