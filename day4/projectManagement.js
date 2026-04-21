class Project {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.assignedUsers = [];
  }
}

let projects = [];

function createProject(id, title) {
  projects.push(new Project(id, title));
  console.log("Project created");
}

function assignUserToProject(projectId, userId) {
  let project = projects.find(p => p.id === projectId);
  if (!project) {
    console.log("Project not found");
    return;
  }

  if (!project.assignedUsers.includes(userId)) {
    project.assignedUsers.push(userId);
  }

  console.log("User assigned to project");
}

function deleteProject(projectId, currentUser) {
  if (currentUser.role !== "admin") {
    console.log("Only admin can delete project");
    return;
  }

  projects = projects.filter(p => p.id !== projectId);
  console.log("Project deleted");
}

function listProjects() {
  console.log(projects);
}
