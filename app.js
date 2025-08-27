let addBtn = document.querySelector('.addBtn');
let taskInput = document.querySelector('#taskInput');
let tasks = document.querySelector('#tasks');
let deleteBtn = document.querySelector('.deleteBtn');
let errorMsg = document.getElementById('errorMsg')
let taskFilter = document.getElementById('taskFilter');
let taskSort = document.getElementById('taskSort')

// localStorage.clear()
let taskArr = JSON.parse(localStorage.getItem("tasks")) || [];

let editIndex = null;
filterFunc()
addBtn.addEventListener('click', () => {

    if (taskInput.value.trim() === "") {
        errorToast()
        return;
    }



    if (editIndex === null) {
        let newTask = {
            id: Date.now(),
            task: taskInput.value,
            completed: false
        }
        taskArr.unshift(newTask)
        successToast("Task added successfully!")
    } else {
        taskArr[editIndex].task = taskInput.value;
        editIndex = null;
        addBtn.innerHTML = `<i class="fa-solid fa-plus"></i>`
        successToast("Task updated successfully!")
    }
    localStorage.setItem("tasks", JSON.stringify(taskArr))
    filterFunc()

    taskInput.value = '';
    errorMsg.innerHTML = '';
})
taskFilter.addEventListener('change', () => {
    filterFunc();
});

taskSort.addEventListener('change', () => {
    sortTask();
})
function filterFunc() {
    if (taskFilter.value === 'Completed') {
        let completedTask = taskArr.filter(task => task.completed);
        addTask(completedTask, taskArr);
    }
    else if (taskFilter.value === 'Pending') {
        let pendingTask = taskArr.filter(task => !task.completed);
        addTask(pendingTask, taskArr);
    }
    else {
        addTask(taskArr, taskArr);
    }
}

function sortTask() {

    if (taskSort.value === 'az') {
        taskArr.sort((a, b) => a.task.localeCompare(b.task));
        filterFunc()
    } else if (taskSort.value === 'za') {
        taskArr.sort((a, b) => b.task.localeCompare(a.task));
        filterFunc()
    }
}

function addTask(taskArr, mainArr) {

    tasks.innerHTML = '';
    if (taskArr.length === 0) {
        let NoTaskMsgDiv = document.createElement('div');
        NoTaskMsgDiv.classList.add('NoTaskMsg');
        NoTaskMsgDiv.innerHTML = 'No Task Found';
        tasks.appendChild(NoTaskMsgDiv);
    } else {

        taskArr.forEach((taskDes, index) => {
            let task = document.createElement('div')
            task.classList.add("task")

            let div1 = document.createElement('div');

            let label = document.createElement('label')
            label.classList.add('checkbox-container');

            let checkbox = document.createElement('input');
            checkbox.type = 'checkbox';

            let checkmark = document.createElement('span');
            checkmark.classList.add('checkmark');

            let taskDescSpan = document.createElement('span');
            taskDescSpan.classList.add('taskDesc');

            taskDescSpan.innerHTML = taskDes.task;
            label.appendChild(checkbox);
            label.appendChild(checkmark);
            label.appendChild(taskDescSpan)

            let buttonDiv = document.createElement('div');
            buttonDiv.classList.add('buttonDiv');
            let editBtn = document.createElement('button');
            editBtn.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`
            editBtn.classList.add('btn', 'editBtn')
            let deleteBtn = document.createElement('button');
            deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`
            deleteBtn.classList.add('btn', 'deleteBtn')

            buttonDiv.appendChild(editBtn)
            buttonDiv.appendChild(deleteBtn)

            div1.appendChild(label)

            task.appendChild(div1);
            task.appendChild(buttonDiv);

            tasks.appendChild(task)


            deleteBtn.addEventListener('click', () => {
                task.offsetHeight;
                task.classList.add('swipe-out');
                task.addEventListener('transitionend', () => {
                    mainArr.splice(
                        mainArr.findIndex(t => t.id === taskDes.id), 1
                    );
                    localStorage.setItem('tasks', JSON.stringify(mainArr));
                    filterFunc();
                    deleteToast();
                }, { once: true });
            })

            editBtn.addEventListener('click', () => {
                taskInput.value = taskDes.task;
                editIndex = index;
                addBtn.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`
            })

            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    taskDes.completed = true;
                    localStorage.setItem('tasks', JSON.stringify(taskArr))
                    if (taskDes.completed) {
                        let completeTask = document.createElement('del');
                        completeTask.innerHTML = taskDes.task;
                        taskDescSpan.innerHTML = '';
                        taskDescSpan.appendChild(completeTask)
                        checkbox.checked = true;
                        checkbox.disabled = true;
                        successToast("Task Completed! ")
                        editBtn.disabled = true;
                    }
                }

            })
            if (taskDes.completed) {
                let completeTask = document.createElement('del');
                completeTask.innerHTML = taskDes.task;
                taskDescSpan.innerHTML = '';
                taskDescSpan.appendChild(completeTask)
                checkbox.checked = true;
                checkbox.disabled = true;
                editBtn.disabled = true;
            }

        });
    }
}



function errorToast() {
    Toastify({
        text: "Please enter a task! ",
        duration: 4000,
        destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        close: true,
        gravity: "top", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
            background: "linear-gradient(to right, #e74c3c, #c0392b)", // red gradient
            color: "#fff",  // text white
            fontWeight: "bold"
        },
        onClick: function () { } // Callback after click
    }).showToast();
}

function successToast(text) {
    Toastify({
        text: text,
        duration: 3000,
        close: true,
        gravity: "top", // top or bottom
        position: "right", // left, center or right
        stopOnFocus: true,
        style: {
            background: "linear-gradient(to right, #11998e, #38ef7d)", // Green gradient
            color: "#fff",
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            padding: "10px 20px"
        },
        onClick: function () {
        }
    }).showToast();
}

function deleteToast() {
    Toastify({
        text: "Task deleted successfully!",
        duration: 3000,
        close: true,
        gravity: "top", // top or bottom
        position: "right", // left, center, right
        stopOnFocus: true,
        style: {
            background: "linear-gradient(to right, #ff416c, #ff4b2b)", // 🔥 Red gradient
            color: "#fff",
            fontWeight: "bold",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            padding: "10px 20px"
        },
        onClick: function () {
        }
    }).showToast();
}