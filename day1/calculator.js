const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", function (num1) {
    rl.question("Enter operator (+, -, *, /): ", function (op) {
        rl.question("Enter second number: ", function (num2) {

        num1 = Number(num1);
        num2 = Number(num2);

        let result;
        switch(op){
            case "+":
                result=(num1+num2).toFixed(4)
                break
            case "-":
                result=(num1-num2).toFixed(4)
                break
            case "*":
                result=(num1*num2).toFixed(4)
                break
            case "/":
                if (num2 !== 0) { result = (num1/num2).toFixed(4) }
                else { result = "Division by zero not allowed" }
                break
            default:
                result="Invalid Operator"    
        }

        console.log("Result:", result);
        rl.close();
    })
})
})