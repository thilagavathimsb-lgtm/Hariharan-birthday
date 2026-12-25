
const button = document.getElementById("surpriseBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {

    message.classList.add("show");

    button.textContent = "Surprise Opened! 🎉";
    button.disabled = true;

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("span");

        piece.style.position = "fixed";
        piece.style.top = "-15px";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.width = "9px";
        piece.style.height = "14px";

        piece.style.background = [
            "#ffd66b",
            "#ff9ecb",
            "#a99aff",
            "#9ff3dc"
        ][i % 4];

        piece.style.zIndex = "9999";
        piece.style.pointerEvents = "none";

        piece.style.animation =
            "fall 3.2s linear forwards";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 3500);
    }

});

const style = document.createElement("style");

style.textContent = `
@keyframes fall {
    to {
        transform: translateY(110vh) rotate(760deg);
        opacity: 0.9;
    }
}
`;

document.head.appendChild(style);
