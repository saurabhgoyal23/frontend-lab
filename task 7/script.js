
function addTask() {

    let task = document.getElementById("task").value;

    if (task == "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = task;

    
    let btn = document.createElement("button");

    btn.innerHTML = "Delete";

    
    btn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(btn);

    document.getElementById("list").appendChild(li);

    document.getElementById("task").value = "";
}