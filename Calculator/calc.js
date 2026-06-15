const display = document.getElementById("display");
let isResultDisplayed = false;
let ans = null;

function appendToDisplay(input) {
    if (isResultDisplayed) {
        clearDisplay();
        isResultDisplayed = false;
    }
    if (input === 'Ans' && ans != null)
    {
        display.value += ans;
    }
    else
    {
        display.value += input;
    }
}

function clearDisplay() {
    display.value = "";
    isResultDisplayed = false;

}

function calculate() {
    try {
        let expression = display.value;
        expression = expression.replace(/\^/g, '**');
        expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');
        expression = expression.replace(/%/g, '/100');
        let result = eval(expression);
        display.value = parseFloat(result.toFixed(8));
        isResultDisplayed = true;
        ans = result;
    }
    catch (error) {
        display.value = "Error";
        isResultDisplayed = true;
    }
}

function backSpace() {
    display.value = display.value.slice(0, -1);
}



