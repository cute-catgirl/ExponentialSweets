// interface for an owned upgrade data
export interface OwnedUpgrade {
    id: number,
    amountOwned: number,
    prestigueBoost: number,
}

// interface for storing player data
export interface Player {
    id: number,
    baseCurrency: number,
    prestigeLevel: number,
    prestiguePoints: number,
    upgrades: OwnedUpgrade[],
};

// list of players
export const players: Player[] = [
    {
        id: 0,
        // baseCurrency: 500,
        baseCurrency: 525,
        prestigeLevel: 0,
        prestiguePoints: 0,
        upgrades: [
            {
                id: 0,
                amountOwned: 7,
                prestigueBoost: 0,
            },
            {
                id: 1,
                amountOwned: 1,
                prestigueBoost: 0,
            },
            {
                id: 2,
                amountOwned: 0,
                prestigueBoost: 0,
            }
        ],
    },
]