

async function loadGame() {
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get("id");

    if (!gameId) {
        console.error("No Game Selected!");
        return;
    }

    let game = null;

    try {
        const response = await fetch("./assets/games.json");
        if (!response.ok) {
            throw new Error("Failed to load games.json (${response.status})");
        }

        const games = await response.json();
        game = games.find((item) => item.id == gameId);

        if (!game) {
            console.log("No Game Found!");
            return;
        }
    } catch (err) {
        console.error("Couldnt Load Game Data!");
    }

    return game;
}


async function initPage() {
    const game = await loadGame();

    if (!game) {
        console.log("Failed To Load Game Properly!");
    }

    const gameTitle = document.getElementById("game-title");
    const gameDescription = document.getElementById("game-description");
    const likeCount = document.getElementById("like-count");
    const dislikeCount = document.getElementById("dislike-count");

    gameTitle.innerText = game.title;
    gameDescription.innerText = game.description;
    likeCount.innerText = game.likeCount;
    dislikeCount.innerText = game.dislikeCount;


    const likeButton = document.getElementById("like-button");
    const dislikeButton = document.getElementById("dislike-button");

    likeButton.addEventListener("click", () => {
        game.likeCount++;
        likeCount.innerText = game.likeCount;
    })
    dislikeButton.addEventListener("click", () => {
        game.dislikeCount++;
        dislikeCount.innerText = game.dislikeCount;
    })
}

initPage();