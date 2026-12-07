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
let syrupProgress = 0;

// Start the game loop
export function startGameLoop() {
  request = requestAnimationFrame(tick);
}

// Stop the game loop
export function stopGameLoop() {
  if (request) {
    cancelAnimationFrame(request);
  }
}

// Calculates delta and runs the game loop every tick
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
  const deltaMs = delta * 1000; // delta in milliseconds
  const game = useGameState.getState();
  const syrupShipments = game.upgradesOwned["syrupShipment"] ?? 0;
  if (syrupShipments > 0) {
    syrupProgress += syrupShipments * delta;
    const syrupProduced = Math.floor(syrupProgress + 1e-9);
    if (syrupProduced > 0) {
      game.addResource("syrup", syrupProduced);
      syrupProgress -= syrupProduced;
    }
  } else {
    syrupProgress = 0;
  }

  // Process each building
  for (const building of buildings) {
    const game = useGameState.getState(); // read the latest state for each building
    // Skip buildings that haven't been unlocked yet
    if (!isBuildingUnlocked(building, game.upgradesOwned)) {
      continue;
    }
    // Don't increase the timer if we don't have enough resources
    if (building.takes) {
      if (
        (game.storedResources[building.takes.resourceId] ?? 0) <
        building.takes.amount * getBuildingCostMulti(building.id)
      ) {
        continue;
      }
    }
    // Increase the building timer
    const timer = (game.buildingTimers[building.id] || 0) + deltaMs;
    game.setBuildingTimer(building.id, timer);
    // If the timer is higher than the time interval of the building...
    if (
      timer >= building.baseTime * getBuildingTimerMulti(building.id)
    ) {
      // Remove resources the building takes
      if (building.takes) {
        game.removeResource(
          building.takes.resourceId,
          building.takes.amount * getBuildingCostMulti(building.id),
        );
      }
      // Add resources the building gives
      game.addResource(
        building.gives.resourceId,
        building.gives.amount * getBuildingOutputMulti(building.id),
      );
      // And reset the timer!
      // (we subtract instead of setting to 0 to guarantee no time is lost)
      game.setBuildingTimer(
        building.id,
        timer - building.baseTime * getBuildingTimerMulti(building.id),
      );
    }
  }
}
