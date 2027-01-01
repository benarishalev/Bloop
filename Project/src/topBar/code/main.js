
async function setTopBarUsername(user_id) {
    const user = await getUser(user_id);

    const username = document.getElementById("username");

    username.innerHTML = user.name;
}

async function setSettingsButton() {
    const button = document.getElementById("settings-button");

    button.addEventListener("click", () => {
        window.location.href = "../SettingsTab/main.html";
    });
}

async function setTopBar(user_id) {
    await setTopBarUsername(user_id);
    await setSettingsButton();
}