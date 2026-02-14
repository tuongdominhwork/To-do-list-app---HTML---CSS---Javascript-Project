let addBtnEl = document.getElementById("add-btn");
let taskInputEl = document.getElementById("task-input");

addBtnEl.addEventListener("click", function() {
    let taskInfo = taskInputEl.value;
    if (taskInfo.trim() !== "") {
        let taskField = document.createElement("div");
        taskField.className = "task-field";
        taskField.innerHTML = `
            <input type="checkbox" id="check-box">
            <p id="task-info">${taskInfo}</p>
            <button id="remove-btn">Remove</button>
        `;
        document.querySelector(".content").appendChild(taskField);
        taskInputEl.value = "";
        let removeBtn = taskField.querySelector("#remove-btn");
        removeBtn.addEventListener("click", function() {
            taskField.remove();
        });
}});



