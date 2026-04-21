const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", function (num1) {
    rl.question("Enter operator (+, -, *, /): ", function (operator) {
        rl.question("Enter second number: ", function (num2) {

            num1 = Number(num1);
            num2 = Number(num2);

        let result;

        if (operator === "+") {
            result = num1 + num2;
        } else if (operator === "-") {
            result = num1 - num2;
        } else if (operator === "*") {
          result = num1 * num2;
         } else if (operator === "/") {
            if (num2 !== 0) {
            result = num1 / num2;
            } else {
              result = "Division by zero not allowed";
            }
        } else {
        result = "Invalid operator";
        }

        console.log("Result:", result);
        rl.close();
    });
  });
});
