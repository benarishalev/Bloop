
let followed = false;

async function setCreator(creator) {
    const creatorName = document.getElementById("creator-name");
    const creatorLikes = document.getElementById("creator-likes");
    const creatorFollowers = document.getElementById("creator-followers");
    const creatorPlays = document.getElementById("creator-plays");
    const creatorBio = document.getElementById("creator-bio");
    const followButton = document.getElementById("follow-button");

    creatorName.innerHTML = creator.name;
    creatorLikes.innerHTML = creator.likes;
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
}