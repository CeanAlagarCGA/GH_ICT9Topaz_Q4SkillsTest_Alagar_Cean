let attempts = 3;
let locked = false;

const validCredentials = [
    { username: "Kuli_18", password: "244433" }
];

function log_in() {
    if (locked) {
        alert("Login is locked. Please refresh the page.");
        return;
    }

    const num1 = document.getElementById("input1").value;
    const num2 = document.getElementById("input2").value;

    let isValid = false;
    for (const creds of validCredentials) {
        if (num1 === creds.username && num2 === creds.password) {
            isValid = true;
            break;
        }
    }

    if (isValid) {
        alert("Login successful!");
        attempts = 3;
        window.location.href = "notebook.html";
    } else {
        attempts--;
        if (attempts > 0) {
            alert("Incorrect username or password. " + attempts + " attempts left.");
        } else {
            alert("Too many failed attempts. Access denied.");
            locked = true; 
        }
    }
}


const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        const notebook = card.getAttribute("data-notebook");
        alert(notebook + " notebook is not available right now");
    });
});