class User {
  constructor(id, name, isAdmin) {
    this.id = id;
    this.name = name;
    this.isAdmin = isAdmin;
  }
}

class Project {
  constructor(id, title) {
    this.id = id;
    this.title = title;
  }
}

class Task {
  constructor(id, title, projectId, userIds) {
    this.id = id;
    this.title = title;
    this.projectId = projectId;
    this.userIds = userIds;
    this.completed = false;
  }

  markComplete(user) {
    if (this.userIds.includes(user.id)) {
      this.completed = true;
      console.log("Task completed by " + user.name);
    } else {
      console.log("Access denied");
    }
  }
}


let users = [];
let projects = [];
let tasks = [];

function deleteProject(projectId, user) {
  if (!user.isAdmin) {
    console.log("Only admin can delete project");
    return;
  }

  projects = projects.filter(p => p.id !== projectId);
  tasks = tasks.filter(t => t.projectId !== projectId);

  console.log("Project and related tasks deleted");
}


let admin = new User(1, "Ranoshis", true);
let user1 = new User(2, "Aniket", false);
let user2 = new User(3, "Sudip", false);
users.push(admin, user1, user2);

let project1 = new Project(101, "To-Do System");
projects.push(project1);

let task1 = new Task(201, "Design DB", 101, [2, 3]);
let task2 = new Task(202, "Write API", 101, [2]);
tasks.push(task1, task2);

console.log(users)
console.log(projects)
console.log(tasks)

// validate
deleteProject(101, users[1]);  // not admin
tasks[0].markComplete(users[0]); // not asign user
tasks[1].markComplete(users[2]);
console.log(tasks);

deleteProject(101, users[0]);

console.log(users)
console.log(projects)
console.log(tasks);
