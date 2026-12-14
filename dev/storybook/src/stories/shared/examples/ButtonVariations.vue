<template>
  <FSCol>
    <FSRow>
      <FSButton
        :color="ColorEnum.Primary"
      >
        <template
          #prepend
        >
          <FSIcon
            size="l"
          >
            mdi-plus-circle-outline
          </FSIcon>
        </template>
        <FSSpan>
          {{ $tr("ui.common.create", "Create") }}
        </FSSpan>
      </FSButton>
      <FSButton
        :color="ColorEnum.Warning"
      >
        <FSSpan>
          {{ $tr("ui.common.enable", "Enable") }}
        </FSSpan>
      </FSButton>
      <FSButton
        :color="ColorEnum.Error"
      >
        <FSSpan>
          {{ $tr("ui.common.remove", "Remove") }}
        </FSSpan>
        <template
          #append
        >
          <FSIcon
            size="l"
          >
            mdi-minus-circle-outline
          </FSIcon>
        </template>
      </FSButton>
      <FSButton
        :color="ColorEnum.Success"
      >
        <template
          #prepend
        >
          <FSIcon
            size="l"
          >
            mdi-pencil
          </FSIcon>
        </template>
      </FSButton>
      <FSButton
        :disabled="true"
      >
        <FSSpan>
          {{ $tr("ui.common.disabled", "Disabled") }}
        </FSSpan>
      </FSButton>
    </FSRow>
    <FSRow>
      <FSButton
        prependIcon="mdi-plus-circle-outline"
        variant="full"
        :label="$tr('ui.common.create', 'Create')"
        :color="ColorEnum.Primary"
      />
      <FSButton
        variant="full"
        :label="$tr('ui.common.enable', 'Enable')"
        :color="ColorEnum.Warning"
      />
      <FSButton
        appendIcon="mdi-minus-circle-outline"
        variant="full"
        :label="$tr('ui.common.remove', 'Remove')"
        :color="ColorEnum.Error"
      />
      <FSButton
        prependIcon="mdi-pencil"
        variant="full"
        :color="ColorEnum.Success"
      />
      <FSButton
        variant="full"
        :label="$tr('ui.common.disabled', 'Disabled')"
        :disabled="true"
      />
    </FSRow>
    <FSRow>
      <FSButton
        icon="mdi-plus-circle-outline"
        variant="icon"
        :color="ColorEnum.Primary"
      />
      <FSButton
        icon="mdi-eye-off-outline"
        variant="icon"
        :color="ColorEnum.Warning"
      />
      <FSButton
        icon="mdi-minus-circle-outline"
        variant="icon"
        :color="ColorEnum.Error"
      />
      <FSButton
        icon="mdi-pencil"
        variant="icon"
        :color="ColorEnum.Success"
      />
      <FSButton
        icon="mdi-cancel"
        variant="icon"
        :disabled="true"
      />
      <FSButton
        label="+3"
        appendIcon="mdi-chevron-down"
        iconSize="16px"
        variant="icon"
      />
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "ButtonVariations",
  setup() {
    return {
      ColorEnum
    };
  }
});
</script>
