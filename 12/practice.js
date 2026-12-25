const countEl = document.getElementById("count");
const inc = document.getElementById("inc");

inc.addEventListener("click", function () {
    countEl.textContent = Number(countEl.textContent) + 1;
});

const form = document.getElementById("form");
const item = document.getElementById("item");
const list = document.getElementById("list");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = item.value.trim();
    if (text === "") {
        return;
    }
    const li = document.createElement("li");
    li.textContent = text;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });
    li.appendChild(deleteBtn);
    list.appendChild(li);
    item.value = "";
    item.focus();
});

const clear = document.getElementById("clear");
clear.addEventListener("click", function () {
    list.innerHTML = "";
});
