
let user = null;
let owned_games = [];

let followed = false;
let likes = 0;

const PLACEHOLDER_THUMBNAIL = "../MainTab/assets/placeholder.png";
const BASE_GAME_URL = "http://127.0.0.1:5500/Project/src/GameTab/main.html";

async function getUser(user_id) {
    try {
        const response = await fetch("../users.json");
        const users = await response.json();
        return users.find((item) => item.id == user_id);
    } catch (err) {
        console.error(err);
    }
}

async function loadGames(user_id) {
    try {
        const response = await fetch("../games.json");
        const games = await response.json();
        for (let game of games) {
            if (game.creator_id == user_id) {
                owned_games.push(game);
            }
        }
    } catch (err) {
        console.error(err);
    }
}

async function loadAll() {
    const params = new URLSearchParams(window.location.search);
    const user_id = params.get("id");

    user = await getUser(user_id);
    await loadGames(user_id);
}


function getLikes() {
    for (let game of owned_games) {
        likes += game.likeCount;
    }
}


async function setInfoSection() {
    const username = document.getElementById("username");
    const bio = document.getElementById("bio");
    const creatorFollowers = document.getElementById("followers");
    const creatorGames = document.getElementById("games");
    const creatorLikes = document.getElementById("likes");

    username.innerHTML = user.name;
    bio.innerHTML = user.bio;
    creatorFollowers.innerHTML = user.followers;
    creatorGames.innerHTML = owned_games.length;
    creatorLikes.innerHTML = likes;

    const followButton = document.getElementById("follow-button");

    followButton.innerHTML = "Follow";
    followButton.addEventListener("click", () => {
        followed = !followed;
        followButton.innerHTML = followed ? "Unfollow" : "Follow";
        user.followers += followed ? 1 : -1;
        creatorFollowers.innerHTML = user.followers;
        followButton.classList.toggle("is-following", followed);
    });
}

async function setGamesSection() {
    const fragment = document.createDocumentFragment();

    const grid = document.getElementById("game-grid");

    for (const game of owned_games) {
        fragment.appendChild(createGameCard(game));
    }

    grid.replaceChildren(fragment);
}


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

async function setPage() {
    await loadAll();

    getLikes();

    await setInfoSection();
    await setGamesSection();
}

setPage();