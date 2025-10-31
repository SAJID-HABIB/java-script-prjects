function add () {
    const newtask = document.createElement("li");
    let taskList = document.getElementById("taskList");
    taskList.appendChild(newtask);
    newtask.textContent = document.getElementById("inputTask").value;
    document.getElementById("inputTask").value = "";
    //delete fuction call here 

}

function deleteBtnt (add) {
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "delete";
    newtask.appendChild(deleteBtn);
}