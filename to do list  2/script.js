let item =document.getElementById("item");
let todoBox = document.querySelector("#todoBox");

item.addEventListener( "keyup",function(event){
        if(event.key === "Enter"){
            addToDo(this.value);
            this.value = ""
            
        }
});

let addToDo = (item) =>{
    let listitem = document.createElement ("li");
    listitem.innerHTML = `${item}<i class="fas fa-xmark"></i>`;
    listitem.addEventListener("click",function() {
        this.classList.toggle("done");
        listitem.querySelector("i").addEventListener("click",function(){
            listitem.remove();
        })
    })
    todoBox.appendChild(listitem);
}
   