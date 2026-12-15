
const gameFoods = [
    ...["apple", "banana", "carrot", "milk", "orange"]
        .map(id => {
            const food = foods.find(item => item.id === id);

            return {
                id: food.id,
                name: food.name,
                color: food.color,
                healthy: true
            };
        }),

    {
        id: "chips",
        name: {
            kn: "ಚಿಪ್ಸ್",
            en: "Potato Chips"
        },
        color: "#FFF0CB",
        healthy: false
    },

    {
        id: "candy",
        name: {
            kn: "ಮಿಠಾಯಿ",
            en: "Candy"
        },
        color: "#F5E1ED",
        healthy: false
    },

    {
        id: "soda",
        name: {
            kn: "ಸಿಹಿ ತಂಪು ಪಾನೀಯ",
            en: "Soft Drink"
        },
        color: "#FBE0DA",
        healthy: false
    },

    {
        id: "fries",
        name: {
            kn: "ಫ್ರೆಂಚ್ ಫ್ರೈಸ್",
            en: "French Fries"
        },
        color: "#FFE9BF",
        healthy: false
    },

    {
        id: "doughnut",
        name: {
            kn: "ಡೋನಟ್",
            en: "Doughnut"
        },
        color: "#F4E0E9",
        healthy: false
    }
];

const gameIllustrations = {
    apple: `
        <path d="M70 30C28 5 20 48 42 79
                 Q56 98 70 84Q88 98 104 76
                 C126 36 98 10 70 30Z"
              fill="#DF6454"/>

        <path d="M70 30Q63 12 76 7"
              stroke="#704E31" stroke-width="5"
              fill="none" stroke-linecap="round"/>

        <path d="M73 20Q80 1 101 10
                 Q94 29 73 20"
              fill="#438B45"/>

        <ellipse cx="48" cy="42" rx="5" ry="10"
                 fill="#FF9C8D"
                 transform="rotate(25 48 42)"/>
    `,

    banana: `
        <path d="M34 17Q35 70 100 57L115 49
                 Q110 93 67 91Q20 83 24 19Z"
              fill="#ECC14B"
              stroke="#D3A33B" stroke-width="2"/>

        <path d="M30 23Q26 77 85 79"
              stroke="#FFF0A0" stroke-width="6"
              fill="none" stroke-linecap="round"/>

        <rect x="24" y="10" width="13"
              height="12" rx="3"
              fill="#7E8841"/>

        <path d="M108 57L115 49L116 58Z"
              fill="#795438"/>
    `,

    carrot: `
        <g transform="rotate(25 70 50)">
            <path d="M49 30Q70 22 91 30
                     Q84 63 70 94
                     Q53 65 49 30"
                  fill="#F09239"/>

            <path d="M62 29L51 7
                     M70 28V3
                     M77 29L91 9"
                  stroke="#4E984F"
                  stroke-width="8"
                  stroke-linecap="round"/>

            <path d="M54 43H67
                     M70 57H83
                     M61 72H71"
                  stroke="#D77B2F"
                  stroke-width="3"
                  stroke-linecap="round"/>
        </g>
    `,

    milk: `
        <path d="M42 27H97L91 88H48Z"
              fill="#FFFFFF"
              stroke="#A5BDCD"
              stroke-width="2"/>

        <ellipse cx="69.5" cy="27"
                 rx="27.5" ry="7"
                 fill="#FFFFFF"
                 stroke="#A5BDCD"
                 stroke-width="2"/>

        <path d="M47 47H92L88 85H51Z"
              fill="#F8F8F1"/>

        <path d="M48 35L53 77"
              stroke="#D6E8F3"
              stroke-width="4"
              stroke-linecap="round"/>

        <ellipse cx="69.5" cy="28"
                 rx="22" ry="4"
                 fill="#F7F6E9"/>
    `,

    orange: `
        <circle cx="70" cy="55" r="35"
                fill="#F39B37"/>

        <path d="M70 22Q78 2 100 12
                 Q93 29 70 22"
              fill="#4C914A"/>

        <ellipse cx="51" cy="40"
                 rx="6" ry="10"
                 fill="#FFC570"
                 transform="rotate(30 51 40)"/>

        <g fill="#D9822A">
            <circle cx="49" cy="38" r="1.5"/>
            <circle cx="44" cy="59" r="1.5"/>
            <circle cx="60" cy="75" r="1.5"/>
            <circle cx="88" cy="64" r="1.5"/>
            <circle cx="90" cy="41" r="1.5"/>
            <circle cx="73" cy="49" r="1.5"/>
            <circle cx="72" cy="79" r="1.5"/>
        </g>
    `,

    chips: `
        <path d="M35 8H105L115 95H25Z"
              fill="#E4A33E"
              stroke="#C78532"
              stroke-width="2"
              stroke-linejoin="round"/>

        <path d="M35 16H105
                 M27 87H113"
              stroke="#BD7932"
              stroke-width="5"/>

        <rect x="37" y="26"
              width="66" height="49"
              rx="12"
              fill="#FFF0BC"/>

        <g fill="#F2C55C"
           stroke="#D69A34"
           stroke-width="1.6">

            <ellipse cx="52" cy="48"
                     rx="12" ry="17"
                     transform="rotate(-23 52 48)"/>

            <ellipse cx="72" cy="56"
                     rx="13" ry="17"
                     transform="rotate(15 72 56)"/>

            <ellipse cx="89" cy="45"
                     rx="10" ry="15"
                     transform="rotate(30 89 45)"/>

        </g>
    `,

    candy: `
        <g transform="rotate(-18 70 52)">

            <path d="M44 40L15 24
                     L19 51L15 79
                     L45 65Z"
                  fill="#BD83D2"/>

            <path d="M96 40L125 24
                     L121 51L125 79
                     L96 65Z"
                  fill="#BD83D2"/>

            <rect x="37" y="30"
                  width="66" height="48"
                  rx="22"
                  fill="#E8789A"/>

            <path d="M47 37L69 73
                     M68 32L94 71
                     M87 35L101 55"
                  stroke="#FFD9E3"
                  stroke-width="9"
                  stroke-linecap="round"/>

            <path d="M20 30L35 47
                     M20 72L35 57
                     M120 30L105 47
                     M120 72L105 57"
                  stroke="#9C60B7"
                  stroke-width="2"
                  fill="none"/>

        </g>
    `,

    soda: `
        <rect x="44" y="12"
              width="52" height="82"
              rx="9"
              fill="#D95B53"/>

        <ellipse cx="70" cy="12"
                 rx="26" ry="7"
                 fill="#C2CBCE"/>

        <ellipse cx="70" cy="12"
                 rx="11" ry="3"
                 fill="#8D9B9F"/>

        <rect x="67" y="9"
              width="13" height="5"
              rx="2.5"
              fill="#E2E7E8"/>

        <path d="M44 46
                 Q70 29 96 44
                 V64Q70 49 44 68Z"
              fill="#FFFFFF"/>

        <path d="M51 22V39"
              stroke="#F3978C"
              stroke-width="5"
              stroke-linecap="round"/>

        <ellipse cx="70" cy="92"
                 rx="25" ry="4"
                 fill="#AAB7BA"/>
    `,

    fries: `
        <g fill="#F4C554"
           stroke="#DDA33C"
           stroke-width="1.5">

            <rect x="34" y="13"
                  width="13" height="55"
                  rx="3"
                  transform="rotate(-13 40 40)"/>

            <rect x="50" y="4"
                  width="14" height="61"
                  rx="3"
                  transform="rotate(-5 57 34)"/>

            <rect x="69" y="9"
                  width="14" height="57"
                  rx="3"/>

            <rect x="88" y="15"
                  width="14" height="51"
                  rx="3"
                  transform="rotate(12 95 40)"/>

            <rect x="58" y="23"
                  width="13" height="43"
                  rx="3"
                  fill="#FFD877"/>

        </g>

        <path d="M27 45
                 Q70 61 113 45
                 L101 96H39Z"
              fill="#E36B55"/>

        <path d="M36 60Q70 73 104 60"
              stroke="#F59C81"
              stroke-width="4"
              fill="none"/>

        <circle cx="70" cy="78"
                r="11"
                fill="#FFD66F"/>
    `,

    doughnut: `
        <circle cx="70" cy="53"
                r="43"
                fill="#C78B4C"/>

        <circle cx="70" cy="49"
                r="39"
                fill="#E6AD70"/>

        <path d="M70 12
                 C93 9 111 29 107 46
                 Q117 59 104 71
                 Q104 87 87 85
                 Q70 97 55 85
                 Q33 86 34 67
                 Q20 51 33 39
                 Q34 17 55 18
                 Q62 10 70 12Z"
              fill="#E889AE"/>

        <circle cx="70" cy="51"
                r="15"
                fill="#C78B4C"/>

        <circle cx="70" cy="50"
                r="11"
                fill="#F4E0E9"/>

        <g stroke-width="4"
           stroke-linecap="round">

            <path d="M47 29L53 34
                     M89 25L95 29
                     M92 72L98 77"
                  stroke="#FFF1BC"/>

            <path d="M38 53L44 49
                     M70 24L73 31
                     M55 76L61 72"
                  stroke="#FFFFFF"/>

            <path d="M91 48L97 44
                     M76 79L80 72
                     M45 66L49 62"
                  stroke="#B75DA0"/>

        </g>
    `
};

const gameBoard =
    document.getElementById("game-board");

const gameResult =
    document.getElementById("game-result");

const draggableFood =
    document.getElementById("draggable-food");

const foodArt =
    document.getElementById("game-food-art");

const foodName =
    document.getElementById("game-food-name");

const roundLabel =
    document.getElementById("round-label");

const starCount =
    document.getElementById("star-count");

const progressTrack =
    document.getElementById("progress-track");

const progressFill =
    document.getElementById("progress-fill");

const feedback =
    document.getElementById("game-feedback");

const feedbackIcon =
    document.getElementById("feedback-icon");

const feedbackMessage =
    document.getElementById("feedback-message");

const resultStars =
    document.getElementById("result-stars");

const resultScore =
    document.getElementById("result-score");

const resultTitle =
    document.getElementById("result-title");

const baskets = Array.from(
    document.querySelectorAll("[data-basket]")
);

let gameQueue = [];
let currentIndex = 0;
let earnedStars = 0;

let gameState = "playing";
let feedbackState = "";
let nextTimer = null;

let dragState = null;

function gameText(key) {
    return translations[currentLanguage][key];
}

function starSVG() {
    return `
        <svg viewBox="0 0 32 32"
             aria-hidden="true">

            <path d="M16 2L20 11L30 12
                     L23 19L25 29L16 24
                     L7 29L9 19L2 12
                     L12 11Z"
                  fill="#F4BD4D"
                  stroke="#D99B32"
                  stroke-width="1.5"/>

        </svg>
    `;
}

function renderGameIllustration(id) {
    return `
        <svg viewBox="0 0 140 105"
             xmlns="http://www.w3.org/2000/svg"
             aria-hidden="true"
             focusable="false">

            <ellipse cx="70" cy="97"
                     rx="40" ry="5"
                     fill="#000000"
                     opacity=".07"/>

            ${gameIllustrations[id] || ""}

        </svg>
    `;
}

function shuffleFoods(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function updateProgress() {
    const total = gameQueue.length;

    roundLabel.textContent =
        `${gameText("round")} ` +
        `${Math.min(currentIndex + 1, total)} / ${total}`;

    starCount.textContent =
        `${earnedStars} / ${total}`;

    progressTrack.setAttribute(
        "aria-valuemax",
        String(total)
    );

    progressTrack.setAttribute(
        "aria-valuenow",
        String(earnedStars)
    );

    progressTrack.setAttribute(
        "aria-label",
        gameText("gameProgress")
    );

    progressFill.style.width =
        `${earnedStars / total * 100}%`;
}

function setFeedback(type) {
    feedbackState = type;

    feedback.className = "game-feedback";

    if (type) {
        feedback.classList.add(type);
    }

    feedbackIcon.innerHTML =
        type === "correct" ? starSVG() : "";

    updateFeedbackText();
}

function updateFeedbackText() {
    if (feedbackState === "correct") {
        feedbackMessage.textContent =
            gameText("veryGood");
    } else if (feedbackState === "wrong") {
        feedbackMessage.textContent =
            gameText("tryAgain");
    } else {
        feedbackMessage.textContent = "";
    }
}

function clearBasketStyles() {
    baskets.forEach(basket => {
        basket.classList.remove(
            "drop-target",
            "correct-basket",
            "wrong-basket"
        );
    });
}

function setControlsLocked(locked) {
    draggableFood.classList.toggle(
        "locked",
        locked
    );

    baskets.forEach(basket => {
        basket.setAttribute(
            "aria-disabled",
            String(locked)
        );
    });
}

function renderCurrentFood() {
    const food = gameQueue[currentIndex];

    if (!food) {
        return;
    }

    gameState = "playing";

    clearBasketStyles();
    setControlsLocked(false);
    setFeedback("");

    foodArt.innerHTML =
        renderGameIllustration(food.id);

    foodName.textContent =
        food.name[currentLanguage];

    draggableFood.style.setProperty(
        "--item-color",
        food.color
    );

    updateProgress();
}

function chooseBasket(choice) {
    if (gameState !== "playing") {
        return;
    }

    if (dragState) {
        finishDrag();
    }

    const food = gameQueue[currentIndex];

    if (!food) {
        return;
    }

    const chosenBasket = baskets.find(
        basket => basket.dataset.basket === choice
    );

    if (!chosenBasket) {
        return;
    }

    const correct =
        food.healthy === (choice === "healthy");

    clearBasketStyles();

    if (!correct) {
        void chosenBasket.offsetWidth;

        chosenBasket.classList.add(
            "wrong-basket"
        );

        setFeedback("wrong");

        return;
    }

    gameState = "transition";

    earnedStars += 1;

    chosenBasket.classList.add(
        "correct-basket"
    );

    setControlsLocked(true);
    setFeedback("correct");
    updateProgress();

    nextTimer = window.setTimeout(() => {
        nextTimer = null;

        currentIndex += 1;

        if (currentIndex >= gameQueue.length) {
            showResults();
        } else {
            renderCurrentFood();
        }
    }, 1500);
}

function showResults() {
    gameState = "finished";

    gameBoard.hidden = true;
    gameResult.hidden = false;

    resultStars.innerHTML = Array.from(
        { length: earnedStars },
        () => starSVG()
    ).join("");

    resultStars.querySelectorAll("svg")
        .forEach((star, index) => {
            star.style.animationDelay =
                `${index * 65}ms`;
        });

    updateResultText();

    resultTitle.focus();
}

function updateResultText() {
    resultScore.textContent =
        `${earnedStars} / ${gameQueue.length} ` +
        gameText("starsEarned");
}

function startGame() {
    if (nextTimer !== null) {
        window.clearTimeout(nextTimer);
        nextTimer = null;
    }

    finishDrag();

    gameQueue = shuffleFoods(gameFoods);

    currentIndex = 0;
    earnedStars = 0;

    gameState = "playing";

    gameBoard.hidden = false;
    gameResult.hidden = true;

    resultStars.innerHTML = "";

    renderCurrentFood();
}

function getBasketAt(x, y) {
    const element = document.elementFromPoint(x, y);

    return element
        ? element.closest("[data-basket]")
        : null;
}

function positionGhost(x, y) {
    if (!dragState || !dragState.ghost) {
        return;
    }

    const left = x - dragState.offsetX;
    const top = y - dragState.offsetY;

    dragState.ghost.style.transform =
        `translate3d(${left}px, ${top}px, 0)`;
}

function createDragGhost() {
    const ghost = draggableFood.cloneNode(true);

    ghost.removeAttribute("id");

    ghost.querySelectorAll("[id]")
        .forEach(element => {
            element.removeAttribute("id");
        });

    ghost.classList.remove("dragging", "locked");
    ghost.classList.add("drag-ghost");

    ghost.setAttribute("aria-hidden", "true");

    ghost.style.width =
        `${dragState.width}px`;

    document.body.appendChild(ghost);

    dragState.ghost = ghost;
}

function startDrag(event) {
    if (gameState !== "playing" || dragState) {
        return;
    }

    if (!event.isPrimary || event.button !== 0) {
        return;
    }

    const rect =
        draggableFood.getBoundingClientRect();

    dragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top,
        width: rect.width,
        moved: false,
        ghost: null
    };

    draggableFood.setPointerCapture(
        event.pointerId
    );
}

function moveDrag(event) {
    if (!dragState ||
        event.pointerId !== dragState.pointerId) {
        return;
    }

    const distance = Math.hypot(
        event.clientX - dragState.startX,
        event.clientY - dragState.startY
    );

    if (!dragState.moved && distance < 6) {
        return;
    }

    if (!dragState.moved) {
        dragState.moved = true;

        createDragGhost();

        draggableFood.classList.add(
            "dragging"
        );
    }

    event.preventDefault();

    positionGhost(
        event.clientX,
        event.clientY
    );

    const target = getBasketAt(
        event.clientX,
        event.clientY
    );

    baskets.forEach(basket => {
        basket.classList.toggle(
            "drop-target",
            basket === target
        );
    });
}

function finishDrag() {
    if (!dragState) {
        return;
    }

    const state = dragState;

    dragState = null;

    if (state.ghost) {
        state.ghost.remove();
    }

    draggableFood.classList.remove(
        "dragging"
    );

    baskets.forEach(basket => {
        basket.classList.remove(
            "drop-target"
        );
    });

    if (draggableFood.hasPointerCapture(
        state.pointerId
    )) {
        draggableFood.releasePointerCapture(
            state.pointerId
        );
    }
}

function endDrag(event) {
    if (!dragState ||
        event.pointerId !== dragState.pointerId) {
        return;
    }

    const moved = dragState.moved;

    const target = moved
        ? getBasketAt(event.clientX, event.clientY)
        : null;

    finishDrag();

    if (target) {
        chooseBasket(target.dataset.basket);
    }
}

baskets.forEach(basket => {
    basket.addEventListener("click", () => {
        chooseBasket(basket.dataset.basket);
    });
});

draggableFood.addEventListener(
    "pointerdown",
    startDrag
);

draggableFood.addEventListener(
    "pointermove",
    moveDrag
);

draggableFood.addEventListener(
    "pointerup",
    endDrag
);

draggableFood.addEventListener(
    "pointercancel",
    finishDrag
);

draggableFood.addEventListener(
    "lostpointercapture",
    finishDrag
);

window.addEventListener(
    "blur",
    finishDrag
);

window.addEventListener(
    "resize",
    finishDrag
);

document.getElementById("play-again")
    .addEventListener("click", () => {
        startGame();
        baskets[0].focus();
    });

document.addEventListener(
    "languageChanged",
    () => {
        finishDrag();

        if (gameState === "finished") {
            updateResultText();
            return;
        }

        const food = gameQueue[currentIndex];

        if (food) {
            foodName.textContent =
                food.name[currentLanguage];
        }

        updateProgress();
        updateFeedbackText();
    }
);

startGame();
