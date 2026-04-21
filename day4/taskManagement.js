class Task {
  constructor(id, title, projectId, assignedUserIds = []) {
    this.id = id;
    this.title = title;
    this.projectId = projectId;
    this.assignedUserIds = assignedUserIds;
    this.completed = false;
  }

  markComplete(user) {
    if (this.assignedUserIds.includes(user.id)) {
      this.completed = true;
      console.log("Task completed by " + user.name);
    } else {
      console.log("Access denied");
    }
  }
}

let tasks = [];

function createTask(id, title, projectId, assignedUserIds) {
  tasks.push(new Task(id, title, projectId, assignedUserIds));
  console.log("Task created");
}

function deleteTask(taskId) {
  tasks = tasks.filter(t => t.id !== taskId);
  console.log("Task deleted");
}

function listTasks() {
  console.log(tasks);
}
