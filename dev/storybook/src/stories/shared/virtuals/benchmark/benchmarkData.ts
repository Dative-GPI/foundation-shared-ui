// Données communes à toutes les variantes du benchmark : chaque bibliothèque reçoit les mêmes items,
// les mêmes colonnes et les mêmes tailles.

export type BenchmarkKind = "list" | "grid" | "wrap" | "table";

export type BenchmarkImplementation =
  | "fs-virtual"
  | "virtua"
  | "tanstack"
  | "vue-virtual-scroller"
  | "vuetify"
  | "fs-data-table"
  | "v-for";

export interface BenchmarkItem {
  id: string;
  label: string;
  large: boolean;
  [field: string]: string | boolean;
}

export interface BenchmarkColumn {
  text: string;
  value: string;
  index: number;
  hidden: boolean;
  width: number;
}

export const ROW_HEIGHT = 50;
export const LARGE_ROW_HEIGHT = 100;
export const GAP = 0;
export const CONTAINER_HEIGHT = 600;
export const TILE_WIDTH = 200;
export const TILE_HEIGHT = 120;
export const COLUMNS_COUNT = 30;
export const COLUMN_WIDTH = 150;

export const benchmarkColumns: BenchmarkColumn[] = Array.from({ length: COLUMNS_COUNT }, (_, index) => ({
  text: `Column ${index + 1}`,
  value: `field${index}`,
  index,
  hidden: false,
  width: COLUMN_WIDTH
}));

// `generation` change le contenu sans changer les clés : un rechargement des données (polling).
export const benchmarkItems = (count: number, generation = 0, withColumns = false): BenchmarkItem[] => Array.from({ length: count }, (_, index) => {
  const item: BenchmarkItem = {
    id: index.toString(),
    label: `Item ${index + 1}${generation ? ` (v${generation})` : ""}`,
    large: index % 3 === 0
  };
  if (withColumns) {
    for (const column of benchmarkColumns) {
      item[column.value] = `${column.text} ${index + 1}`;
    }
  }
  return item;
});

export const fixedHeight = (): number => ROW_HEIGHT;

export const variableHeight = (item: BenchmarkItem): number => item.large ? LARGE_ROW_HEIGHT : ROW_HEIGHT;
