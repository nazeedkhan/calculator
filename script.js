const resultDisplay = document.querySelector(".displaying-result");
const allButtons = Array.from(document.getElementsByTagName("button"));

let inputStr = "";
let resultStr;

allButtons.map((button) =>
  button.addEventListener("click", (e) => {
    // console.log(e.target.value)
    if (button.value == "AC") {
      resultDisplay.value = 0;
      inputStr = "";
    } else if (button.value == "⌫") {
      inputStr = inputStr.toString().slice(0, -1);
      resultDisplay.value = inputStr;
    } else if (button.value == "=") {
      try {
        resultStr = eval(inputStr);
        resultDisplay.value = resultStr;
        inputStr = resultStr;
      } catch (error) {
        resultDisplay.value = "Error";
        inputStr = "";
      }
    } else if (button.value == "↺") {
      inputStr = resultStr;
      resultDisplay.value = inputStr;
    } else {
      //   inputStr = "";
      inputStr += button.value;
      resultDisplay.value = inputStr;
    }
  }),
);
