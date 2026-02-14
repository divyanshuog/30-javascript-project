const createBtn = document.querySelector(".createBtn");
const noteContainer = document.querySelector(".noteContainer");

function createNote(){
    let div = document.createElement("div")
    div.className = "singleNote"
    div.innerHTML = `
        <textarea placeholder="You can write your notes here..."></textarea>
        <img id="delete"src="Images/delete.png">
        <img id="save" src="Images/save-before.png">
        <img id="edit" src="Images/edit-before.png">
    `
    noteContainer.appendChild(div);
}

function executeNote(e){

    const singleNote = e.target.closest(".singleNote");

    if(!singleNote) return;

    const saveBtn = singleNote.querySelector("#save");
    const deleteBtn = singleNote.querySelector("#delete");
    const editBtn = singleNote.querySelector("#edit");
    const noteBox = singleNote.querySelector("textarea");


    if(e.target === deleteBtn){
        singleNote.remove();
    }
    else if(e.target === saveBtn){
        if(noteBox.value == ""){
            alert("Please write something before saving it!")
        }
        else{
            editBtn.style.display = "block";
            noteBox.setAttribute("disabled","");
            noteBox.style.backgroundColor = "#fff"
            saveBtn.style.content = "url(Images/save-after.png)"
            editBtn.style.content = "url(Images/edit-before.png"
        }
    }
    else if(e.target === editBtn){
        noteBox.removeAttribute("disabled")
        editBtn.style.content = "url(Images/edit-after.png)"
        saveBtn.style.content = "url(Images/save-before.png)"
    }
}


createBtn.addEventListener("click",createNote) // new Note Template Generator
noteContainer.addEventListener("click",executeNote) // edit, delete & save execution