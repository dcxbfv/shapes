// HTML
let df = document.querySelector("#devf");
let de = document.querySelector("#deve");
let language = document.querySelector("#lang");
let Operator = document.querySelector("#oper");
let shapes = document.querySelector("#shape");
let Lab1 = document.querySelector("#lab1");
let Lab2 = document.querySelector("#lab2");
const Res = document.querySelector("#result")
const Num1 = document.querySelector("#num1");
const Num2 = document.querySelector("#num2");
const p = document.querySelector("#P");
const s = document.querySelector("#S");
const CircleSel = document.querySelector("#circle");
const SquareSel = document.querySelector("#square");
const RectangleSel = document.querySelector("#rectangle");

function ChangeLang(){
    if (language.value === "🇬🇧 English"){
        df.style.display = "none";
        de.style.display = "flex";
        Num1.placeholder = "Number...";
        Num2.placeholder = "Number...";
        p.textContent = "⭕ Perimeter";
        s.textContent = "🔴 Area";
        CircleSel.textContent = "⚪ Circle";
        SquareSel.textContent = "⬜ Square";
        RectangleSel.textContent = "▭ Rectangle"
    }else{
        df.style.display = "flex";
        de.style.display = "none";
        Num1.placeholder = "عدد..."
        Num2.placeholder = "عدد..."
        p.textContent = "⭕ محیط";
        s.textContent = "🔴 مساحت"
        CircleSel.textContent = "⚪ دایره"
        SquareSel.textContent = "⬜ مربع"
        RectangleSel.textContent = "▭ مستطیل"
    }
Shapes()

}

function Circle(){
    if (language.value === "🇬🇧 English"){
        Lab1.textContent = "Radius : ";
        Lab2.textContent = "Diameter : "
    }else {
        Lab1.textContent = "شعاع : ";
        Lab2.textContent = "قطر : ";
    }

    if (Operator.value === "p"){
        Lab1.style.display = "none";
        Lab2.style.display = "inline-block";
        Num1.style.display = "none";
        Num2.style.display = "inline-block";

        let r2 = Num2.value;
        let Result = r2 * Math.PI;
        Res.textContent = Result.toFixed(2);
    }else {
        Lab1.style.display = "inline-block";
        Lab2.style.display = "none";
        Num1.style.display = "inline-block";
        Num2.style.display = "none";

        let r = Num1.value;
        let Result = r * r * Math.PI;
        Res.textContent = Result.toFixed(2);
    }
}

function Square(){
    Lab2.style.display = "none";
    Num2.style.display = "none";
    Lab1.style.display = "inline-block";
    Num1.style.display = "inline-block";

    if (language.value === "🇬🇧 English"){
        Lab1.textContent = "Side : ";
    }else {
        Lab1.textContent = "ضلع : ";
    }

    let Side = Num1.value;
    if (Operator.value === "p"){
        let Result = Side * 4;
        Res.textContent = Result.toFixed(2);
    }else {
        let Result = Side * Side;
        Res.textContent = Result.toFixed(2);
    }
}

function Rectangle(){
    Num1.style.display = "inline-block"
    Num2.style.display = "inline-block"
    Lab1.style.display = "inline-block"
    Lab2.style.display = "inline-block"

    if (language.value === "🇬🇧 English"){
        Lab1.textContent = "Length : ";
        Lab2.textContent = "Width : ";
    }else {
        Lab1.textContent = "طول : ";
        Lab2.textContent = "عرض : ";
    }

    let L = Num1.value;
    let W = Num2.value;
    if (Operator.value === "p"){
        let Result = 2 * (Number(L) + Number(W));
        Res.textContent = Result.toFixed(2);
    }else {
        let Result = Number(L) * Number(W);
        Res.textContent = Result.toFixed(2);
    }
}

function Shapes(){
    let shape = shapes.value

    if (shape === "circle"){
        Circle()
    }else if (shape === "square"){
        Square()
    }else {
        Rectangle()
    }
}

Num1.addEventListener("input", Shapes)
Num2.addEventListener("input", Shapes)
Operator.addEventListener("change", Shapes)
shapes.addEventListener("change", Shapes)
language.addEventListener("change", ChangeLang)

ChangeLang()
Shapes()