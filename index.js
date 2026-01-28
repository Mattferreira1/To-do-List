const tasklist = document.getElementById("taskList");
const storedTasks = localStorage.getItem("tasks");
console.log(storedTasks);

(() => {
  if (!storedTasks) {
    let noTasks = document.createElement("li");
    noTasks.innerHTML = "Nenhuma tarefa encontrada";
    noTasks.classList.add(
      "w-full",
      "h-full",
      "text-center",
      "text-zinc-500",
      "mt-4",
    );
    tasklist.appendChild(noTasks);
  }
})();
