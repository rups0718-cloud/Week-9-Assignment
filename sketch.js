let rainbow;   
let t = 0;  

function setup() {
  createCanvas(700, 700);
  colorMode(HSB, 360, 100, 100);


  rainbow = new Rainbow();
}

function draw() {
  colorMode(RGB, 255);
  background(220);
  colorMode(HSB, 300, 150, 100);


  let hueValue = map(sin(t), -1 , 1 ,0 ,50);
  t += 0.1;


  rainbow.creatColorRamp(1, 1, 2, hueValue);
  rainbow.creatColorRamp(1, -1, 2, hueValue);
  rainbow.creatColorRamp(-1, -1, 2, hueValue);
  rainbow.creatColorRamp(-1, 1, 2, hueValue);


  circle(mouseX, mouseY, 70);
  stroke('orange');
  circle(mouseX, mouseY, 100);
  stroke('skyblue');
  circle(mouseX, mouseY, 30);


  rainbow.display();


  rainbow.angle += rainbow.aSpeed;
}
