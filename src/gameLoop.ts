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
  if (previous == undefined) {
    previous = timestamp;
  }
  const delta = (timestamp - previous) / 1000;
  gameLoop(delta);
  previous = timestamp;
  request = requestAnimationFrame(tick);
}

// GAME LOOP
// This will run every tick; delta is the amount of time since the previous tick, in seconds
// So for example, game.addCandy(3 * delta) will add 3 candy/second
function gameLoop(delta: number) {
  const game = useGameState.getState();
  game.addResource("syrup", delta);
}
