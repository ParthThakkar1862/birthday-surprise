const keypad = document.getElementById("keypad");

let currentInput = "";

for(let i = 1; i <= 9; i++){
    createKey(i);
}

createKey("0");
createKey("⌫");

function createKey(value){

    const btn = document.createElement("button");

    btn.classList.add("key");
    btn.innerText = value;

    btn.addEventListener("click", () => {

        if(value === "⌫"){
            currentInput = currentInput.slice(0, -1);
        }
        else if(currentInput.length < 4){
            currentInput += value;
        }

        updateDisplay();
    });

    keypad.appendChild(btn);
}

function updateDisplay(){

    const day = document.getElementById("day");
    const month = document.getElementById("month");

    day.value = currentInput.substring(0, 2);
    month.value = currentInput.substring(2, 4);
}