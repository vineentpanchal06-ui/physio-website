export type ServiceArea = {
  slug: string;
  name: string;
  description: string;
};

/**
 * The practice currently serves Delhi and Gurugram only.
 * Do not add neighbourhood or locality names here.
 */
export const areas: ServiceArea[] = [
  {
    slug: "delhi",
    name: "Delhi",
    description: "Home physiotherapy visits across Delhi, by appointment.",
  },
  {
    slug: "gurugram",
    name: "Gurugram",
    description: "Home physiotherapy visits across Gurugram, by appointment.",
  },
];

export const areaOptions = areas.map((area) => ({
  value: area.slug,
  label: area.name,
}));

export const allAreaValues = areas.map((area) => area.slug);

export function getAreaLabel(slug: string) {
  return areaOptions.find((option) => option.value === slug)?.label ?? slug;
}
