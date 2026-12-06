<template>
  <FSAutocompleteField
    :label="props.label ?? $tr('ui.common.role', 'Role')"
    :toggleSet="!props.toggleSetDisabled && toggleSet"
    :multiple="props.multiple"
    :placeholder="placeholder"
    :loading="loading"
    :items="roles"
    :modelValue="props.modelValue"
    @update:modelValue="onUpdate"
    v-bind="$attrs"
  >
    <template
      #item-prepend="{ item }"
    >
      <FSIcon
        v-if="item.icon"
      >
        {{ item.icon }}
      </FSIcon>
    </template>
    <template
      #item-append="{ item }"
    >
      <FSChip
        :color="roleTypeColor(item.type)"
        :label="roleTypeLabel(item.type)"
      />
    </template>
    <template
      #toggle-set-item="toggleSetItemProps"
    >
      <FSButton
        :prependIcon="toggleSetItemProps.item.icon"
        :variant="toggleSetItemProps.getVariant(toggleSetItemProps.item)"
        :color="toggleSetItemProps.getColor(toggleSetItemProps.item)"
        :class="toggleSetItemProps.getClass(toggleSetItemProps.item)"
        :label="toggleSetItemProps.item.label"
        @click="toggleSetItemProps.toggle(toggleSetItemProps.item)"
      >
        <template
          v-if="toggleSetItemProps.item.type"
          #append
        >
          <FSChip
            :color="roleTypeColor(toggleSetItemProps.item.type)"
            :label="roleTypeLabel(toggleSetItemProps.item.type)"
          />
        </template>
      </FSButton>
    </template>
  </FSAutocompleteField>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";

import { type RoleOrganisationFilters, type RoleOrganisationTypeFilters } from "@dative-gpi/foundation-core-domain/models";
import { useRoleOrganisations, useRoleOrganisationTypes } from "@dative-gpi/foundation-core-services/composables";
import { useAutocomplete } from "@dative-gpi/foundation-shared-components/composables";
import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui";
import { RoleType } from "@dative-gpi/foundation-shared-domain/enums";

import { roleTypeColor, roleTypeLabel } from "../../utils";

import FSAutocompleteField from "@dative-gpi/foundation-shared-components/components/fields/FSAutocompleteField.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";

export default defineComponent({
  name: "FSAutocompleteRole",
  components: {
    FSAutocompleteField,
    FSButton,
    FSChip,
    FSIcon
  },
  props: {
    roleOrganisationTypeFilters: {
      type: Object as PropType<RoleOrganisationTypeFilters | null>,
      required: false,
      default: null
    },
    roleOrganisationFilters: {
      type: Object as PropType<RoleOrganisationFilters | null>,
      required: false,
      default: null
    },
    modelValue: {
      type: [Array, String] as PropType<string[] | string | null>,
      required: false,
      default: null
    },
    type: {
      type: [Array, Number] as PropType<RoleType[] | RoleType>,
      required: false,
      default: RoleType.None
    },
    ignoreRoleOrganisationTypes: {
      type: Boolean,
      required: false,
      default: false
    },
    ignoreRoleOrganisations: {
      type: Boolean,
      required: false,
      default: false
    },
    multiple: {
      type: Boolean,
      required: false,
      default: false
    },
    toggleSetDisabled: {
      type: Boolean,
      required: false,
      default: false
    },
    label: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    }
  },
  emits: ["update", "update:modelValue", "update:type"],
  setup(props, { emit }) {
    const { getMany: getManyRoleOrganisationTypes, fetching: fetchingRoleOrganisationTypes, entities: roleOrganisationTypes } = useRoleOrganisationTypes();
    const { getMany: getManyRoleOrganisations, fetching: fetchingRoleOrganisations, entities: roleOrganisations } = useRoleOrganisations();
    const { $tr } = useTranslationsProvider();

    const roles = computed(() => {
      return roleOrganisationTypes.value.map(rot => ({
        id: rot.id,
        icon: rot.icon,
        label: rot.label,
        type: RoleType.OrganisationType
      })).concat(roleOrganisations.value.map(ro => ({
        id: ro.id,
        icon: ro.icon,
        label: ro.label,
        type: RoleType.Organisation
      })));
    });

    const loading = computed((): boolean => {
      return init.value && (fetchingRoleOrganisationTypes.value || fetchingRoleOrganisations.value);
    });

    const placeholder = computed((): string | null => {
      if (props.multiple && props.modelValue) {
        return $tr("autocomplete.role.placeholder", "{0} role(s) selected", props.modelValue.length);
      }
      return null;
    });

    const update = (value: Role[] | Role | null) => {
      if (Array.isArray(value)) {
        const newModelValue = value.map(v => v.id);
        const newType = value.map(v => v.type);
        emit("update:modelValue", newModelValue);
        emit("update:type", newType);
        emit("update", { modelValue: newModelValue, type: newType });
      }
      else {
        emit("update:modelValue", value?.id);
        emit("update:type", value?.type);
        emit("update", { modelValue: value?.id, type: value?.type });
      }
    };

    const fetch = (search: string | null) => {
      const promises = [];
      if (!props.ignoreRoleOrganisations) {
        promises.push(getManyRoleOrganisations({ ...props.roleOrganisationFilters, search: search ?? undefined }));
      }
      if (!props.ignoreRoleOrganisationTypes) {
        promises.push(getManyRoleOrganisationTypes({ ...props.roleOrganisationTypeFilters, search: search ?? undefined }));
      }
      return Promise.all(promises);
    };

    const { toggleSet, init, onUpdate } = useAutocomplete(
      roles,
      [() => props.roleOrganisationTypeFilters, () => props.roleOrganisationFilters],
      emit,
      fetch,
      update
    );

    return {
      props,
      placeholder,
      toggleSet,
      RoleType,
      loading,
      roles,
      roleTypeColor,
      roleTypeLabel,
      onUpdate
    };
  }
});

interface Role {
  id: string;
  icon: string;
  label: string;
  type: RoleType;
}
</script>