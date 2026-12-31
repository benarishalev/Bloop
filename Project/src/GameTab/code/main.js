
let liked = null;

let game = null;

async function setGame(game) {
    const gameTitle = document.getElementById("game-title");
    const shortDescription = document.getElementById("short-description");
    const description = document.getElementById("description");
    const likeCount = document.getElementById("like-count");
    const dislikeCount = document.getElementById("dislike-count");

    gameTitle.innerText = game.title;
    shortDescription.innerText = game.short_description;
    description.innerText = game.description;
    likeCount.innerText = game.likeCount;
    dislikeCount.innerText = game.dislikeCount;


    const likeButton = document.getElementById("like-button");
    const dislikeButton = document.getElementById("dislike-button");

    const likeImage = document.getElementById("like-image");
    const dislikeImage = document.getElementById("dislike-image");

    likeButton.addEventListener("click", () => {
        switch (liked) {
            case true:
                liked = null;
                game.likeCount--;
                break;
            case false:
                liked = true;
                game.likeCount++;
                game.dislikeCount--;
                break;
            case null:
                liked = true;
                game.likeCount++;
                break;
        }
        updateLikes(likeCount, dislikeCount, likeImage, dislikeImage, game);
    })
    dislikeButton.addEventListener("click", () => {
        switch (liked) {
            case true:
                liked = false;
                game.likeCount--;
                game.dislikeCount++;
                break;
            case false:
                liked = null;
                game.dislikeCount--;
                break;
            case null:
                liked = false;
                game.dislikeCount++;
                break;
        }
        updateLikes(likeCount, dislikeCount, likeImage, dislikeImage, game);
    })
}

async function initPage() {
    const params = new URLSearchParams(window.location.search);
    const game_id = params.get("id");

    const games = await loadGames();
    game = await loadGame(game_id);
    if (!game) {
        console.log("Failed To Load Game Properly!");
        return;
    }
    setGame(game);
    setComments(game.comments);
    setCreator(await getUser(game.creator_id), games);
    setTopBarUsername(user_id);
}

function updateLikes(likeCount, dislikeCount, likeImage, dislikeImage, game) {
    likeCount.innerText = game.likeCount;
    dislikeCount.innerText = game.dislikeCount;
    likeImage.src = liked ? "assets/green-like.svg" : "assets/like.svg";
    dislikeImage.src = liked == false ? "assets/red-like.svg" : "assets/like.svg";
    creatorLikes.innerHTML = liked ? creator_likes+1 : creator_likes;
}

initPage();