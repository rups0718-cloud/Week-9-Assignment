class Rainbow {
  constructor(){

  this.numShapes = 350;
  this.x = width / 2;
  this.y = height / 2;
  this.SizeW = width / this.numShapes;
  this.SizeH = height /  this.numShapes;
  this.hueValue = 360 / this.numShapes;
  this.numCircles =10;
  this.angle = 0;
  this.aSpeed = 5;


  }
  //functions in here
  creatColorRamp(xAxis, yAxis, thickness, hueValue){
  for (let i = 1; i < this.numShapes+1; i++) {
  
    strokeWeight(thickness);
    noFill();
    stroke(i * hueValue, 80, 100);
    rect(this.x, this.y, this.SizeW*i*xAxis, this.SizeH*i*yAxis);

}
  }

  display(){
  if (mouseIsPressed){
    for (let i = 0; i < this.numCircles; i++){
      fill(this.sinMap(100,360),100,100);
      noStroke();
      circle(random(mouseX-30, mouseX+30),random(mouseY-30, mouseY+30),random(5,30));
      stroke('black');
      strokeWeight(1);
      line(mouseX-10, mouseY, mouseX+10, mouseY);
      line(mouseX, mouseY-10, mouseX, mouseY+10);
  }
  }
  else {
    for (let i = 0; i < this.numCircles; i++){
      fill(this.sinMap(100,360),100,100);
      noStroke();
      circle(random(0,windowWidth),random(0,windowHeight),random(10,60));
    }
  }


}

  sinMap(start2,stop2){

  let myMap;

  myMap = map(sin(this.angle),-1,1,start2,stop2);

  return myMap;
  }

}


