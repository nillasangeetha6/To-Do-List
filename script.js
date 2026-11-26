const button = document.querySelector("button");
const input = document.querySelector("input");

const list = document.createElement("ul");
document.body.appendChild(list);

const count = document.getElementById("count");

button.addEventListener("click", function () {

    if (input.value !== "") {

        const li = document.createElement("li");

        const text = document.createElement("span");
        text.innerText = input.value;
        li.appendChild(text);

        // Mark task as completed
        text.onclick = function () {
            text.style.textDecoration = "line-through";
            text.style.color = "gray";
        };

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.onclick = function () {
            li.remove();
            count.innerText = list.children.length;
        };

        li.appendChild(deleteBtn);

        list.appendChild(li);

        // Update task counter
        count.innerText = list.children.length;

        input.value = "";
    }

});