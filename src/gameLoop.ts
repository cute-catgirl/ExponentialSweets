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
// So for example, game.addCandy(3 * delta) will add 3 candy/second
function gameLoop(delta: number) {
  const game = useGameState.getState();
  // Process each building
  for (let building of buildings) {
    if (!building.takes) {
      game.addResource(building.gives, 1 * delta);
      continue;
    }
    if (
      game.storedResources[building.takes] >=
      building.baseResourcesConverted * delta
    ) {
      game.removeResource(building.takes, 1 * delta);
      game.addResource(
        building.gives,
        (1 / building.baseResourcesConverted) * delta,
      );
    }
  }
}
