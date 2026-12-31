
let followed = false;
let creator_likes = 0;

let creatorLikes = null;

async function setCreator(creator, games) {
    const creatorName = document.getElementById("creator-name");
    creatorLikes = document.getElementById("creator-likes");
    const creatorFollowers = document.getElementById("creator-followers");
    const creatorPlays = document.getElementById("creator-plays");
    const creatorBio = document.getElementById("creator-bio");
    const followButton = document.getElementById("follow-button");

    loadLikes(creator.id, games);

    creatorName.innerHTML = creator.name;
    creatorLikes.innerHTML = creator_likes;
    creatorFollowers.innerHTML = creator.followers;
    creatorPlays.innerHTML = creator.plays;
    creatorBio.innerHTML = creator.bio;

    followButton.innerHTML = "Follow";
    followButton.addEventListener("click", () => {
        followed = !followed;
        followButton.innerHTML = followed ? "Unfollow" : "Follow";
        creator.followers += followed ? 1 : -1;
        creatorFollowers.innerHTML = creator.followers;
        followButton.classList.toggle("is-following", followed);
    });

    creatorName.addEventListener("click", () => {
        window.location.href = "../UserTab/main.html?id=" + creator.id;
    });
}


function loadLikes(user_id, games) {
    if (!games) console.log("Games not loaded!");
    for (let game of games) {
        if (game.creator_id == user_id) {
            creator_likes += game.likeCount;
        }
    }
}