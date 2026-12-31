

const PLACEHOLDER_THUMBNAIL = "assets/placeholder.png";
const BASE_GAME_URL = "http://127.0.0.1:5500/Project/src/GameTab/main.html";

let user = null;

function createGameCard(game) {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.gameId = game.id;

    const img = document.createElement("img");
    img.src = PLACEHOLDER_THUMBNAIL;
    img.loading = "lazy";

    card.append(img);

    card.addEventListener("click", () => {
        window.location.href = BASE_GAME_URL + "?id=" + game.id;
    });
    
    return card;
}

async function setGames() {
    const fragment = document.createDocumentFragment();

    const games = await loadGames();
    const grid = document.getElementById("game-grid");

    for (const game of games) {
        fragment.appendChild(createGameCard(game));
    }

    grid.replaceChildren(fragment);
}

document.addEventListener("DOMContentLoaded", () => {
    setGames();
});


async function loadUser() {
    const username = document.getElementById("username");

    const userId = sessionStorage.getItem("userId");
    user = await getUser(userId);

    username.innerHTML = user.name;
}

loadUser();