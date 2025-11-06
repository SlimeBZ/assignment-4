let x, y, d, r, g, b, xDir, yDir, speed;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  x = width / 2;
  y = height / 2;
  d = random(30, 100);
  
  xDir = random(-1, 1);
  yDir = random(-1, 1);
  
  speed = 3;
}

function draw() {
  background(98, 105, 157, 10);

  
  for (let i = 0; i < 10; i++) {
  
    r = random(100, 255);
    g = random(100, 255);
    b = random(100, 255);

    fill(r, g, b);
    noStroke();
    
    
    circle(x + i * 10, y + i * 10, d - i * 5);
  }


  if ((x > width) || (x < 0)) {
    xDir = -xDir;
  }
  if ((y > height) || (y < 0)) {
    yDir = -yDir;
  }

  x += xDir * speed;
  y += yDir * speed;
}
