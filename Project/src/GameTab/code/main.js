
let liked = null;

let comments = null;
let creator = null;
let games = null;

async function loadGame() {
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get("id");

    if (!gameId) {
        console.error("No Game Selected!");
        return;
    }

    let game = null;

    try {
        const response = await fetch("../games.json");
        if (!response.ok) {
            throw new Error("Failed to load games.json (${response.status})");
        }

        games = await response.json();
        game = games.find((item) => item.id == gameId);

        if (!game) {
            console.log("No Game Found!");
            return;
        }

        creator = await getUser(game.creator_id);
        comments = game.comments;
    } catch (err) {
        console.error("Couldnt Load Game Data!");
    }

    return game;
}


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

async function getUser(id) {
    let user = null;

    try {
        const response = await fetch("../users.json");
        if (!response.ok) {
            throw new Error("Failed to load users.json (${response.status})");
        }

        const users = await response.json();
        user = users.find((item) => item.id == id);

        if (!user) {
            console.log("No User Found!");
            return;
        }
    } catch (err) {
        console.error("Couldnt Load User Data!");
    }

    return user;
}

async function setComment(section, comment) {
    const commentDiv = document.createElement("div");
    commentDiv.className = "comment";

    const userDiv = document.createElement("div");
    userDiv.className = "user";

    const userName = document.createElement("h2");
    userName.textContent = (await getUser(comment.user_id)).name; // for now

    const starsDiv = document.createElement("div");
    starsDiv.className = "stars";

    for (let i = 1; i <= 5; i++) {
        const starImg = document.createElement("img");
        starImg.src = (i > comment.stars) ? "assets/star.svg" : "assets/filled-star.svg";
        starImg.alt = "star";
        starsDiv.appendChild(starImg);
    }

    const commentText = document.createElement("h3");
    commentText.textContent = comment.comment;

    userDiv.append(userName, starsDiv);
    commentDiv.append(userDiv, commentText);

    if (comment.user_id == user_id) {
        section.prepend(commentDiv);
    } else {
        section.append(commentDiv);
    }
}

async function setComments(comments) {
    const section = document.getElementById("comment-section");
    section.innerHTML = "";

    for (let comment of comments) {
        setComment(section, comment);
    }
}

async function initPage() {
    const game = await loadGame();
    if (!game) {
        console.log("Failed To Load Game Properly!");
        return;
    }
    setGame(game);


    if (!comments) {
        console.log("Failed To Load Comments!");
        return;
    }
    setComments(comments);



    if (!creator) {
        console.log("Failed To Load Creator!");
        return;
    }
    setCreator(creator);
}

function add_comment(user, stars_count, content) {
    const section = document.getElementById("comment-section");
    let comment = {user_id: user, stars: stars_count, comment: content};
    comments.push(comment);
    setComment(section, comment);
    return true;
}

function updateLikes(likeCount, dislikeCount, likeImage, dislikeImage, game) {
    likeCount.innerText = game.likeCount;
    dislikeCount.innerText = game.dislikeCount;
    likeImage.src = liked ? "assets/green-like.svg" : "assets/like.svg";
    dislikeImage.src = liked == false ? "assets/red-like.svg" : "assets/like.svg";
    creatorLikes.innerHTML = liked ? creator_likes+1 : creator_likes;
}

initPage();