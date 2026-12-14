// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  ground: {
    imageUrl: "images/backgrounds/ground.jpg",
    loopWidth: 0,
    instances: [{ x: 0, y: 800, width: 1400, height: 300},
                { x: 1400, y: 800, width: 1400, height: 300 },],
  },
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/backgroundscoob.jpg",
    loopWidth: 2000,
    instances: [{ x: 0, width: 715, height: 500, speedX: -4},
                { x: 690, width: 715, height: 500, speedX: -4},
                { x: 1380, width: 715, height: 500, speedX: -4},
                { x: 2050, width: 715, height: 500, speedX: -4}],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 0, y: 525, width: 200, height: 350, speedX: 0 }, { x: 800, y: 525, width: 200, height: 350, speedX: 0 }],
  },
};
