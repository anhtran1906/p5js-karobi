let snake;
let food;
let gridSize = 20;
function setup() {
    createCanvas(400, 400);
    snake = new Snake("tornado");
    food = new Food();
    colorMode(HTMLSlotElement, 360, 100, 100);
  }
  
  class Snake {
    constructor(name, length) {
      this.name = name;
      this.length = length;
      this.body = [];
      this.body[0] = createVector(floor(width / 2), floor(height / 2));
      this.xdir = 0;
      this.ydir = 0;
    }

    //update the snake
    update() {
      let head = this.body[0];
      let newHead = createVector(head.x + this.xdir, head.y + this.ydir);
    }

    display() {
        for (let i = 0; i < this.body.length; i++) {
            fill(137, 207, 240);
            rect(this.body[i].x * gridSize, this.body[i].y * gridSize, gridSize, gridSize);
        }

        fill(255, 0, 0);
        rect(this.body[0].x * gridSize, this.body[0].y * gridSize, gridSize, gridSize);
    }
  }

  class Food {
    constructor() {
        this.x = floor(random(width / gridSize)) * gridSize;
        this.y = floor(random(height / gridSize)) * gridSize;
    }

    display() {
        fill(255, 0, 0);
        rect(this.x, this.y, gridSize, gridSize);
    }
  }
  function draw() {
    //clear the screen
    background(220);
    // background("antiquewhite");
    // snake = new Snake("tornado", 1);
    // food = new Food();
    // snake.update();
    // snake.display();
    food.display();
   

  }
  