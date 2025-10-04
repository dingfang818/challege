let xMax = 600;
let yMax = 400;

let boatX = xMax / 2;
let boatY = yMax / 2;

// 简单雪花数据
let snowX = [];
let snowY = [];
let snowCount = 100; // 雪花数量

function setup() {
  createCanvas(xMax, yMax);

  // 初始化雪花位置
  for (let i = 0; i < snowCount; i++) {
    snowX[i] = random(600);
    snowY[i] = random(400);
  }
}

function draw() {
  background(135, 206, 235); // 天空蓝

  // -------- 下雪 --------
  fill(255);
  noStroke();
  for (let i = 0; i < snowCount; i++) {
    ellipse(snowX[i], snowY[i], 8); // 雪花
    snowY[i] += 2 ;                  // 每帧下落

    // 超过底部回到顶部
    if (snowY[i] > 400) {
      snowY[i] = 0;
      snowX[i] = random(600);
    }
  }

  // -------- 海洋背景 --------
  fill(30, 144, 255);
  rect(0, boatY, xMax, boatY);

  // -------- 船 --------
  fill(139, 69, 19);
  arc(boatX, boatY, 200, 100, 0, PI, CHORD);
  stroke(80);
  strokeWeight(5);
  line(boatX, boatY, boatX, boatY - 150);

  noStroke();
  fill(255);
  triangle(boatX, boatY - 150, boatX, boatY - 20, boatX + 100, boatY - 20);
  fill(255, 0, 0);
  triangle(boatX, boatY - 150, boatX, boatY - 20, boatX - 80, boatY - 20);

  // -------- 船移动 --------
  boatX += 2;
  if (boatX > width + 100) {
    boatX = -100;
  }
}
