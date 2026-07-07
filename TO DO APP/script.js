console.log("JS loaded");
// const clickSound = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=click-124467.mp3");

let activeNote = null;
let offsetX = 0;
let offsetY = 0;

const GRID_SIZE = 80;
const input = document.getElementById("to-do-input");
const addbutton = document.getElementById("add-button");
const list = document.getElementById("to-do-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// SAVE
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// CREATE NODE
function createTodoNode(todo, index) {
    const li = document.createElement("li");
    li.style.position = "absolute";
li.style.left = (todo.x || 50) + "px";
li.style.top = (todo.y || 50) + "px";     



li.addEventListener("mousedown", (e) => {
    const rect = li.getBoundingClientRect();

    activeNote = { li, todo };

    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    li.style.zIndex = 1000;
});

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
   

   checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;

    if (todo.completed) {
        createConfetti(li);

        clickSound.currentTime = 0;
        // clickSound.play();

        li.classList.add("fade-out");

        setTimeout(() => {
            saveTodos();
            render();
        }, 300);
    } else {
        saveTodos();
        render();
    }
});

    const textspan = document.createElement("span");
    textspan.textContent = todo.text;

    if (todo.completed) {
        textspan.style.textDecoration = "line-through";
    }

    const deletebutton = document.createElement("button");
    deletebutton.textContent = "Delete";

    deletebutton.addEventListener("click", () => {
        todos.splice(index, 1);
        saveTodos();
        render();
    });

    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(deletebutton);

    return li;
}

// RENDER
function render() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });
}

// ADD TODO
function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    todos.push({ text: text, completed: false, x: 50, y: 50 });
    input.value = "";

    saveTodos();
    render();
}

// EVENT
addbutton.addEventListener("click", addTodo);

// INITIAL LOAD


 function toggleTheme() {
      document.documentElement.dataset.theme = 
        document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    }


    document.addEventListener("mousemove", (e) => {
    if (!activeNote) return;

    const { li, todo } = activeNote;

    const board = document.getElementById("to-do-list");
    const rect = board.getBoundingClientRect();

    let x = e.clientX - rect.left - offsetX;
    let y = e.clientY - rect.top - offsetY;

    const maxX = board.clientWidth - li.offsetWidth;
    const maxY = board.clientHeight - li.offsetHeight;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    li.style.left = x + "px";
    li.style.top = y + "px";

    todo.x = x;
    todo.y = y;
});

document.addEventListener("mouseup", () => {
    if (!activeNote) return;

    const { li, todo } = activeNote;

    // SNAP TO GRID
    const snappedX = Math.round(todo.x / GRID_SIZE) * GRID_SIZE;
    const snappedY = Math.round(todo.y / GRID_SIZE) * GRID_SIZE;

    li.style.left = snappedX + "px";
    li.style.top = snappedY + "px";

    todo.x = snappedX;
    todo.y = snappedY;

    saveTodos();

    activeNote = null;

});





//confetti 
function createConfetti(element) {
    const rect = element.getBoundingClientRect();

    confetti({
        particleCount: 100,
        spread: 90,
        zIndex: 9999,
        origin: {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight
        }
    });
}







function createConfetti(element) {
    console.log("confetti triggered"); // debug line

    const rect = element.getBoundingClientRect();

    confetti({
        particleCount: 80,
        spread: 70,
        origin: {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight
        }
    });
}


console.log("render running");