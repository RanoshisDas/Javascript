const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let Username;
let Pass;

rl.question("Enter username: ", function (username) {
  Username = username;

  rl.question("Enter password: ", function (password) {
    Pass = password;

    validateLogin();
    rl.close();
  });
});

function validateLogin() {
  if (Username.trim() === "") {
    console.log("Username cannot be empty");
  } else if (Pass.length < 8) {
    console.log("Password must be at least 8 characters long");
  } else {
    console.log("Login validation successful");
  }
}
