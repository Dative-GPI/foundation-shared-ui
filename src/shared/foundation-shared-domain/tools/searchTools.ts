export const containsSearchTerm = (obj: any, searchTerm: string): boolean => {
  if (obj == null) {
    return false;
  }
  if (typeof obj === "object") {
    return Object.values(obj).some(value => containsSearchTerm(value, searchTerm));
  }
  if (Array.isArray(obj)) {
    return obj.some(element => containsSearchTerm(element, searchTerm));
  }
  return String(obj).toLowerCase().includes(searchTerm);
};
