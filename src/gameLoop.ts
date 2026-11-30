import { buildings } from "./data/Building";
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

// GAME LOOP
// This will run every tick; delta is the amount of time since the previous tick, in seconds
function gameLoop(delta: number) {
  const deltaMs = delta * 1000;
  const game = useGameState.getState();
  // Process each building
  for (const building of buildings) {
    if (building.takes) {
      if (
        (game.storedResources[building.takes.resourceId] ?? 0) <
        building.takes.amount
      ) {
        continue;
      }
    }
    game.setBuildingTimer(
      building.id,
      (game.buildingTimers[building.id] || 0) + deltaMs,
    );
    if (game.buildingTimers[building.id] >= building.baseTime) {
      if (building.takes) {
        game.removeResource(building.takes.resourceId, building.takes.amount);
      }
      game.addResource(building.gives.resourceId, building.gives.amount);
      game.setBuildingTimer(
        building.id,
        game.buildingTimers[building.id] - building.baseTime,
      );
    }
  }
}
