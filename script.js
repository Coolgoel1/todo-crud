document.addEventListener("DOMContentLoaded", function () {
  let form = document.getElementById("form");
  let input = document.getElementById("input");
  let button = document.getElementById("button");
  let list = document.getElementById("list");
  let tasks = [];
  let editing = null;

  let saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = saved.split("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let text = input.value.trim();

    if (text === "") {
      return;
    }

    if (editing !== null) {
      tasks[editing] = text;
      editing = null;
      button.textContent = "Add";
    } else {
      tasks.push(text);
    }

    input.value = "";
    localStorage.setItem("tasks", tasks.join("\n"));
    view();
  });

  function view() {
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
      let li = document.createElement("li");
      li.className = "item";

      let span = document.createElement("span");
      span.className = "text";
      span.textContent = tasks[i];

      let complete = document.createElement("text");
      complete.addEventListener("", function () {});

      let edit = document.createElement("button");
      edit.textContent = "Edit";
      edit.className = "edit";
      edit.addEventListener("click", function () {
        editing = i;
        input.value = tasks[i];
        input.focus();
        button.textContent = "Edit";
      });

      let del = document.createElement("button");
      del.textContent = "Delete";
      del.className = "delete";
      del.addEventListener("click", function () {
        remove(i);
      });

      li.appendChild(span);
      li.appendChild(complete);
      li.appendChild(edit);
      li.appendChild(del);
      list.appendChild(li);
    }
  }
  function remove(index) {
    tasks.splice(index, 1);

    editing = null;
    input.value = "";
    button.textContent = "Add";

    localStorage.setItem("tasks", tasks.join("\n"));
    view();
  }

  view();
});
