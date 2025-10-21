const display = document.getElementById("calc-display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "AC") {
      currentInput = "";
      display.value = "";
    } 
    else if (value === "⌫") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } 
    else if (value === "=") {
      try {
        // Evaluate safely
        const result = eval(currentInput || "0");
        display.value = result;
        currentInput = result.toString();
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } 
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});


document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/[\d+\-*/.]/.test(key)) {
    currentInput += key;
    display.value = currentInput;
  } 
  else if (key === "Enter") {
    try {
      display.value = eval(currentInput || "0");
      currentInput = display.value.toString();
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } 
  else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } 
  else if (key === "Escape") {
    currentInput = "";
    display.value = "";
  }
});
