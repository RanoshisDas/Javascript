const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let users = [];  

// create user
function createUser(name, id, age, email) {

  if (name.trim() === "") {
    console.log("Name cannot be empty.");
    return;
  }

  let e = users.some(user => user.id === id);
  if (e) {
    console.log("User ID already exists.");
    return;
  }

  if (isNaN(age) || age < 18) {
    console.log("Age must be a number and at least 18.");
    return;
  }

  users.push({ name, id, age, email });
  console.log("User " + name + " created successfully.");
}


// delete user
function deleteUser(id) {
  let initialLength = users.length;
  users = users.filter(user => user.id !== id);

  if (users.length < initialLength) {
    console.log("User deleted successfully.");
  } else {
    console.log("User not found.");
  }
}

// display user
function displayUsers() {
  if (users.length === 0) {
    console.log("No users available.");
  } else {
    console.log("Current Users:");
    console.log(users);
  }
}


function Main() {
  console.log("\n1. Create User");
  console.log("2. Delete User");
  console.log("3. Display Users");
  console.log("4. Exit");

  rl.question("Choose an option: ", function (choice) {

    switch (choice) {
      case "1":
        rl.question("Enter Name: ", function (name) {
          rl.question("Enter ID: ", function (id) {
            rl.question("Enter Age: ", function (age) {
              rl.question("Enter Email: ", function (email) {

                createUser(name, id, Number(age), email);
                Main();   
              });});});});
        break;

      case "2":
        rl.question("Enter ID to delete: ", function (id) {
          deleteUser(id);
          Main();
        });
        break;

      case "3":
        displayUsers();
        Main();
        break;

      case "4":
        console.log("--- End ---");
        rl.close();
        break;

      default:
        console.log("Invalid choice");
        Main();
    }
  });
}

Main();
