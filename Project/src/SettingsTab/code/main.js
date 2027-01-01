
let user_id = sessionStorage.getItem("userId");
if (!user_id) {
    user_id = -1;
}

async function setPage() {
    setTopBar(user_id);
}

setPage();