import { beforeEach, describe, expect, it, vi } from "vitest";

import type { DeviceStatuses } from "../../src/shared/foundation-shared-components/composables/useStatusesCarouselSize";
import type { FSDeviceStatus, FSModelStatus } from "../../src/shared/foundation-shared-components/models";

const DESKTOP = 1400;
const MOBILE = 1000;

// La taille des icônes suit celle de la fenêtre, que useBreakpoints lit au chargement : hors navigateur, on la simule.
// Son état vit au niveau du module : chaque test repart de modules neufs.
const load = async (width = DESKTOP) => {
  const listeners = new Map<string, () => void>();
  const fakeWindow = {
    innerWidth: width,
    innerHeight: 900,
    outerWidth: width,
    document: { hasFocus: () => true },
    addEventListener: (name: string, listener: () => void) => listeners.set(name, listener)
  };
  vi.stubGlobal("window", fakeWindow);
  const composable = await import("../../src/shared/foundation-shared-components/composables/useStatusesCarouselSize");
  const { ref } = await import("vue");
  const resize = (newWidth: number) => {
    fakeWindow.outerWidth = newWidth;
    listeners.get("resize")!();
  };
  // Le carrousel d'une liste, dont les équipements chargés peuvent changer.
  const setup = (initial: DeviceStatuses[], max = 6) => {
    const devices = ref(initial);
    return { devices, ...composable.useStatusesCarouselSize(() => devices.value, max) };
  };
  return { ...composable, setup, resize };
};

const single = (id: string, other: Partial<FSModelStatus> = {}): FSModelStatus => ({
  id, label: id, index: 0, groupById: null, showDefault: true, iconDefault: `mdi-${id}`, colorDefault: "#333333", visible: true, ...other
});

const grouped = (id: string): FSModelStatus => single(id, { groupById: "zone", showDefault: false });

const received = (modelStatusId: string, count: number): FSDeviceStatus => ({
  modelStatusId,
  statusGroups: Array.from({ length: count }, (_, index) => ({ label: `${modelStatusId} ${index + 1}`, icon: "mdi-circle", color: "#333333" }))
});

// Un équipement avec des statuts sans groupBy, et un statut groupé pour chaque nombre de groupes donné.
const device = (singles: number, ...groups: number[]): DeviceStatuses => ({
  modelStatuses: [
    ...Array.from({ length: singles }, (_, index) => single(`single${index + 1}`)),
    ...groups.map((_, index) => grouped(`grouped${index + 1}`))
  ],
  deviceStatuses: groups.map((count, index) => received(`grouped${index + 1}`, count))
});

beforeEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
});

describe("statusesPages", () => {
  // Les libellés de chaque page.
  const labels = async (statuses: DeviceStatuses, statusesPerPage: number | null) => {
    const { statusesPages } = await load();
    return statusesPages(statuses, statusesPerPage).map(page => page.map(status => status.statusGroup.label));
  };

  it("gives one page to each status, with all its groups, when nothing limits a page", async () => {
    expect(await labels(device(2, 4), null)).toEqual([
      ["single1"],
      ["single2"],
      ["grouped1 1", "grouped1 2", "grouped1 3", "grouped1 4"]
    ]);
  });

  it("gathers the statuses without groupBy, then spreads the groups of each other status, never mixed", async () => {
    expect(await labels(device(4, 4, 1), 3)).toEqual([
      ["single1", "single2", "single3"],
      ["single4"],
      ["grouped1 1", "grouped1 2", "grouped1 3"],
      ["grouped1 4"],
      ["grouped2 1"]
    ]);
  });

  it("leaves out a hidden status, and a status without default that the device has not received", async () => {
    const statuses = {
      modelStatuses: [single("power"), single("hidden", { visible: false }), single("never", { showDefault: false })],
      deviceStatuses: []
    };
    expect(await labels(statuses, 3)).toEqual([["power"]]);
    expect(await labels(statuses, null)).toEqual([["power"]]);
  });
});

describe("useStatusesCarouselSize", () => {
  it("shows the widest page of the devices whole, up to the limit", async () => {
    const { setup } = await load();
    expect(setup([device(2), device(3), device(1)]).statusesPerPage.value).toBe(3);
    expect(setup([device(2, 5), device(3)]).statusesPerPage.value).toBe(5);
    expect(setup([device(2, 9)]).statusesPerPage.value).toBe(6);
    expect(setup([]).statusesPerPage.value).toBe(1);
  });

  it("widens with the statuses, and keeps room for the arrows only if a device has several pages", async () => {
    const { setup } = await load();
    const width = (...devices: DeviceStatuses[]) => setup(devices).carouselWidth.value;
    const oneMore = width(device(2)) - width(device(1));
    expect(oneMore).toBeGreaterThan(0);
    expect(width(device(5))).toBe(width(device(1)) + 4 * oneMore);
    // Deux statuts dans chaque cas ; le second équipement a aussi une page pour son statut groupé.
    expect(width(device(2, 1))).toBeGreaterThan(width(device(2)));
    expect(width(device(2), device(2, 1))).toBe(width(device(2, 1)));
    // Au-delà de la limite, un statut de plus passe sur une autre page : il faut des flèches, pas plus de place.
    expect(width(device(0, 12))).toBe(width(device(0, 7)));
  });

  it("widens when a device needs more room, and never narrows", async () => {
    const { setup } = await load();
    const { devices, statusesPerPage, carouselWidth } = setup([device(2)]);
    const narrow = carouselWidth.value;

    devices.value = [device(2), device(1, 4)];
    const wide = carouselWidth.value;
    expect(statusesPerPage.value).toBe(4);
    expect(wide).toBeGreaterThan(narrow);

    devices.value = [device(1)];
    expect(statusesPerPage.value).toBe(4);
    expect(carouselWidth.value).toBe(wide);
  });

  it("follows the size of the screen, as the icons do", async () => {
    const { setup, resize } = await load();
    const { carouselWidth } = setup([device(3, 1)]);
    const desktop = carouselWidth.value;

    resize(MOBILE);
    expect(carouselWidth.value).toBeLessThan(desktop);

    resize(DESKTOP);
    expect(carouselWidth.value).toBe(desktop);
  });
});
