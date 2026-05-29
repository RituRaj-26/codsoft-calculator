let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);

        if (expression !== "") {
            display.value = result;

            let item = document.createElement("li");
            item.innerText = expression + " = " + result;
            historyList.prepend(item);
        }
    } catch {
        display.value = "Error";
    }
}

function clearHistory() {
    historyList.innerHTML = "";
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

/* Keyboard support */
document.addEventListener("keydown", function(event) {
    let key = event.key;

    if (!isNaN(key) || key === "+" || key === "-" || key === "*" || key === "/" || key === "." || key === "%") {
        appendValue(key);
    } 
    else if (key === "Enter") {
        calculate();
    } 
    else if (key === "Backspace") {
        deleteLast();
    } 
    else if (key === "Escape") {
        clearDisplay();
    }
});