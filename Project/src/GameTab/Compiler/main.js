const bloopWasm = await TeaVM.wasmGC.load("Compiler/LanguageCompiled/bloop.wasm");

console.log("Loaded Functions: ", bloopWasm.exports);

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");


async function getCode() {
    const params = new URLSearchParams(window.location.search);
    const game_id = params.get("id");

    const game = await loadGame(game_id);
    console.log("Loaded Game: ", game.code);
    return game.code;
}

function drawCommands(commands) {
    if (!commands) return;

    for (const cmd of commands) {
        drawObject(cmd);
    }
}

function renderFrame() {
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const commands = bloopWasm.exports.getDrawCommands?.();
        drawCommands(commands);
    }
    requestAnimationFrame(renderFrame);
}

function drawObject(cmd) {
    if (cmd.type === "rect") {
        ctx.fillStyle = cmd.color;
        ctx.fillRect(cmd.x, cmd.y, cmd.w, cmd.h);
    }

    if (cmd.type === "circle") {
        ctx.fillStyle = cmd.color;
        ctx.beginPath();
        ctx.arc(cmd.x, cmd.y, cmd.r, 0, 2 * Math.PI);
        ctx.fill();
    }
}

function getCanvasMousePos(event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    return { x, y };
}

async function initCanvas() {
    window.addEventListener("keydown", (event) => {
        let key = event.key.toUpperCase();
        if (bloopWasm.exports.setKeyDown) {
            if (key == " ") key = "SPACE";
            bloopWasm.exports.setKeyDown(key, true);
        }
    });
    window.addEventListener("keydown", (e) => {
        if (e.code === "Space") e.preventDefault();
    });
    window.addEventListener("keyup", (event) => {
        let key = event.key.toUpperCase();
        if (bloopWasm.exports.setKeyDown) {
            if (key == " ") key = "SPACE";
            bloopWasm.exports.setKeyDown(key, false);
        }
    });

    canvas.addEventListener("mousemove", (event) => {
        const pos = getCanvasMousePos(event);
        if (bloopWasm.exports.setPointerPos) {
            bloopWasm.exports.setPointerPos("X", pos.x);
            bloopWasm.exports.setPointerPos("Y", pos.y);
        }
    });



    const btn = document.getElementById("Start-Button");
    btn.addEventListener("click", async () => {
        if (bloopWasm.exports.main) {
            const code = await getCode();
            bloopWasm.exports.main([code]);
        }
    });
}

initCanvas();

requestAnimationFrame(renderFrame);