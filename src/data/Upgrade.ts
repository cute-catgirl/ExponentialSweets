// interface for upgrade data
export interface Upgrade {
    id: number,
    name: String,
    cost: number,
    baseEffect: number,
};

// list of upgrades
export const upgrades: Upgrade[] = [
    {
        id: 0,
        name: "Upgrade 1",
        cost: 10,
        baseEffect: 1,
    },
    {
        id: 1,
        name: "Upgrade 2",
        cost: 50,
        baseEffect: 5,
    },
];