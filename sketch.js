var ground,iGround;
var stone,banana,banana_img,stone_img;
var monkey,monkey_img,monkey_collided_img;
var stoneG,bananaG;
var gameState = 1;
var score = 0;

function preload(){
    ground_img = loadImage("./assets/jungle.jpg");
    monkey_img = loadAnimation("./assets/Monkey_01.png","./assets/Monkey_02.png","./assets/Monkey_03.png","./assets/Monkey_04.png","./assets/Monkey_05.png","./assets/Monkey_06.png","./assets/Monkey_07.png","./assets/Monkey_08.png","./assets/Monkey_09.png","./assets/Monkey_10.png");
    monkey_collided_img = loadAnimation("./assets/Monkey_03.png");
    banana_img = loadImage("./assets/banana.png");
    stone_img = loadImage("./assets/stone.png");
    restart_img = loadImage("./assets/restart.png")
}

function setup(){
    createCanvas(windowWidth,windowHeight)
    ground = createSprite(600,200,windowWidth,windowHeight);
    ground.addImage(ground_img);
    ground.scale = 2;
    ground.velocityX = -3;

    monkey = createSprite(155,windowHeight-150);
    monkey.addAnimation("running",monkey_img);
    monkey.addAnimation("collided",monkey_collided_img);
    monkey.scale = 0.2;
    // monkey.debug = true;
    monkey.setCollider("circle",0,0,180);

    iGround = createSprite(155,windowHeight-100,100,5);
    iGround.visible=false;

    bananaG = createGroup();
    stoneG = createGroup();

    restart = createSprite(windowWidth*0.05,windowHeight*0.1,10,10);
    restart.addImage(restart_img);
    restart.scale = 0.3;
}

function draw(){
    background(220);
    if(gameState == 1){
        play();
    }
    else if(gameState == 0){
        end();
    }
    monkey.collide(iGround);
    drawSprites();
    stroke("black");
    fill("white");
    textSize(30);
    text("Score: "+score,windowWidth*0.8,windowHeight*0.1);
}

function spawnStone(){
    if(frameCount%200 == 0){
        stone = createSprite(windowWidth,windowHeight-140);
        stone.addImage(stone_img);
        stone.scale = 0.25;
        stone.velocityX=-5;
        stone.lifetime = windowWidth/3;
        stoneG.add(stone);
        // stone.debug = true;
        stone.setCollider("circle",0,0,150);
    }
}

function spawnBanana(){
    if(frameCount%270 == 0){
        var r = random(windowHeight*0.4,windowHeight*0.55)
        banana = createSprite(windowWidth,r);
        banana.addImage(banana_img);
        banana.scale=0.1;
        banana.velocityX = -5;
        banana.lifetime = windowWidth/3;
        bananaG.add(banana);
    }
}

function play(){
    if(ground.x<windowWidth*0.5){
        ground.x = ground.width;
    }

    if(keyDown("space")){
        if(monkey.y>windowHeight*0.3){
            monkey.velocityY=-10;
        }
    }
    monkey.velocityY+=0.5;
    spawnStone();
    spawnBanana();
    if(bananaG.isTouching(monkey)){
        score+=10;
        bananaG.destroyEach()
    }
    if(stoneG.isTouching(monkey)){
        gameState = 0;
    }
    switch(score){
        case 10:
            monkey.scale = 0.22;
            break;
        case 20:
            monkey.scale = 0.24;
            break;
        case 30:
            monkey.scale = 0.26;
            break;
        case 40:
            monkey.scale = 0.28;
            break;
        case 50:
            monkey.scale = 0.3;
            break;
        default:
            break;
    }
    restart.visible = false;
}

function end(){
    monkey.changeAnimation("collided",monkey_collided_img)
    monkey.velocityY=0;
    ground.velocityX = 0;
    stoneG.setVelocityXEach(0);
    stoneG.setLifetimeEach(-1);
    bananaG.setVelocityXEach(0);
    bananaG.setLifetimeEach(-1);
    restart.visible = true;
    if(mousePressedOver(restart)){
        gameState = 1;
        score = 0;
        bananaG.destroyEach();
        stoneG.destroyEach();
        monkey.changeAnimation("running",monkey_img);
        monkey.scale = 0.2;
        ground.velocityX = -3;
    }
}