
async function loadUserGames(user_id) {
    owned_games = []
    try {
        const response = await fetch("../games.json");
        const games = await response.json();
        for (let game of games) {
            if (game.creator_id == user_id) {
                owned_games.push(game);
            }
        }
        return owned_games;
    } catch (err) {
        console.error(err);
    }
}
async function loadGames() {
    console.log("Loading Games!");
    try {
        const response = await fetch("../games.json");
        const games = await response.json();
        return games;
    } catch (err) {
        console.error(err);
    }
}
async function loadGame(game_id) {
    console.log("Loading " + game_id + " Game!")
    try {
        const response = await fetch("../games.json");
        const games = await response.json();
        for (let game of games) {
            if (game.id == game_id) {
                return game;
            }
        }
    } catch (err) {
        console.error(err);
    }
}


async function getUsers() {
    try {
        const response = await fetch("../users.json");
        const users = await response.json();
        return users;
    } catch (err) {
        console.error(err);
    }
}
async function getUser(user_id) {
    try {
        const response = await fetch("../users.json");
        const users = await response.json();
        return users.find((item) => item.id == user_id);
    } catch (err) {
        console.error(err);
    }
}