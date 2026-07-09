let text = document.getElementById("text");
let btn = document.getElementById("btn");
let list = document.getElementById("list");

text.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {

        let currentList = document.createElement("li");
        
        currentList.innerHTML = `
        <div class="item">
        <div class="task">${text.value}</div>
        <button class="edit">Edit</button>
        <button class="dlt">Delete</button>
        </div>
        `;
        
        list.prepend(currentList);
        text.value = "";
        // text.blur();
    }
});



list.addEventListener("click",(e)=>{

    if(e.target.classList.contains("dlt")){ // e.target gives html element of dlt.. if the class contains "dlt" then remove
        
        e.target.parentElement.parentElement.remove();

    }

    else if(e.target.classList.contains("edit")){ // 
        
        

        const task = e.target.parentElement.querySelector(".task");
        const newTask = prompt("Edit your task:", task.textContent);
        if (newTask !== null && newTask.trim() !== "") {
            task.textContent = newTask;
        }
    }

});



