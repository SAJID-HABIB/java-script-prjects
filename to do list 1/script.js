// document.querySelector("button").addEventListener("click",addtask);
function addtask () {
    
    const newtask =document.createElement("li")
    const tasklist = document.getElementById("tasklist");
    tasklist.appendChild(newtask);
    // newtask.textContent = taskInput;
    newtask.textContent = document.getElementById("inputTask").value;
    document.getElementById("inputTask").value ="";
    deleteBtn(newtask);
}

function deleteBtn (newtask) {
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
        // deleteBtn.classList.add("main-btn"); 
    newtask.appendChild(deleteBtn);
    deleteBtn.onclick = function () {
        newtask.remove();
    }
} 

