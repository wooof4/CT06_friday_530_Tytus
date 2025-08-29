let x=25;
let y=25;
let r=0;
let g=0;
let b=0;
function setup(){
 createCanvas(600, 600);
 background(220);
}
function draw(){
    for (let count = 1; count < 11; count++) {
    fill(r,g,b+count*10);
    circle(x+count*50,y+count*50,50);
    }
    }
