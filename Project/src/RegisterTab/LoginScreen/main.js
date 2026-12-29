
const username = document.getElementById("username");
const password = document.getElementById("password");

const errorText = document.getElementById("error-text");

let users = null;
let userId = null;

document.getElementById("login-button").addEventListener("click", () => {
    if (checkPassword()) {
        if (userId != null) {
            sessionStorage.setItem("userId", userId);
        }

        window.location.href = "../../MainTab/main.html";
    }
});

async function loadUsers() {
    try {
        const response = await fetch("../../users.json");
        if (!response.ok) {
            throw new Error("Failed to load users.json (${response.status})");
        }

        users = await response.json();

        if (!users) {
            console.log("No Users Found!");
            return;
        }
    } catch (err) {
        console.error("Couldnt Load User Data!");
    }
}

function showError(error) {
    errorText.innerHTML = error;
}

function checkPassword() {
    if (!users) return false;

    console.log(username.value);
    if (username.value.trim() == "") {
        showError("Username must contain characters!");
        return false;
    }
    if (password.value.trim() == "") {
        showError("Password must contain characters!");
        return false;
    }
    
    let userFound_flag = false;
    for (let user of users) {
        if (user.name == username.value) {
            userFound_flag = true;
            userId = user.id;
        } else continue;
        
        if (user.password == password.value) return true;
    }
    
    if (!userFound_flag) {
        showError("Username Not Found!");
    } else {
        showError("Incorrect Password!");
    }

    return false;
}

loadUsers();