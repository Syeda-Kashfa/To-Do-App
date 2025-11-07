
let addBtn = document.getElementById("add");
let input = document.getElementById("input");
let list = document.getElementById("list");

let editElement = null;

addBtn.addEventListener("click", () => {
  let value = input.value.trim();
  //console.log(value);

  if (value === "") return;

  if (editElement === null) {
    let div = document.createElement("div");
    //console.log(div.classList.add("main"));

    // div.classList.add("main");
    div.className = "main"
    div.innerHTML = `
      <li>${value}</li>
      <div class="btn">
        <button onclick="editTask(this)">
          <i class="fa-solid fa-pen-to-square" style="color:#10B981;"></i>
        </button>
        <button onclick="deleteTask(this)">
          <i class="fa-solid fa-trash" style="color:#EF4444;"></i>
        </button>
      </div>
    `;
    list.appendChild(div);
  } else {
    // agar editElement set hai, to uski text update karo
    editElement.querySelector("li").innerText = value;
    editElement = null;
    //addBtn.innerText = "Add"; 
    addBtn.innerHTML = `<i class="fa-solid fa-plus" style="color: #ffffff;"></i>Add`

  }

  input.value = "";
});


function editTask(element) {
  editElement = element.closest(".main");
  input.value = editElement.querySelector("li").innerText;
  addBtn.innerHTML = `<i class="fa-solid fa-pencil" style="color: #ffffff;"></i>Update`;
}

function deleteTask(element) {
  element.closest(".main").remove()
}










