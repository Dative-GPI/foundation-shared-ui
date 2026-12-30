/** Ce qu'affiche une chip de regroupement (`FSSubgroupingChip`), de gauche à droite : icône, libellé, icône, libellé. */
export const subgroupingChipParts = (chip: Element) => {
  const parts = [...chip.querySelectorAll(".v-icon, .fs-span")].map(part => part.getBoundingClientRect());
  const labels = [...chip.querySelectorAll(".fs-span > span")];
  const { left, right } = chip.getBoundingClientRect();
  return {
    // La chip, ses icônes et ses libellés se suivent sans se chevaucher, et tiennent dans la chip.
    overlap: parts.some((part, index) => index > 0 && part.left < parts[index - 1].right)
      || parts.some(part => part.left < left || part.right > right),
    // L'espace entre le bord de la chip et sa première icône, puis entre son dernier libellé et l'autre bord.
    margins: [Math.round(parts[0].left - left), Math.round(right - parts[3].right)],
    iconWidths: [parts[0].width, parts[2].width],
    labelWidths: [parts[1].width, parts[3].width],
    // Les libellés affichés en entier, sans « … ».
    wholeLabels: labels.filter(label => label.scrollWidth <= label.clientWidth).map(label => label.textContent?.trim())
  };
};
