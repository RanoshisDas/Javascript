import { add, sub } from "./math.js";

function calculate(num1, num2, operator) {
  if (operator === "+") return add(num1,num2);
  if (operator === "-") return sub(num1,num2);
  if (operator === "*") return num1 * num2;
  if (operator === "/") {
    return num2 !== 0 ? num1 / num2 : "Division by zero not allowed";
  }
  return "Invalid operator";
}

let result = calculate(20, 10, "+");
console.log("Result:", result);

result = calculate(20, 10, "-");
console.log("Result:", result);

result = calculate(2, 10, "*");
console.log("Result:", result);