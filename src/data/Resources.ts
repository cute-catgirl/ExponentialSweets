// interface for resource data
export interface Resource {
  id: number;
  name: string;
}

// list of resources
export const resources: Resource[] = [
  {
    id: 1,
    name: "Syrup",
  },
  {
    id: 2,
    name: "Boiling Syrup",
  },
];
