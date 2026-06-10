let expression = "";
let historyData = [];

const exp = document.getElementById("expression");
const result = document.getElementById("result");

function append(value){

    if(exp.innerText==="0"){
        expression=value;
    }else{
        expression+=value;
    }

    exp.innerText=expression;
}

function clearDisplay(){

    expression="";
    exp.innerText="0";
    result.innerText="0";
}

function calculate(){

    try{

        let answer = eval(expression);

        result.innerText = answer;

        historyData.push(
            expression + " = " + answer
        );

        localStorage.setItem(
            "calcHistory",
            JSON.stringify(historyData)
        );

        expression = answer.toString();

    }

    catch{

        result.innerText="Error";

    }

}

window.onload = ()=>{

    let saved =
    localStorage.getItem("calcHistory");

    if(saved){
        historyData = JSON.parse(saved);
    }

}

const menuBtn =
document.getElementById("menuBtn");

const menu =
document.getElementById("menu");

menuBtn.addEventListener("click",()=>{

    menu.style.display =
    menu.style.display==="block"
    ? "none"
    : "block";

});

function toggleHistory(){

    document
    .getElementById("historyPanel")
    .classList.toggle("show");

    let list =
    document.getElementById("historyList");

    list.innerHTML="";

    historyData.forEach(item=>{

        list.innerHTML +=
        `<div>${item}</div>`;

    });

}

function clearHistory(){

    historyData=[];

    localStorage.removeItem(
        "calcHistory"
    );

    document
    .getElementById("historyList")
    .innerHTML="";

    alert("History Cleared");

}

function toggleTheme(){

    document.body
    .classList.toggle("dark");

}

function openCurrency(){

    let box =
    document.getElementById(
        "currencyBox"
    );

    box.style.display =
    box.style.display==="block"
    ? "none"
    : "block";

}

function convertCurrency(){

    const rates = {

        INR:1,
        USD:83,
        EUR:90,
        GBP:105,
        AED:22.6

    };

    let amount =
    parseFloat(
        document.getElementById(
            "amount"
        ).value
    );

    let from =
    document.getElementById(
        "from"
    ).value;

    let to =
    document.getElementById(
        "to"
    ).value;

    let inr =
    amount * rates[from];

    let converted =
    inr / rates[to];

    document
    .getElementById(
        "currencyResult"
    )
    .innerText =
    converted.toFixed(2)
    + " " + to;

}

/* Ripple Animation */

document
.querySelectorAll("button")
.forEach(btn=>{

    btn.addEventListener(
        "click",
        function(e){

            const circle =
            document.createElement("span");

            const size =
            Math.max(
                this.clientWidth,
                this.clientHeight
            );

            circle.style.width =
            size+"px";

            circle.style.height =
            size+"px";

            circle.style.left =
            e.offsetX-size/2+"px";

            circle.style.top =
            e.offsetY-size/2+"px";

            circle.classList.add(
                "ripple"
            );

            this.appendChild(circle);

            setTimeout(()=>{
                circle.remove();
            },600);

        }
    );

});