let num1 = 0;
let operator = "";
let num2 = 0;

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
  num1 = 0;
  operator = "";
  num2 = 0;
}

function displayOperation(btn) {
  let btnText = btn.textContent;
  if (
    btnText === "+" ||
    btnText === "-" ||
    btnText === "*" ||
    btnText === "/"
  ) {
    num1 = display.textContent;
    display.textContent = "";
    display.append(btnText);
  } else if (btnText === "=") {
    num2 = display.textContent;
    result = operation(num1, operator, num2);
    display.textContent = `${result}`;
  } else {
    if (
      display.textContent === "+" ||
      display.textContent === "-" ||
      display.textContent === "*" ||
      display.textContent === "/"
    ) {
      operator = display.textContent;
      display.textContent = "";
    }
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
