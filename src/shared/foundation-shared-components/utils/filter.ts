import { containsSearchTerm } from "@dative-gpi/foundation-shared-domain/tools";

// Moved to the domain so that services can use it; re-exported for existing consumers.
export { containsSearchTerm };

export const filterItems = <T>(items: T[], filter: string): T[] => {
  const searchTerm = filter.toLowerCase();

  return items.filter(item => containsSearchTerm(item, searchTerm));
};