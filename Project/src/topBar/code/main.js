
async function setTopBarUsername(user_id) {
    const user = await getUser(user_id);

    const username = document.getElementById("username");

    username.innerHTML = user.name;
}