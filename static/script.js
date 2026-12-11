let num1 = null;
let operator = "";
let num2 = null;
let startFresh = false

btn = document.querySelectorAll("button");
display = document.querySelector(".textContainer");

function add(num1, num2) {
  return parseInt(num1) + parseInt(num2);
}

function subtract(num1, num2) {
  return parseInt(num1) - parseInt(num2);
}

function multiply(num1, num2) {
  return parseInt(num1) * parseInt(num2);
}

function divide(num1, num2) {
  if (parseInt(num2) === 0) {
    return "SYNTAX ERROR";
  }

  return parseInt(num1) / parseInt(num2);
}

function operation(num1, operator, num2) {
  switch (operator) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);
    default:
      return "INVALID OPERATOR";
  }
}

function clear() {
  display.textContent = "";
  num1 = null;
  operator = "";
  num2 = null;
}

function displayOperation(btn) {
  let btnText = btn.textContent;
  if (
    btnText === "+" ||
    btnText === "-" ||
    btnText === "*" ||
    btnText === "/"
  ) {
    if(num1 === null){
      num1 = display.textContent;
      operator = btnText;
      startFresh = true;
    }else{
      num2 = display.textContent;
      num1 = operation(num1, operator, num2);
      operator = btnText;
      display.textContent = num1;
      startFresh = true;
    }
  } else if (btnText === "=") {
    num2 = display.textContent;
    let result = operation(num1, operator, num2);
    display.textContent = `${result}`;
    num1 = null
    num2 = null
    operator = ""
    startFresh = true;
  }else if(startFresh === true){
    display.textContent = ""
    display.append(btnText);
    startFresh = false;
  }else{
    display.append(btnText);
  }
  
}

btn.forEach((el) => {
  el.addEventListener("click", function () {
    if (el.textContent === "CLEAR") {
      clear();
    } else {
      displayOperation(el);
    }
  });
});
