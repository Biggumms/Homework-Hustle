// A starter template for top-down games like Pac-Man or Frogger
kaboom({
 width: 800,
 height: 600,
 background: [0, 0, 0],
});

// Load a player sprite
loadSprite("apple", "https://kaboomjs.com/sprites/apple.png");

// --- The Player Character ---
const player = add([
 sprite("apple"),
 pos(center()),
 area(),
]);

const SPEED = 200;

onKeyDown("left", () => {
 player.move(-SPEED, 0);
});
onKeyDown("right", () => {
 player.move(SPEED, 0);
});
onKeyDown("up", () => {
 player.move(0, -SPEED);
});
onKeyDown("down", () => {
 player.move(0, SPEED);
});