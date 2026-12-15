
const plateGroupOrder = [
    "cereals",
    "pulses",
    "vegetables",
    "fruits",
    "dairy"
];

const plateGroups = plateGroupOrder.map(id =>
    foodGroups.find(group => group.id === id)
);

const thali = document.getElementById("thali");

const plateCount =
    document.getElementById("plate-count");

const plateProgressTrack =
    document.getElementById("plate-progress-track");

const plateProgressFill =
    document.getElementById("plate-progress-fill");

const plateCategoryList =
    document.getElementById("plate-category-list");

const plateFoodOptions =
    document.getElementById("plate-food-options");

const plateGroupHeading =
    document.getElementById("plate-group-heading");

const plateFeedback =
    document.getElementById("plate-feedback");

const plateFeedbackIcon =
    document.getElementById("plate-feedback-icon");

const plateFeedbackText =
    document.getElementById("plate-feedback-text");

const resetPlateButton =
    document.getElementById("reset-plate");

let activePlateGroup = "cereals";

let selectedPlateFoods = {};

let plateMessage = "initial";

function plateText(key) {
    return translations[currentLanguage][key];
}

function checkIcon() {
    return `
        <svg viewBox="0 0 24 24"
             aria-hidden="true">

            <path d="M5 12L10 17L19 7"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

        </svg>
    `;
}

function plusIcon() {
    return `
        <svg viewBox="0 0 24 24"
             class="empty-slot-art"
             aria-hidden="true">

            <path d="M12 4V20M4 12H20"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"/>

        </svg>
    `;
}

function plateStarIcon() {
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

function getSelectedCount() {
    return plateGroups.filter(group =>
        Boolean(selectedPlateFoods[group.id])
    ).length;
}

function isPlateComplete() {
    return getSelectedCount() === plateGroups.length;
}

function renderThali() {
    const language = currentLanguage;

    thali.classList.toggle(
        "complete",
        isPlateComplete()
    );

    thali.setAttribute(
        "aria-label",
        plateText("plateTitle")
    );

    thali.innerHTML = plateGroups.map(group => {
        const food = selectedPlateFoods[group.id];

        const isActive =
            activePlateGroup === group.id;

        const label = food
            ? food.name[language]
            : group.name[language];

        const accessibleLabel = food
            ? `${group.name[language]}: ${food.name[language]}`
            : `${group.name[language]}: ${plateText("emptySlot")}`;

        return `
            <button type="button"
                    class="thali-slot
                        ${food ? "filled" : ""}
                        ${isActive ? "active" : ""}"
                    data-slot="${group.id}"
                    aria-pressed="${isActive}"
                    aria-label="${accessibleLabel}"
                    style="--slot-color: ${
                        food ? food.color : group.color
                    }">

                ${food ? `
                    <span class="slot-check">
                        ${checkIcon()}
                    </span>
                ` : ""}

                <span class="slot-art">
                    ${food
                        ? renderFoodIllustration(food.id)
                        : plusIcon()}
                </span>

                <span class="slot-label">
                    ${label}
                </span>

            </button>
        `;
    }).join("");
}

function renderPlateCategories() {
    const language = currentLanguage;

    plateCategoryList.setAttribute(
        "aria-label",
        plateText("chooseFoodGroup")
    );

    plateCategoryList.innerHTML =
        plateGroups.map(group => {
            const isActive =
                activePlateGroup === group.id;

            const isFilled =
                Boolean(selectedPlateFoods[group.id]);

            return `
                <button type="button"
                        class="plate-category-button
                            ${isActive ? "active" : ""}"
                        data-plate-group="${group.id}"
                        aria-pressed="${isActive}"
                        style="--category-color: ${group.color}">

                    ${isFilled ? `
                        <span class="category-check">
                            ${checkIcon()}
                        </span>
                    ` : ""}

                    <span class="category-art">
                        ${renderFoodIllustration(
                            group.illustration
                        )}
                    </span>

                    <span class="category-name">
                        ${group.name[language]}
                    </span>

                </button>
            `;
        }).join("");
}

function renderPlateFoodOptions() {
    const language = currentLanguage;

    const group = plateGroups.find(
        item => item.id === activePlateGroup
    );

    const groupFoods = foods.filter(
        food => food.group === activePlateGroup
    );

    const selectedFood =
        selectedPlateFoods[activePlateGroup];

    plateGroupHeading.textContent =
        group.name[language];

    plateFoodOptions.innerHTML =
        groupFoods.map(food => {
            const isSelected =
                selectedFood?.id === food.id;

            return `
                <button type="button"
                        class="plate-food-button
                            ${isSelected ? "selected" : ""}"
                        data-plate-food="${food.id}"
                        aria-pressed="${isSelected}"
                        style="--food-color: ${food.color}">

                    ${isSelected ? `
                        <span class="plate-option-check">
                            ${checkIcon()}
                        </span>
                    ` : ""}

                    <span class="plate-option-art">

                        ${renderFoodIllustration(food.id)}

                    </span>

                    <span class="plate-option-name">

                        ${food.name[language]}

                    </span>

                </button>
            `;
        }).join("");
}

function updatePlateProgress() {
    const count = getSelectedCount();

    const total = plateGroups.length;

    plateCount.textContent =
        `${count} / ${total}`;

    plateProgressTrack.setAttribute(
        "aria-valuenow",
        String(count)
    );

    plateProgressTrack.setAttribute(
        "aria-valuemax",
        String(total)
    );

    plateProgressTrack.setAttribute(
        "aria-label",
        plateText("plateProgress")
    );

    plateProgressFill.style.width =
        `${count / total * 100}%`;
}

function updatePlateFeedback() {
    const complete = isPlateComplete();

    plateFeedback.classList.toggle(
        "complete",
        complete
    );

    if (complete) {
        if (!plateFeedbackIcon.innerHTML) {
            plateFeedbackIcon.innerHTML =
                plateStarIcon();
        }

        plateFeedbackText.textContent =
            plateText("plateComplete");

        return;
    }

    plateFeedbackIcon.innerHTML = "";

    if (plateMessage === "added") {
        plateFeedbackText.textContent =
            plateText("foodAdded");
    } else {
        plateFeedbackText.textContent =
            plateText("plateEmptyMessage");
    }
}

function renderPlate() {
    renderThali();
    renderPlateCategories();
    renderPlateFoodOptions();
    updatePlateProgress();
    updatePlateFeedback();
}

function selectPlateGroup(groupId) {
    const validGroup = plateGroups.some(
        group => group.id === groupId
    );

    if (!validGroup) {
        return;
    }

    activePlateGroup = groupId;

    renderPlate();
}

function addFoodToPlate(foodId) {
    const food = foods.find(
        item => item.id === foodId
    );

    if (!food || food.group !== activePlateGroup) {
        return;
    }

    const wasComplete = isPlateComplete();

    selectedPlateFoods[food.group] = food;

    plateMessage = "added";

    renderPlate();

    const selectedButton =
        plateFoodOptions.querySelector(
            `[data-plate-food="${foodId}"]`
        );

    selectedButton?.focus({
        preventScroll: true
    });

    if (!wasComplete && isPlateComplete()) {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        thali.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "center"
        });
    }
}

function resetPlate() {
    selectedPlateFoods = {};

    activePlateGroup = "cereals";

    plateMessage = "initial";

    renderPlate();

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    thali.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center"
    });
}

plateCategoryList.addEventListener("click", event => {
    const button = event.target.closest(
        "[data-plate-group]"
    );

    if (!button) {
        return;
    }

    const groupId = button.dataset.plateGroup;

    selectPlateGroup(groupId);

    plateCategoryList.querySelector(
        `[data-plate-group="${groupId}"]`
    )?.focus({
        preventScroll: true
    });
});

thali.addEventListener("click", event => {
    const button = event.target.closest(
        "[data-slot]"
    );

    if (!button) {
        return;
    }

    const groupId = button.dataset.slot;

    selectPlateGroup(groupId);

    thali.querySelector(
        `[data-slot="${groupId}"]`
    )?.focus({
        preventScroll: true
    });
});

plateFoodOptions.addEventListener("click", event => {
    const button = event.target.closest(
        "[data-plate-food]"
    );

    if (!button) {
        return;
    }

    addFoodToPlate(
        button.dataset.plateFood
    );
});

resetPlateButton.addEventListener(
    "click",
    resetPlate
);

document.addEventListener(
    "languageChanged",
    renderPlate
);

renderPlate();
