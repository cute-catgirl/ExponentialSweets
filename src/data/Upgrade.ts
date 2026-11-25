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
        name: "Low Upgrade",
        cost: 10,
        baseEffect: 1,
    },
    {
        id: 1,
        name: "Medium Upgrade",
        cost: 100,
        baseEffect: 10,
    },
    {
        id: 2,
        name: "High Upgrade",
        cost: 1000,
        baseEffect: 50,
    },
];