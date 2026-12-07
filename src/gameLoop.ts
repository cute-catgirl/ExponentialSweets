import {
  buildings,
  getBuildingCostMulti,
  getBuildingOutputMulti,
  getBuildingTimerMulti,
  isBuildingUnlocked,
} from "./data/Building";
import { useGameState } from "./gameState";

let previous: number;
let request: number;

export function startGameLoop() {
  request = requestAnimationFrame(tick);
}

export function stopGameLoop() {
  if (request) {
    cancelAnimationFrame(request);
  }
}

function tick(timestamp: number) {
  if (previous !== undefined) {
    const delta = (timestamp - previous) / 1000;
    gameLoop(delta);
  }
  previous = timestamp;
  request = requestAnimationFrame(tick);
}

// delta is the time since the previous tick, in seconds
function gameLoop(delta: number) {
  const deltaMs = delta * 1000;
  const game = useGameState.getState();
  for (const building of buildings) {
    if (!isBuildingUnlocked(building, game.upgradesOwned)) {
      continue;
    }
    if (building.takes) {
      if (
        (game.storedResources[building.takes.resourceId] ?? 0) <
        building.takes.amount * getBuildingCostMulti(building.id)
      ) {
        continue;
      }
    }
    game.setBuildingTimer(
      building.id,
      (game.buildingTimers[building.id] || 0) + deltaMs,
    );
    if (
      game.buildingTimers[building.id] >=
      building.baseTime * getBuildingTimerMulti(building.id)
    ) {
      if (building.takes) {
        game.removeResource(
          building.takes.resourceId,
          building.takes.amount * getBuildingCostMulti(building.id),
        );
      }
      game.addResource(
        building.gives.resourceId,
        building.gives.amount * getBuildingOutputMulti(building.id),
      );
      // subtract instead of setting to 0 so no time is lost
      game.setBuildingTimer(
        building.id,
        game.buildingTimers[building.id] -
          building.baseTime * getBuildingTimerMulti(building.id),
      );
    }
  }
}
