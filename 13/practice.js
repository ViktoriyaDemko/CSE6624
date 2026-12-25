const KEY = "cse6624-w13-note";

const input = document.getElementById("input");
const out = document.getElementById("out");

function show() {
    const value = localStorage.getItem(KEY);
    if (value === null || value === "") {
        out.textContent = "(empty)";
    } else {
        out.textContent = value;
    }
}

show();

document.getElementById("save").addEventListener("click", function () {
    localStorage.setItem(KEY, input.value);
    show();
});

document.getElementById("clear").addEventListener("click", function () {
    localStorage.removeItem(KEY);
    input.value = "";
    show();
});
