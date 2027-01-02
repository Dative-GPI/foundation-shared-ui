import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import { addComponentEmits, addSubcomponentsArgTypes } from "@/utils/properties";

import FSSubgroupingsChipGroup from "@dative-gpi/foundation-core-components/components/lists/subgroupings/FSSubgroupingsChipGroup.vue";
import { SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH } from "@dative-gpi/foundation-core-components/components/lists/subgroupings/subgroupingsChipGroupSize";
import FSChipGroup from "@dative-gpi/foundation-shared-components/components/FSChipGroup.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

import { SubgroupingInfos } from "@dative-gpi/foundation-core-domain/models";

import { subgroupingChipParts } from "../../utils/subgroupingChips";

const meta: Meta<typeof FSSubgroupingsChipGroup> = {
    title: "Core/Components/Lists/SubgroupingsChipGroup",
    subcomponents: { FSChipGroup },
    component: FSSubgroupingsChipGroup,
    tags: ["autodocs"],
    argTypes: {
        ...addSubcomponentsArgTypes([FSChipGroup], FSSubgroupingsChipGroup),
        ...addComponentEmits(FSSubgroupingsChipGroup)
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SUBGROUPINGS = [
    new SubgroupingInfos({
        id: "subgrouping1",
        label: "Bâtiment",
        code: "batiment",
        groupingColor: "#FF9800",
        groupingIcon: "mdi-flash",
        groupingId: "grouping1",
        groupingLabel: "Usage énergétique",
        icon: "mdi-office-building",
    }),
    new SubgroupingInfos({
        id: "subgrouping2",
        label: "Usage énergétique",
        code: "usage-energetique",
        groupingColor: "#FF9800",
        groupingIcon: "mdi-office-building",
        groupingId: "grouping1",
        groupingLabel: "Bâtiment",
        icon: "mdi-flash",
    }),
    new SubgroupingInfos({
        id: "subgrouping3",
        label: "Remontées mécaniques",
        code: "remontees-mecaniques",
        groupingColor: "#4CAF50",
        groupingIcon: "mdi-snowflake",
        groupingId: "grouping2",
        groupingLabel: "Station de ski",
        icon: "mdi-gondola",
    }),
    new SubgroupingInfos({
        id: "subgrouping4",
        label: "Parking",
        code: "parking",
        groupingColor: "#2196F3",
        groupingIcon: "mdi-car",
        groupingId: "grouping3",
        groupingLabel: "Transport",
        icon: "mdi-parking",
    }),
];

export const Multiple: Story = {
    render: (args) => ({
        components: { FSSubgroupingsChipGroup },
        setup() {
            return { args };
        },
        template: `
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `,
    }),
    args: {
        subgroupings: SUBGROUPINGS,
    },
};

export const Single: Story = {
    render: (args) => ({
        components: { FSSubgroupingsChipGroup },
        setup() {
            return { args };
        },
        template: `
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `,
    }),
    args: {
        subgroupings: [SUBGROUPINGS[0]],
    },
};

// La plus petite largeur où un groupe se lit, celle que la liste des équipements garde à sa colonne : les deux icônes et le
// début des deux libellés de la première chip, puis le nombre des autres, ici plus de neuf.
export const Narrowest: Story = {
    render: (args) => ({
        components: { FSSubgroupingsChipGroup, FSRow },
        setup() {
            return { args, SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH };
        },
        template: `
            <FSRow
                :width="SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH"
            >
                <FSSubgroupingsChipGroup
                    :subgroupings="args.subgroupings"
                />
            </FSRow>
    `,
    }),
    args: {
        subgroupings: [...SUBGROUPINGS, ...SUBGROUPINGS, ...SUBGROUPINGS],
    },
    play: async ({ canvas }) => {
        const chip = canvas.getByTitle("Usage énergétique - Bâtiment");
        const count = canvas.getByRole("button", { name: "+11" });
        const { overlap, labelWidths } = subgroupingChipParts(chip);
        await expect(overlap).toBe(false);
        for (const labelWidth of labelWidths) {
            await expect(labelWidth).toBeGreaterThanOrEqual(20);
        }
        await expect(count.getBoundingClientRect().right).toBeLessThanOrEqual(chip.parentElement!.getBoundingClientRect().right);
    },
};
