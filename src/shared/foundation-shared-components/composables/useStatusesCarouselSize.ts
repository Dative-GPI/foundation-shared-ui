import _ from "lodash";
import { computed } from "vue";

import type { FSDeviceStatus, FSDeviceStatusGroup, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";
import { colorIconSizes } from "@dative-gpi/foundation-shared-components/components/colorIconSizes";
import { varToSize } from "@dative-gpi/foundation-shared-components/utils/css";

/** Les statuts d'un équipement : ceux que définit son modèle, et ceux qu'il a reçus. */
export interface DeviceStatuses {
  modelStatuses: FSModelStatus[];
  deviceStatuses: FSDeviceStatus[];
}

/** Un statut affiché : un groupe d'un statut du modèle (un statut sans `groupBy` n'en a qu'un). */
export interface DisplayedStatus {
  modelStatus: FSModelStatus;
  statusGroup: FSDeviceStatusGroup;
}

/**
 * Les dimensions d'un carrousel de statuts. `FSStatusesCarousel` s'affiche avec elles, et `useStatusesCarouselSize` en
 * déduit sa largeur : les changer ici suffit, les listes qui affichent des carrousels suivent.
 */
export const statusesCarouselLayout = {
  statusSize: "m" as const,
  statusesGap: 4,
  arrowSize: ["24px", "20px"],
  arrowsGap: 8
};

// Les groupes que l'équipement a reçus pour un statut du modèle, sinon la valeur par défaut de ce statut.
const displayedStatuses = (modelStatus: FSModelStatus, deviceStatuses: FSDeviceStatus[]): DisplayedStatus[] => {
  const deviceStatus = deviceStatuses.find(status => status.modelStatusId === modelStatus.id);
  if (deviceStatus != null) {
    return deviceStatus.statusGroups.map(statusGroup => ({ modelStatus, statusGroup }));
  }
  if (modelStatus.showDefault) {
    return [{
      modelStatus,
      statusGroup: {
        label: modelStatus.label,
        icon: modelStatus.iconDefault!,
        color: modelStatus.colorDefault!
      }
    }];
  }
  return [];
};

/**
 * Les pages d'un carrousel. Sans limite (`null`), une page par statut, avec tous ses groupes. Avec une limite, les statuts
 * sans `groupBy` se partagent les premières pages, puis les groupes de chaque statut groupé se répartissent sur les
 * suivantes, sans se mêler à un autre statut.
 * @param device les statuts de l'équipement
 * @param statusesPerPage au plus ce nombre de statuts par page (au moins 1)
 */
export const statusesPages = ({ modelStatuses, deviceStatuses }: DeviceStatuses, statusesPerPage: number | null): DisplayedStatus[][] => {
  const statusesOf = (modelStatus: FSModelStatus) => displayedStatuses(modelStatus, deviceStatuses);
  const displayed = modelStatuses.filter(modelStatus => modelStatus.visible !== false
    && (modelStatus.showDefault || deviceStatuses.some(status => status.modelStatusId === modelStatus.id)));
  if (statusesPerPage == null) {
    return displayed.map(statusesOf);
  }
  const [singleStatuses, groupedStatuses] = _.partition(displayed, modelStatus => modelStatus.groupById == null);
  return [
    ..._.chunk(singleStatuses.flatMap(statusesOf), statusesPerPage),
    ...groupedStatuses.flatMap(modelStatus => _.chunk(statusesOf(modelStatus), statusesPerPage))
  ];
};

/**
 * La taille commune des carrousels d'une liste (`FSStatusesCarousel`), d'après les équipements qu'elle a chargés. La liste
 * la donne à sa colonne et à ses carrousels, sans rien savoir de ce qu'ils affichent :
 *
 * - `statusesPerPage` : le nombre de statuts de la page la plus large, `maxStatusesPerPage` au plus ;
 * - `carouselWidth` : la largeur d'une telle page, en px, avec les flèches si un équipement a plusieurs pages.
 *
 * La place ne diminue jamais : un équipement qui quitte la liste (bloc oublié, recherche en mode serveur) ne fait pas
 * bouger les colonnes. Seul un changement de taille d'écran, qui change celle des icônes, peut réduire la largeur.
 * @param devices les statuts des équipements chargés, avant la recherche et les filtres de la table
 * @param maxStatusesPerPage au-delà, les statuts passent sur une autre page
 */
export const useStatusesCarouselSize = (devices: () => DeviceStatuses[], maxStatusesPerPage: number) => {
  const statusesPerPage = computed((previous?: number): number => {
    const widest = _.max(devices().flatMap(device => statusesPages(device, Infinity).map(page => page.length))) ?? 0;
    return Math.max(previous ?? 1, Math.min(widest, maxStatusesPerPage));
  });

  const hasArrows = computed((previous?: boolean): boolean => previous
    || devices().some(device => statusesPages(device, statusesPerPage.value).length > 1));

  const carouselWidth = computed((): number => {
    const { statusSize, statusesGap, arrowSize, arrowsGap } = statusesCarouselLayout;
    const pageWidth = statusesPerPage.value * (varToSize(colorIconSizes[statusSize]) + statusesGap) - statusesGap;
    return hasArrows.value ? pageWidth + 2 * (varToSize(arrowSize) + arrowsGap) : pageWidth;
  });

  return {
    statusesPerPage,
    carouselWidth
  };
};
