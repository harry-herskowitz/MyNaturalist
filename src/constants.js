// Values are iNaturalist's own "iconic taxa" names; labels are what people see.
export const CATEGORIES = [
  { value: "", label: "All life" },
  { value: "Aves", label: "Birds" },
  { value: "Plantae", label: "Plants" },
  { value: "Insecta", label: "Insects" },
  { value: "Mammalia", label: "Mammals" },
  { value: "Reptilia", label: "Reptiles" },
  { value: "Amphibia", label: "Amphibians" },
  { value: "Actinopterygii", label: "Fish" },
  { value: "Arachnida", label: "Arachnids" },
  { value: "Mollusca", label: "Mollusks" },
  { value: "Fungi", label: "Fungi" },
];

export const ORIGINS = [
  { value: "", label: "Any" },
  { value: "native", label: "Native only" },
  { value: "introduced", label: "Introduced only" },
];

export const QUALITIES = [
  { value: "research", label: "Research grade only" },
  { value: "research,needs_id", label: "Research grade + Needs ID" },
  { value: "any", label: "Any" },
];

export const RADII = [5, 10, 25, 50];

// " of native birds", " of introduced species", " of plants", or "" when no filter is set
export function describeFilters({ category, origin }) {
  if (!category && !origin) return "";
  const noun = category
    ? CATEGORIES.find((c) => c.value === category)?.label.toLowerCase() ?? "species"
    : "species";
  const prefix = origin ? `${origin} ` : "";
  return ` of ${prefix}${noun}`;
}
