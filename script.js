const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");

function showNotes(){
  notesContainer.innerHTML = localStorage.getItem("notes");
}
showNotes();

function updateStorage(){
    localStorage.setItem("notes", notesContainer.innerHTML);
}

createBtn.addEventListener("click", ()=> {
    let inputBox = document.createElement("p");
    let img = document.createElement("img");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");
    img.src ="./assets/delete.png" ;
    notesContainer.appendChild(inputBox).appendChild(img);
})

notesContainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
      e.target.parentElement.remove();
      updateStorage()
    }else if(e.target.tagName === "P"){
        notes = document.querySelectorAll(".input-box");
        notes.forEach(nt => {
            nt.onkeyup =  function(){
              updateStorage();
            }
          })    
    }      

})  

document.addEventListener("keydown", event =>{
    if(event.key == "Enter"){
        document.execCommand('insertLineBreak');
        event.preventDefault();
        updateStorage();
    }
}) 

 



























// const addBtn = document.getElementById('add-note');
// const notesDiv = document.getElementById('notes');

// addBtn.addEventListener('click', () => addNote());

// function loadNotes() {
//   const notes = JSON.parse(localStorage.getItem('notes') || '[]');
//   notes.forEach(data => addNote(data));
// }

// function saveNotes() {
//   const notes = [];
//   document.querySelectorAll('.note').forEach(noteEl => {
//     notes.push(noteEl.querySelector('textarea').value);
//   });
//   localStorage.setItem('notes', JSON.stringify(notes));
// }

// function addNote(content = "") {
//   const noteEl = document.createElement('div');
//   noteEl.classList.add('note');

//   const textArea = document.createElement('textarea');
//   textArea.value = content;
//   noteEl.appendChild(textArea);

//   const delBtn = document.createElement('button');
//   delBtn.textContent = 'Delete';
//   noteEl.appendChild(delBtn);

//   delBtn.addEventListener('click', () => {
//     noteEl.remove();
//     saveNotes();
//   });

//   textArea.addEventListener('change', saveNotes);

//   notesDiv.appendChild(noteEl);
//   saveNotes();
// }

// loadNotes(); 