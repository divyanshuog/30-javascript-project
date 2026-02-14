const myBtn = document.querySelector(".myBtn");
const myInput = document.querySelector(".myInput");
const taskList = document.querySelector(".taskList");
const completedTask = document.querySelector(".completedTask");
const mainContainer = document.querySelector(".mainContainer");

function addTask(){
    if(myInput.value === ""){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = myInput.value
        taskList.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"
        li.appendChild(span)
    }
    myInput.value = "";
    saveData();
}

taskList.addEventListener("click",(e)=>{
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("completedTask");
        saveData();
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false)
