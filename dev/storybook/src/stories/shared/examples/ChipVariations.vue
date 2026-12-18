<template>
  <FSCol
    gap="10px"
  >
    <FSText>
      {{ $tr("ui.examples.with-slots-default-button", "With slots (default & button)") }}
    </FSText>
    <FSRow
      gap="10px"
    >
      <FSChip
        :color="ColorEnum.Primary"
        :clickable="true"
      >
        <FSIcon
          size="s"
        >
          mdi-emoticon-cool-outline
        </FSIcon>
        <FSSpan
          font="text-overline"
        >
          {{ $tr("ui.examples.primary-full", "Primary, full") }}
        </FSSpan>
      </FSChip>
      <FSChip
        :color="ColorEnum.Success"
        variant="standard"
        :clickable="true"
      >
        <FSSpan
          font="text-overline"
        >
          {{ $tr("ui.examples.success-standard", "Success, standard") }}
        </FSSpan>
      </FSChip>
      <FSChip
        :color="ColorEnum.Warning"
        :clickable="true"
      >
        <FSSpan
          font="text-overline"
        >
          {{ $tr("ui.examples.warning-full", "Warning, full") }}
        </FSSpan>
      </FSChip>
      <FSChip
        :color="ColorEnum.Error"
        variant="standard"
        :clickable="true"
      >
        <FSIcon
          size="s"
        >
          mdi-thermometer
        </FSIcon>
        <FSSpan
          font="text-overline"
        >
          {{ $tr("ui.examples.error-standard", "Error, standard") }}
        </FSSpan>
      </FSChip>
      <FSChip
        :color="ColorEnum.Light"
        :clickable="true"
      >
        <FSSpan
          font="text-overline"
        >
          {{ $tr("ui.examples.light-full", "Light, full") }}
        </FSSpan>
      </FSChip>
      <FSChip
        :color="ColorEnum.Dark"
        variant="standard"
        :clickable="true"
      >
        <template
          #default="{ contentVariant }"
        >
          <FSIcon
            icon="mdi-check"
            :variant="contentVariant"
            :color="ColorEnum.Error"
            size="16"
          />
          <FSSpan
            font="text-button"
          >
            {{ $tr("ui.examples.contentvariant-slot-passage", "contentVariant slot passage") }}
          </FSSpan>
        </template>
      </FSChip>
    </FSRow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.with-props", "With props") }}
    </FSText>
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSChip
        :color="ColorEnum.Primary"
        variant="standard"
        :label="$tr('ui.examples.primary-standard', 'Primary, standard')"
        :clickable="true"
      />
      <FSChip
        :color="ColorEnum.Success"
        prependIcon="mdi-check"
        :label="$tr('ui.examples.success-full', 'Success, full')"
        :clickable="true"
      />
      <FSChip
        :color="ColorEnum.Warning"
        variant="standard"
        :label="$tr('ui.examples.warning-standard', 'Warning, standard')"
        :clickable="true"
      />
      <FSChip
        :color="ColorEnum.Error"
        :label="$tr('ui.examples.error-full', 'Error, full')"
        appendIcon="mdi-close"
        :clickable="true"
      />
      <FSChip
        :color="ColorEnum.Light"
        variant="standard"
        :label="$tr('ui.examples.light-standard', 'Light, standard')"
        :clickable="true"
      />
      <FSChip
        :color="ColorEnum.Dark"
        :label="$tr('ui.examples.dark-full', 'Dark, full')"
        :clickable="true"
      />
    </FSRow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.variants", "Variants") }}
    </FSText>
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSChip
        width="200px"
        :color="ColorEnum.Primary"
        variant="standard"
        :label="$tr('ui.examples.standard', 'standard')"
        :clickable="true"
      />
      <FSChip
        width="200px"
        :color="ColorEnum.Primary"
        variant="standard"
        :border="false"
        :label="$tr('ui.examples.standard-no-border', 'standard no border')"
        :clickable="true"
      />
      <FSChip
        width="200px"
        :color="ColorEnum.Primary"
        variant="full"
        :label="$tr('ui.examples.full-default', 'full (default)')"
        :clickable="true"
      />
      <FSChip
        width="200px"
        :color="ColorEnum.Primary"
        variant="background"
        :label="$tr('ui.examples.background', 'background')"
        :clickable="true"
      />
      <FSChip
        width="200px"
        :color="[ColorEnum.Primary, 'aqua']"
        variant="gradient"
        :label="$tr('ui.examples.gradient', 'gradient')"
        :clickable="true"
      />
      <FSChip
        width="200px"
        :color="[ColorEnum.Primary, 'aqua']"
        variant="gradient"
        :label="$tr('ui.examples.gradient-no-border', 'gradient no border')"
        :border="false"
        :clickable="true"
      />
    </FSRow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.text-align", "Text align") }}
    </FSText>
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSChip
        width="200px"
        :color="ColorEnum.Primary"
        variant="standard"
        :label="$tr('ui.examples.200px-with-long-labelllllllllllllllllllllllll', '200px with long labelllllllllllllllllllllllll')"
        :clickable="true"
      />
      <FSChip
        width="500px"
        align="center-center"
        :color="ColorEnum.Primary"
        variant="standard"
        :label="$tr('ui.examples.500px-with-align-center-center', '500px with align center-center')"
        :clickable="true"
      />
    </FSRow>
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSChip
        width="100%"
        align="center-left"
        :color="ColorEnum.Primary"
        variant="standard"
        :label="$tr('ui.examples.100-with-align-center-left', '100% with align center-left')"
        :clickable="true"
      />
      <FSChip
        width="100%"
        :color="ColorEnum.Primary"
        variant="standard"
        :label="$tr('ui.examples.100-without-align-center-left', '100% without align center-left')"
        :clickable="true"
      />
    </FSRow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.padding-and-border-color", "Padding and border color") }}
    </FSText>
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSChip
        appendIcon="mdi-close"
        padding="0 8px 0 16px"
        :color="ColorEnum.Light"
        :label="$tr('ui.examples.less-padding-next-to-the-icon', 'Less padding next to the icon')"
        :clickable="true"
      />
      <FSChip
        padding="0 8px"
        label="+2"
        :color="ColorEnum.Light"
        :clickable="false"
      />
      <FSChip
        prependIcon="mdi-close"
        padding="0 16px 0 8px"
        variant="background"
        :color="ColorEnum.Light"
        :borderColor="ColorEnum.Dark"
        :label="$tr('ui.examples.dark-border', 'Dark border')"
        :clickable="true"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ChipVariations",
  setup() {
    return {
      ColorEnum
    };
  }
});
</script>
