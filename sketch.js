let xMax = 600;
let yMax = 400;

let boatX = xMax / 2;
let boatY = yMax / 2

function setup() {
  createCanvas(xMax, yMax);
  background(135, 206, 235); // 天空蓝
}

function draw() {
  background(135, 206, 235); // 天空背景

  fill(30, 144, 255);
  textSize(20);
  //stringa,x,y
  text("mouseX: " + mouseX + ", mouseY: " + mouseY,20,20);

  push();
  for(let i=0;i < 120; i++){
  let starX = (i*67) % width + (i%3) * 13;
  let starY = ((i*73) % height) + (i%3);
  //operatore modulo %
  //stella a quando i e' pari

  if ( i % 2 == 0 ){
    //stella tipo a
    fill(255,255,255);
    ellipse(starX,starY,10) //1
    //stelle tipo b 
    //ci saranno
    //per ogni i che è divisibile per 2
  }else if (i % 3 == 0){
    //stella b
    fill(200,255,255);
    ellipse(starX,starY,8)
  }else{
    fill(255,255,255);
    ellipse(starX,starY,5)
  }
}
//ciclo 2 specifica stella b,40
//for(left i=0; i<40; i++){
//left starX = (i*37) % width * (i%3) *5;
pop();


  push();
  fill(30, 144, 255);
  rect(0, boatY, xMax,boatY);

  // 船体
  fill(139,69,19); // 棕色
  arc(boatX, boatY, 200, 100, 0, PI, CHORD);

  // 船桅
  stroke(80);
  strokeWeight(5);
  line(boatX, boatY, boatX, boatY - 150);

  // 船帆
  noStroke();
  fill(255); // 白色帆
  triangle(boatX, boatY - 150, boatX, boatY - 20, boatX + 100, boatY - 20);

  fill(255, 0, 0); // 红色帆
  triangle(boatX, boatY - 150, boatX, boatY - 20, boatX - 80, boatY - 20);

  pop();

  boatX = boatX  + 2;

   let soglia = xMax + 40;  
  if (boatX > soglia) {
    boatX = - 40;
  }


  
 }
