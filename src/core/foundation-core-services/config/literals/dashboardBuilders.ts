/**
 * `customType` of the chatbot event carrying a generated dashboard: rendered through the
 * `#custom-dashboard-ready` slot of `FSChatBot`, with the whole `content` (label + dashboard) as `payload`.
 */
export const DASHBOARD_READY = "dashboard-ready";

/**
 * After this delay without any event, the engine is considered unresponsive and control
 * is given back to the user. Only the display is unlocked: the turn may still be running
 * on the back end.
 */
export const INACTIVITY_TIMEOUT_MS = 60_000;

/**
 * Default labels of the engine tools, shown while the AI is working.
 * Key = the tool `TOOL_NAME` on the back end; the translation key is
 * `page.analysis.tool.{kebab-case-name}`.
 */
export const TOOL_LABELS: Record<string, string> = {
  "explore_population": "Exploring your devices",
  "search_population": "Searching for devices",
  "select_population": "Selecting devices",
  "create_entity_preset": "Creating a device filter",
  "create_date_preset": "Creating a period filter",
  "remove_preset": "Removing a filter",
  "resolve_period": "Resolving the period",
  "resolve_charts": "Looking for matching charts",
  "get_dashboard_examples": "Looking at dashboard examples",
  "get_grid_occupancy": "Checking the layout",
  "place_widget": "Placing a widget",
  "move_widget": "Moving a widget",
  "remove_widget": "Removing a widget",
  "configure_chart_widget": "Configuring a chart",
  "configure_date_picker_widget": "Configuring a period picker",
  "configure_entity_picker_widget": "Configuring a device picker",
  "configure_text_widget": "Configuring a text widget",
  "present_dashboard": "Building the dashboard"
};
