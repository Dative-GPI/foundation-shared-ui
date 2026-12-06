// Vuetify types an absent optional value as `undefined`, where the library writes `null` (CLAUDE.md: `undefined` is
// never written). This is the one place that converts: a component passes `toVuetify(props.x)` to a Vuetify prop or item
// field typed `T | undefined` (`v-menu` offset, `v-slider` model value, `v-breadcrumbs` items, `v-data-table` sort order).
export const toVuetify = <T>(value: T | null | undefined): T | undefined =>
  // eslint-disable-next-line no-restricted-syntax -- Vuetify's types take undefined for an absent value, not null.
  value ?? undefined;
