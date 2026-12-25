const form = document.getElementById("form");
const task = document.getElementById("task");
const list = document.getElementById("list");
const empty = document.getElementById("empty");

function updateEmptyState() {
    if (list.children.length === 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";
    }
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = task.value.trim();
    if (text === "") {
        return;
    }
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "del";
    li.appendChild(span);
    li.appendChild(delBtn);
    li.addEventListener("click", function () {
        li.classList.toggle("done");
    });

    delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        updateEmptyState();
    });

    list.appendChild(li);
    task.value = "";
    task.focus();
    updateEmptyState();
});

updateEmptyState();
