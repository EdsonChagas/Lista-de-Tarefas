const addButton = document.getElementById("botao-adicionar");
const taskInput = document.getElementById("textoInput");
const taskList = document.getElementById("texto-lista")

addButton.addEventListener("click", function () {
    const taskText = textoInput.value.trim();
    if (textoInput === "") return alert("Digite uma tarefa!");

    const li = document.createElement("li");
    li.textContent = taskText;

    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.classList.add("botao-delete");
    deleteButton.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(deleteButton);
    taskList.appendChild(li);

    textoInput.value = "";
    textoInput.focus();

});