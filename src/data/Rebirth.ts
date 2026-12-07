export const baseRebirthCost = 1000;
export const rebirthCostGrowth = 1.5;

export function getRebirthCost(rebirthCount: number) {
  return Math.floor(baseRebirthCost * rebirthCostGrowth ** rebirthCount);
}
