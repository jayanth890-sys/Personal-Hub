const workspaces = [
  {name:"Projects",index:"01 / BUILD",description:"Plan ideas, milestones and portfolio projects.",url:"projects/",keywords:"project portfolio planning milestones"},
  {name:"Code Vault",index:"02 / CODE",description:"Keep reusable code, scripts and technical notes.",url:"codevault/",keywords:"code scripts linux python javascript commands"},
  {name:"Novels",index:"03 / WRITE",description:"Develop story ideas, outlines and manuscripts.",url:"novels/",keywords:"novel story writing characters chapters"},
  {name:"Applications",index:"04 / CAREER",description:"Organize career preparation and applications.",url:"applications/",keywords:"career job resume interview applications"},
  {name:"AI Labs",index:"05 / EXPERIMENT",description:"Document responsible AI experiments and prototypes.",url:"ai-labs/",keywords:"ai artificial intelligence experiments research"},
  {name:"Creations",index:"06 / CREATE",description:"Collect original designs, video plans and media work.",url:"creations/",keywords:"creative design video art media"},
  {name:"Documents",index:"07 / ORGANIZE",description:"Maintain non-sensitive references and learning notes.",url:"documents/",keywords:"documents notes reports references files"}
];

const root = document.querySelector("#workspace");
const search = document.querySelector("#workspace-search");
const emptyWorkspaces = document.querySelector("#workspace-empty");

function renderWorkspaces(query = "") {
  if (!root) return;
  const term = query.trim().toLowerCase();
  const matches = workspaces.filter(item =>
    [item.name, item.description, item.keywords].join(" ").toLowerCase().includes(term)
  );
  root.replaceChildren();
  matches.forEach(({name,index,description,url}) => {
    const link = document.createElement("a");
    link.className = "tile";
    link.href = url;
    const marker = document.createElement("span");
    marker.className = "tile-index";
    marker.textContent = index;
    const title = document.createElement("h3");
    title.textContent = name;
    const summary = document.createElement("p");
    summary.textContent = description;
    link.append(marker,title,summary);
    root.append(link);
  });
  if (emptyWorkspaces) emptyWorkspaces.hidden = matches.length !== 0;
}
renderWorkspaces();
search?.addEventListener("input", event => renderWorkspaces(event.target.value));

// Tasks are stored in this browser only; they are never sent to GitHub.
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskEmpty = document.querySelector("#task-empty");
const TASK_KEY = "personal-hub-tasks-v1";
let tasks = [];

try {
  const saved = JSON.parse(localStorage.getItem(TASK_KEY) || "[]");
  if (Array.isArray(saved)) tasks = saved.filter(item =>
    item && typeof item.id === "string" &&
    typeof item.text === "string" &&
    typeof item.done === "boolean"
  ).slice(0, 50);
} catch {
  tasks = [];
}

function saveTasks() {
  try {
    localStorage.setItem(TASK_KEY, JSON.stringify(tasks));
  } catch {
    // The current page remains usable if browser storage is blocked.
  }
}

function renderTasks() {
  if (!taskList) return;
  taskList.replaceChildren();
  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = "task-item";
    const label = document.createElement("label");
    label.className = "task-label";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });
    const text = document.createElement("span");
    text.className = task.done ? "task-done" : "";
    text.textContent = task.text;
    label.append(checkbox, text);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "task-remove";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove task: " + task.text);
    remove.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      saveTasks();
      renderTasks();
    });
    item.append(label, remove);
    taskList.append(item);
  });
  if (taskEmpty) taskEmpty.hidden = tasks.length !== 0;
}

taskForm?.addEventListener("submit", event => {
  event.preventDefault();
  const value = taskInput?.value.trim();
  if (!value || tasks.length >= 50) return;
  tasks.unshift({id: Date.now() + "-" + Math.random().toString(36).slice(2,8),text:value,done:false});
  saveTasks();
  renderTasks();
  taskForm.reset();
  taskInput?.focus();
});
renderTasks();
