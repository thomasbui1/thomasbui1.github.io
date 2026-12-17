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

  //this one took some time for me to get the numbers right for level 16 (gag level) so i will explain it
  //depending on speed, it will create however many winky's there are
  //we need to account for the star at the start and then it accounts for the 10 sec (600) time of the star after. But we must account speed in so we multiply the distance by the speed.
  //the loop makes every winky before it by distancing each by 50 and starts at 500 to make sure when the player touches star, it gives them time to run into instead of touching star and winky
  if (currentLevel.name === "Level 16"){
    var lastWinky = 250 + 600 * speed;
    for (var i = 500; i <= lastWinky; i = i+50){
      create({type: "obstacle", kind: "winky", x: i, y: groundY});
    }
    create({type: "goal", kind: "flag", x: lastWinky + 300, y: groundY});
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

    // bugs on platforms stay put because making it to switch directions on platform if it goes to edge sucks
    if (currentObject.kind === "bug" && currentObject.y < groundY) {
      currentObject.x -= currentObject.speedX;
    }

    //handles the boiled one movement flying
    if (currentObject.kind === "boiled") {
      currentObject.y += currentObject.speedY;

      if (currentObject.y <= currentObject.minY) {
        currentObject.speedY = 3;
      }
      if (currentObject.y >= currentObject.maxY) {
        currentObject.speedY = -3;
      }
    }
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
  var speedLimit = 12;
  var speedInc = 1;

  currentLevelIndex++;
  gameObjects = [];
  
  //fixed if statement to make randomnization a little better
  if (LEVELS.length > 1) {
    let lastIndex = LEVELS.indexOf(currentLevel);
    let newIndex = lastIndex;
    while (newIndex === lastIndex) {
      newIndex = Math.floor(Math.random() * LEVELS.length);
    }
    currentLevelIndex = newIndex;
  } 

  endlessLevel++; 
  levelspeed = Math.min(levelspeed + speedInc, speedLimit);
  speed = levelspeed;
  currentLevel = LEVELS[currentLevelIndex];
  //temp to test level
  //currentLevel = LEVELS[LEVELS.length-1];
  currentLevel.speed = levelspeed;  
  generateLevel();
}
