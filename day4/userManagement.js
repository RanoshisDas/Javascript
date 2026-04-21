class User {
  constructor(id, name, email, role = "user") {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
  }
}

let users = [];

function createUser(id, name, email, role) {
  if (users.find(u => u.id === id)) {
    console.log("User already exists");
    return;
  }

  let user = new User(id, name, email, role);
  users.push(user);
  console.log("User created");
}

function updateUser(id, newData) {
  let user = users.find(u => u.id === id);
  if (!user) {
    console.log("User not found");
    return;
  }

  Object.assign(user, newData);
  console.log("User updated");
}

function deleteUser(id, currentUser) {
  if (currentUser.role !== "admin") {
    console.log("Only admin can delete users");
    return;
  }

  users = users.filter(u => u.id !== id);
  console.log("User deleted");
}

function listUsers() {
  console.log(users);
}
