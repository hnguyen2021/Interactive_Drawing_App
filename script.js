const canvas = document.getElementById("canvas");
const body = document.querySelector("body");
canvas.height = 550;
canvas.width = 900;

var currentColor = ' ';
var line = 4;
let preX = null;
let preY = null;
let isDrawing = false;

body.style.backgroundColor = "white";
var Input = document.getElementById("favColor");


Input.addEventListener("input", function(){
    currentColor = Input.value;
    canvas.style.backgroundColor = currentColor;
}, false);

const context = canvas.getContext("2d");
context.lineWidth = line;

document.getElementById("ageInputID").oninput = function(){
    isDrawing = null;
    line = document.getElementById("ageInputID").value;
    document.getElementById("ageOutputID").innerHTML = line;
    context.lineWidth = line;
};

let color = document.querySelectorAll(".color");
color = Array.from(color);
color.forEach(color => {
    color.addEventListener("click", () => {
        context.strokeStyle = color.dataset.color;
    })
})

let clear = document.querySelector(".clear");
clear.addEventListener("click", () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
})

let save = document.querySelector(".save");
save.addEventListener("click", () =>{
    let saveDrawing = canvas.toDataURL('image/png');
    let a = document.createElement("a");
    a.href = saveDrawing;
    a.download = 'drawing.png';
    a.click();
})

window.addEventListener("mousedown", (e) => isDrawing = true);
window.addEventListener("mouseup", (e) => isDrawing = false);
window.addEventListener("mousemove", (e) => {
    let rect = canvas.getBoundingClientRect();
    if(preX == null || preY == null || !isDrawing){
        preX = e.clientX - rect.left;
        preY = e.clientY - rect.top;
        return
    }

    let currentX = e.clientX - rect.left;
    let currentY = e.clientY - rect.top;

    context.beginPath();
    context.moveTo(preX, preY);
    context.lineTo(currentX, currentY);
    context.stroke();

    preX = currentX;
    preY = currentY;
})





