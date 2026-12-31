//getElementById() is used to access an HTML element using its ID.
const form = document.getElementById("task-form");

const input = document.getElementById("task-input");

const list = document.getElementById("list");

const error = document.getElementById("error");

const count = document.getElementById("count");

//Add 
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const task = input.value.trim();


    // Task 1: Form Validation

    if (task === "") {

        error.textContent = "Please type a task";

        return;
    }

    if (task.length < 3) {

        error.textContent = "Use at least 3 letters";

        return;
    }


    // Extra Challenge 1: Duplicate Check

    const existingTasks = list.querySelectorAll("li span");

    for (let item of existingTasks) {

        if (item.textContent.toLowerCase() === task.toLowerCase()) {

            error.textContent = "Task already exists";

            return;
        }
    }


    error.textContent = "";


    // Create Task

    const li = document.createElement("li");

    const span = document.createElement("span");

    span.textContent = task;


    // Task 2: Done Button

    const done = document.createElement("button");

    done.textContent = "Done";

    done.addEventListener("click", function() {

        if (span.style.textDecoration === "line-through") {

            span.style.textDecoration = "none";

        } else {

            span.style.textDecoration = "line-through";

        }

        updateCount();

    });


    // Delete Button

    const del = document.createElement("button");

    del.textContent = "Delete";

    del.addEventListener("click", function() {

        li.remove();

        updateCount();

    });


    // Add elements to list

    li.appendChild(span);

    li.appendChild(done);

    li.appendChild(del);

    list.appendChild(li);


    input.value = "";

    updateCount();

});


// Extra Challenge 2: Pending Task Count

function updateCount() {

    const tasks = list.querySelectorAll("li");

    let pending = 0;

    tasks.forEach(function(li) {

        const span = li.querySelector("span");

        if (span.style.textDecoration !== "line-through") {

            pending++;

        }

    });

    count.textContent = "Pending tasks: " + pending;

}
