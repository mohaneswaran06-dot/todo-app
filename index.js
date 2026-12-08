const textInput = document.getElementById("text-box");
const Todos = document.getElementById("task");
const TodoDatas = [];
function addTodo() {
  if (textInput.value == "") {
    window.alert("ALERT MESSAGE ...");
  } else {
    let tasks = {
      name: textInput.value,
      isCompleted: false,
    };
    TodoDatas.push(tasks);
    display();
    addTostorage();
  }
}

function display() {
  Todos.innerHTML = "";
  TodoDatas.forEach((task) => {
    let li = document.createElement("li");
    li.textContent = task.name;
    if (task.isCompleted) {
      li.classList.add("complete");
    }
    let sp = document.createElement("span");
    sp.textContent = "\u00d7";
    li.appendChild(sp);
    Todos.appendChild(li);
  });
  textInput.value = "";
}

Todos.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    const clickedIndex = Array.from(e.target.parentNode.children).indexOf(
      e.target
    );
    TodoDatas[clickedIndex].isCompleted = !TodoDatas[clickedIndex].isCompleted;
    display();
    addTostorage();
  } else if (e.target.tagName === "SPAN") {
    const ParentLi = e.target.parentElement;
    const IndexToRemove = Array.from(ParentLi.parentNode.children).indexOf(
      ParentLi
    );
    TodoDatas.splice(IndexToRemove, 1);

    addTostorage();
    display();
  }
});

function addTostorage() {
  localStorage.setItem("TodoDataOrganised", JSON.stringify(TodoDatas));
}

function showData() {
  const storedData = JSON.parse(localStorage.getItem("TodoDataOrganised"));
  if (storedData) {
    TodoDatas = storedData;
    display();
  }
}

showData();