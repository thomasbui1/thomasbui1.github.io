function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  for (var i = 0; i<scenery.building.instances.length; i++){
    var buildingInstance = scenery.building.instances[i];

    buildingInstance.x += buildingInstance.speedX - currentLevel.speed;

    if(buildingInstance.x + buildingInstance.width<0){
      buildingInstance.x = scenery.building.loopWidth;
    }
  }

  for (var i = 0; i<scenery.lamp.instances.length; i++){
    var lampInstance = scenery.lamp.instances[i];

    lampInstance.x += lampInstance.speedX - currentLevel.speed;

    if(lampInstance.x + lampInstance.width<0){
      lampInstance.x = scenery.lamp.loopWidth;
    }
  }

  for (var i = 0; i < scenery.ground.instances.length; i++) {
   var groundInstance = scenery.ground.instances[i];

   groundInstance.x -= currentLevel.speed;

   if (groundInstance.x + groundInstance.width <= 0) {
 	groundInstance.x += groundInstance.width * 2;
   }
 }

}

function generateLevel() {
  // TODO 3: Generate the current level's game objects
  for (var i = 0; i < currentLevel.gameObjects.length; i++){
    var currentObject = currentLevel.gameObjects[i];
    
    create(currentObject);
    console.log(currentObject.type, currentObject.kind);
  }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  if (obj.type === "obstacle"){
    makeObstacle(obj);
  } else if (obj.type === "enemy"){
    makeObstacle(obj);
  } else if (obj.type === "powerup"){
    makeObstacle(obj);
  } else if (obj.type === "goal"){
    makeObstacle(obj);
  } else if (obj.type === "platform"){
    makeObstacle(obj);
  }
}

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
  var filter = [];

  for (var i = 0; i<gameObjects.length;i++){
    if (gameObjects[i].type === type){
      filter.push(gameObjects[i]);
    }
  }

  return filter;
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
  for(var i = 0; i < objectList.length; i++){
    var currentObject = objectList[i];
    currentObject.x += currentObject.speedX - currentLevel.speed;
  }
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
  for (var i = 0; i < gameObjects.length; i++){
    var currentObject = gameObjects[i];
    for(var j = 0; j < projectiles.length; j++){
      var currentProjectile = projectiles[j];
      if (isCollidingWithProjectile(currentObject, currentProjectile) === true){
        handleProjectileObjectCollision(j,i);
      }
    }
  }
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
  for (var i = 0; i<gameObjects.length; i++){
    var currentObject = gameObjects[i];
    if (currentObject.type !== "platform"){
      if (isGenericCollision(currentObject)){
        handleHallebotGenericCollision(i);
      }
    }
  }
    // start the death animation once health runs out
  if (health <= 0 && currentAnimationType !== animationTypes.frontDeath) {
    currentAnimationType = animationTypes.frontDeath;
    frameIndex = 0;
  }
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen\
  //make it endless and randomized
  //code by Ms. Scheller with help from Claude

  currentLevelIndex++;
  gameObjects = [];
  
  //fix randomization better
  if (currentLevelIndex >= LEVELS.length) {
    let lastIndex = LEVELS.indexOf(currentLevel);
    let newIndex = lastIndex;
    while (newIndex === lastIndex) {
      newIndex = Math.floor(Math.random() * LEVELS.length);
    }
    currentLevelIndex = newIndex;
  }
  currentLevel = LEVELS[currentLevelIndex];
  //seems to slow down at level 1 because its only incrementing for specific levels and not throughout all of them
  //basically may increase speed to 30 at level 1 but not to level 2 
  currentLevel.speed+=10;
  speed+=2;
  endlessLevel++;
  //fix this up
  if (currentLevel.speed>=30){
    speed=30;
    currentLevel.speed=30;
  }
  generateLevel();
}
