

let rating = 0;
let stars = null;

let user_id = sessionStorage.getItem("userId");
if (!user_id) {
    user_id = -1;
}

const STAR_OFF_SRC = "assets/star.svg";
const STAR_ON_SRC = "assets/filled-star.svg";

function init_events() {
    const starsContainer = document.getElementById("star-selector");
    stars = [...starsContainer.querySelectorAll("img")];

    stars.forEach((star, index) => {
        const starValue = index + 1;
        star.addEventListener("click", () => {
            rating = starValue;
            renderStars(rating);
        });

        star.addEventListener("mouseenter", () => {
            renderStars(rating);
        });
    });

    starsContainer.addEventListener("mouseleave", () => {
        renderStars(rating);
    });

    const send_button = document.getElementById("send-button");
    const comment = document.getElementById("comment");

    send_button.addEventListener("click", () => {
        if (add_comment(user_id, rating, comment.value)) {
            rating = 0;
            comment.value = "";
            renderStars(rating);
        }
    })
}

function renderStars(rating_value) {
    stars.forEach((star, index) => {
        const isOn = index < rating_value;
        star.classList.toggle("active", isOn);
        star.src = isOn ? STAR_ON_SRC : STAR_OFF_SRC;
    });
}

function add_comment(user, stars_count, content) {
    const section = document.getElementById("comment-section");
    let comment = {user_id: user, stars: stars_count, comment: content};
    game.comments.push(comment);
    setComment(section, comment);
    return true;
}

async function setComments(comments) {
    const section = document.getElementById("comment-section");
    section.innerHTML = "";

    for (let comment of comments) {
        setComment(section, comment);
    }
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

init_events();