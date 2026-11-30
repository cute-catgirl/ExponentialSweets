// interface for building data
export interface Building {
  id: number;
  name: string;
  color: string;
  takes?: number;
  gives: number;
}

// list of buildings
export const buildings: Building[] = [
  {
    id: 1,
    name: "Boiler",
    color: "yellow",
    takes: 1,
    gives: 2,
  },
];
