

let rating = 0;
let stars = null;

let user_id = sessionStorage.getItem("userId");
if (!user_id) {
    user_id = -1;
}
console.log(user_id);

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

init_events();