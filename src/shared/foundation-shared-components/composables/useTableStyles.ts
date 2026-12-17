import { computed, type StyleValue } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import { useBreakpoints } from "./useBreakpoints";
import { useColors } from "./useColors";

/**
 * Les variables de style d'une table virtuelle (`FSVirtualTableUI`) et de ses menus, posées une fois sur leur racine :
 * couleurs du thème et polices. Les cellules en héritent, sans style ni composant par cellule.
 */
export const useTableStyles = () => {
  const { getColors } = useColors();
  const { fontStyles } = useBreakpoints();

  const backgrounds = getColors(ColorEnum.Background);
  const lights = getColors(ColorEnum.Light);
  const darks = getColors(ColorEnum.Dark);
  const primaries = getColors(ColorEnum.Primary);

  const tableStyles = computed((): StyleValue => ({
    ...fontStyles.value,
    "--fs-virtual-table-background-color": backgrounds.base,
    "--fs-virtual-table-border-color": lights.base,
    "--fs-virtual-table-strong-border-color": lights.dark,
    "--fs-virtual-table-text-color": darks.dark,
    "--fs-virtual-table-secondary-text-color": darks.soft,
    "--fs-virtual-table-primary-color": primaries.base,
    "--fs-virtual-table-primary-light-color": primaries.light
  }));

  return {
    tableStyles
  };
};
