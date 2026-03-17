const input = document.getElementById("inputText");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") {
    alert("you cant add empty list");
    return;
  }
  const li = document.createElement("li");

  li.innerHTML = `<span class="task">${input.value}</span>`;
  console.log(`${li} after adding value`);

  const divBtn = document.createElement("div");

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.classList.add("save");
  divBtn.appendChild(saveBtn);

  const dltBtn = document.createElement("button");
  dltBtn.textContent = "Delete";
  dltBtn.classList.add("delete");
  divBtn.appendChild(dltBtn);

  console.log("delete btn got its style");

  li.appendChild(divBtn);
  list.appendChild(li);
  input.value = "";

  dltBtn.addEventListener("click", () => {
    li.remove();
  });

  console.log(li);

  li.addEventListener("dblclick", () => {
    const span = li.querySelector(".task");
    span.contentEditable = true;
    span.focus();

    saveBtn.style.display = "inline";

    saveBtn.addEventListener("click", () => {
      saveBtn.style.display = "none";
      console.log(save);
      span.contentEditable = false;
    });
  });
});
