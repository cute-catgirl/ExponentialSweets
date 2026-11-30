// interface for resource data
export interface Resource {
  id: string;
  name: string;
}

// list of resources
export const resources: Resource[] = [
  {
    id: "syrup",
    name: "Syrup",
  },
  {
    id: "boiling_syrup",
    name: "Boiling Syrup",
  },
];
