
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

            <path
                d="M16 2L20 11L30 12
                   L23 19L25 29L16 24
                   L7 29L9 19L2 12
                   L12 11Z"
                fill="#F4BD4D"
                stroke="#D99B32"
                stroke-width="1.5"
            />

        </svg>
    `;
}

function renderGameIllustration(foodId) {
    if (!/^[a-z]+$/.test(foodId)) {
        return "";
    }

    return `
        <img
            src="../assets/images/foods/${foodId}.webp"
            alt=""
            width="384"
            height="384"
            decoding="async"
            draggable="false"
            style="
                display: block;
                width: 100%;
                height: 100%;
                max-width: 100%;
                object-fit: contain;
                border-radius: 12px;
                pointer-events: none;
                user-select: none;
            "
        >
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

    progressFill.style.width = total
        ? `${earnedStars / total * 100}%`
        : "0%";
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

    ghost.classList.remove(
        "dragging",
        "locked"
    );

    ghost.classList.add("drag-ghost");

    ghost.setAttribute(
        "aria-hidden",
        "true"
    );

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
    if (
        !dragState ||
        event.pointerId !== dragState.pointerId
    ) {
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

    if (
        draggableFood.hasPointerCapture(
            state.pointerId
        )
    ) {
        draggableFood.releasePointerCapture(
            state.pointerId
        );
    }
}

function endDrag(event) {
    if (
        !dragState ||
        event.pointerId !== dragState.pointerId
    ) {
        return;
    }

    const moved = dragState.moved;

    const target = moved
        ? getBasketAt(
            event.clientX,
            event.clientY
        )
        : null;

    finishDrag();

    if (target) {
        chooseBasket(
            target.dataset.basket
        );
    }
}

baskets.forEach(basket => {
    basket.addEventListener("click", () => {
        chooseBasket(
            basket.dataset.basket
        );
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
