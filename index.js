let resultValue = ""
const result = document.getElementById("result");

function updateResult() {
    result.readOnly = false;
    result.value = resultValue;
    result.readOnly = true;
}

// number buttons
const button1 = document.getElementById("1");
const button2 = document.getElementById("2");
const button3 = document.getElementById("3");
const button4 = document.getElementById("4");
const button5 = document.getElementById("5");
const button6 = document.getElementById("6");
const button7 = document.getElementById("7");
const button8 = document.getElementById("8");
const button9 = document.getElementById("9");
const button0 = document.getElementById("0");

// operation buttons
const buttonAdd = document.getElementById('add');
const buttonSubtract = document.getElementById('subtract');
const buttonMultiply = document.getElementById('multiply');
const buttonDivide = document.getElementById('divide');
const buttonEquals = document.getElementById('equals');
const buttonClear = document.getElementById('clear');

function pushCharacter(num) {
    //console.log("pressed number " + num);
    if (resultValue == "Error") {
        clear();
    }
    resultValue = resultValue + num;
    updateResult();
}

function clear() {
    resultValue = "";
    updateResult();
}

function evaluate() {
    if (resultValue == "Error") {
        return;
    }
    try {
        resultValue = eval(resultValue);
    } catch (SyntaxError) {
        resultValue = "Error";
    }
    updateResult()
}

button1.addEventListener("click", () => pushCharacter(1));
button2.addEventListener("click", () => pushCharacter(2));
button3.addEventListener("click", () => pushCharacter(3));
button4.addEventListener("click", () => pushCharacter(4));
button5.addEventListener("click", () => pushCharacter(5));
button6.addEventListener("click", () => pushCharacter(6));
button7.addEventListener("click", () => pushCharacter(7));
button8.addEventListener("click", () => pushCharacter(8));
button9.addEventListener("click", () => pushCharacter(9));
button0.addEventListener("click", () => pushCharacter(0));

buttonClear.addEventListener("click", () => clear());
buttonAdd.addEventListener("click", () => pushCharacter("+"));
buttonSubtract.addEventListener("click", () => pushCharacter("-"));
buttonDivide.addEventListener("click", () => pushCharacter("/"));
buttonMultiply.addEventListener("click", () => pushCharacter("*"));
buttonEquals.addEventListener("click", () => evaluate());