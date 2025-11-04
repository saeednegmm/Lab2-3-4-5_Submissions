let currentInput = "";
let prevInput = "";
let currentOp = "";
const resultBox = document.getElementById("result");

function press(value) {
  if (!currentOp) {
    prevInput += value;
    resultBox.value = prevInput;
  } else {
    currentInput += value;
    resultBox.value = currentInput;
  }
}

function operate(op) {
  if (prevInput !== "" && currentOp === "") {
    currentOp = op;
  }
}

function resetCalc() {
  prevInput = "";
  currentInput = "";
  currentOp = "";
  resultBox.value = "";
}

function compute() {
  if (prevInput === "" || currentInput === "" || currentOp === "") return;

  const numA = parseFloat(prevInput);
  const numB = parseFloat(currentInput);
  let output;

  if (currentOp === "/" && numB === 0) {
    resultBox.value = "Error";
    setTimeout(resetCalc, 1500);
    return;
  }

  switch (currentOp) {
    case "+": output = numA + numB; break;
    case "-": output = numA - numB; break;
    case "*": output = numA * numB; break;
    case "/": output = numA / numB; break;
    case "%": output = (numA * numB) / 100; break;
  }

  resultBox.value = output;
  prevInput = output.toString();
  currentOp = "";
  currentInput = "";
}
