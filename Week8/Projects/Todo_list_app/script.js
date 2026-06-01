
        let taskInput = document.getElementById("taskInput");
        let addBtn = document.getElementById("addBtn");
        let taskList = document.getElementById("taskList");

        // Load tasks when page opens
        loadTasks();

        // Add task
        addBtn.addEventListener("click", function () {

            let taskText = taskInput.value;

            if (taskText === "") {
                alert("Please enter a task");
                return;
            }

            createTask(taskText, false);

            saveTask(taskText, false);

            taskInput.value = "";

        });

        // Create task function
        function createTask(taskText, completed) {

            // Create li
            let li = document.createElement("li");

            // Create span
            let span = document.createElement("span");
            span.innerText = taskText;

            // Mark complete
            if (completed) {
                span.classList.add("completed");
            }

            span.addEventListener("click", function () {

                span.classList.toggle("completed");

                updateLocalStorage();

            });

            // Delete button
            let deleteBtn = document.createElement("button");
            deleteBtn.innerText = "Remove";
            deleteBtn.classList.add("deleteBtn");

            deleteBtn.addEventListener("click", function () {

                li.remove();

                updateLocalStorage();

            });

            // Add elements
            li.appendChild(span);
            li.appendChild(deleteBtn);

            taskList.appendChild(li);

        }

        // Save single task
        function saveTask(taskText, completed) {

            let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

            tasks.push({
                text: taskText,
                completed: completed
            });

            localStorage.setItem("tasks", JSON.stringify(tasks));

        }

        // Update localStorage
        function updateLocalStorage() {

            let tasks = [];

            let allTasks = document.querySelectorAll("li");

            allTasks.forEach(function (task) {

                let text = task.querySelector("span").innerText;

                let completed = task.querySelector("span")
                                .classList.contains("completed");

                tasks.push({
                    text: text,
                    completed: completed
                });

            });

            localStorage.setItem("tasks", JSON.stringify(tasks));

        }

        // Load tasks
        function loadTasks() {

            let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

            tasks.forEach(function (task) {

                createTask(task.text, task.completed);

            });

        }