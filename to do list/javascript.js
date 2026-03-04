
      const inputField = document.querySelector("#taskInput");
      const addButton = document.querySelector("#addBtn");
      const taskContainer = document.querySelector("#taskContainer");

      const showAllBtn = document.querySelector("#showAll");
      const showCompletedBtn = document.querySelector("#showCompleted");
      const showPendingBtn = document.querySelector("#showPending");

      let taskArray = JSON.parse(localStorage.getItem("storedTasks")) || [];

      // Save tasks
      function storeTasks() {
        localStorage.setItem("storedTasks", JSON.stringify(taskArray));
      }

      function displayTasks(filterType = "all") {
        taskContainer.innerHTML = "";

        taskArray.forEach((item, position) => {
          if (filterType === "completed" && !item.finished) return;
          if (filterType === "pending" && item.finished) return;

          const taskDiv = document.createElement("div");
          taskDiv.classList.add("task");

          const taskText = document.createElement("span");
          taskText.textContent = item.name;

          if (item.finished) {
            taskText.classList.add("completed");
          }

          taskText.addEventListener("click", function () {
            taskArray[position].finished = !taskArray[position].finished;
            storeTasks();
            displayTasks(filterType);
          });

          const deleteButton = document.createElement("button");
          deleteButton.textContent = "Remove";
          deleteButton.classList.add("removeBtn");

          deleteButton.addEventListener("click", function () {
            taskArray.splice(position, 1);
            storeTasks();
            displayTasks(filterType);
          });

          taskDiv.appendChild(taskText);
          taskDiv.appendChild(deleteButton);
          taskContainer.appendChild(taskDiv);
        });
      }

      // Add task
      addButton.addEventListener("click", function () {
        const value = inputField.value.trim();

        if (value === "") return;

        const taskObject = {
          name: value,
          finished: false,
        };

        taskArray.push(taskObject);
        storeTasks();
        displayTasks();
        inputField.value = "";
      });

      // Filters
      showAllBtn.addEventListener("click", () => displayTasks("all"));
      showCompletedBtn.addEventListener("click", () =>
        displayTasks("completed"),
      );
      showPendingBtn.addEventListener("click", () => displayTasks("pending"));
      displayTasks();
   