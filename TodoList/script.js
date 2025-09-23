


const inputTask = document.getElementById("inputTask");
const taskList = document.getElementById("taskList");
const completedCounter=document.getElementById("completedCounter");
const notCompletedCounter= document.getElementById("notCompletedCounter");
const totalTask = document.getElementById("totalTasks");






// function to update counter at the bottom

function updateCounters() {
    completedCounter.textContent = document.querySelectorAll(".checked").length;
    notCompletedCounter.textContent  = document.querySelectorAll("li").length - document.querySelectorAll(".checked").length;
     totalTask.textContent=document.querySelectorAll("li").length;
  }


// function to create new task

  function AddNewTask() {
    const task = inputTask.value.trim();
    if (task=="") {
      alert("Please enter a task");
  
      return;
    }
  
    const li = document.createElement("li");
    li.innerHTML = `
        <input type="checkbox" class="checkbox" >
        <p>${task}</p>
     <button class="delete-btn">Delete</button>
      <button class="edit-btn">Edit</button>
     
      `;
  
      taskList.appendChild(li);
  
    inputTask.value = " ";

      updateCounters();
 

  };

  // using Enterkey to add new task

  inputTask.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        AddNewTask();
    }
  });

//Listen to all click event inside ul li

  taskList.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (!li) return;

    // Handle checkbox
    if (event.target.classList.contains("checkbox")) {
        li.classList.toggle("checked", event.target.checked);
        updateCounters();
    }

    // Handle delete
    if (event.target.classList.contains("delete-btn")) {
        li.remove();
        updateCounters();
    }


// Handle edit
if (event.target.classList.contains("edit-btn")) {
  const taskText = li.querySelector("p").textContent;
  li.dataset.originalText = taskText;
  li.innerHTML = `
      <input class="editInput" value="${taskText}">
      <button class="save-btn">Save</button>
      <button class="cancel-btn">Cancel</button>
  `;

  // using Enterkey to save
  const editInput = li.querySelector(".editInput");
  editInput.addEventListener("keyup", function (event) {
      if (event.key == "Enter") {
          const newText = editInput.value.trim();
          if (newText === "") {
              alert("Enter Task To Save");
              return;
          }

          li.dataset.originalText = newText;
          li.innerHTML = `
              <input type="checkbox" class="checkbox">
              <p>${newText}</p>
              <button class="delete-btn">Delete</button>
              <button class="edit-btn">Edit</button>
          `;
          updateCounters();
      }
  });
}



    // Handle save
    if (event.target.classList.contains("save-btn")) {
        const editInput = li.querySelector(".editInput");
        const newText = editInput.value.trim();

        if (newText === "") {
            alert("Enter Task To Save");
            return;
        }
        li.dataset.originalText=newText;

        li.innerHTML = `
            <input type="checkbox" class="checkbox">
            <p>${newText}</p>
            <button class="delete-btn">Delete</button>
            <button class="edit-btn">Edit</button>
        `;
        updateCounters();
    }
    


    

    // Handle cancel
    if (event.target.classList.contains("cancel-btn")) {
        const originalText = li.dataset.originalText ;
        li.innerHTML = `
            <input type="checkbox" class="checkbox">
            <p>${originalText}</p>
            <button class="delete-btn">Delete</button>
            <button class="edit-btn">Edit</button>
        `;
        updateCounters();
    }



    
});








