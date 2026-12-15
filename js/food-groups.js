
function renderFoodIllustration(foodId) {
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
                border-radius: 10px;
                pointer-events: none;
                user-select: none;
            "
        >
    `;
}

let selectedFoodGroup = "fruits";

const categoryList =
    document.getElementById("food-category-list");

const foodGrid =
    document.getElementById("food-grid");

const groupHeading =
    document.getElementById("food-group-heading");

const foodCount =
    document.getElementById("food-count");

function renderCategories() {
    const language = currentLanguage;

    categoryList.setAttribute(
        "aria-label",
        translations[language].chooseFoodGroup
    );

    categoryList.innerHTML = foodGroups.map(group => {
        const active = selectedFoodGroup === group.id;

        return `
            <button
                type="button"
                class="food-category-button ${active ? "active" : ""}"
                data-group="${group.id}"
                aria-pressed="${active}"
                style="--category-color: ${group.color}"
            >

                <span class="food-category-icon">
                    ${renderFoodIllustration(group.illustration)}
                </span>

                <span>
                    ${group.name[language]}
                </span>

            </button>
        `;
    }).join("");
}

function updateCategorySelection() {
    categoryList.querySelectorAll("[data-group]")
        .forEach(button => {
            const isActive =
                button.dataset.group === selectedFoodGroup;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });
}

function renderFoods() {
    const language = currentLanguage;

    const group = foodGroups.find(
        item => item.id === selectedFoodGroup
    );

    if (!group) {
        return;
    }

    const filteredFoods = foods.filter(
        food => food.group === selectedFoodGroup
    );

    groupHeading.textContent =
        group.name[language];

    foodCount.textContent = language === "kn"
        ? `${filteredFoods.length} ಆಹಾರಗಳು`
        : `${filteredFoods.length} foods`;

    foodGrid.innerHTML = filteredFoods.map((food, index) => `
        <article
            class="food-item-card"
            style="
                --food-color: ${food.color};
                animation-delay: ${index * 45}ms;
            "
        >

            <div class="food-item-art">
                ${renderFoodIllustration(food.id)}
            </div>

            <div class="food-item-content">

                <h3>
                    ${food.name[language]}
                </h3>

                <p>
                    ${food.benefit[language]}
                </p>

            </div>

        </article>
    `).join("");
}

categoryList.addEventListener("click", event => {
    const button = event.target.closest("[data-group]");

    if (!button) {
        return;
    }

    const groupId = button.dataset.group;

    const validGroup = foodGroups.some(
        group => group.id === groupId
    );

    if (!validGroup) {
        return;
    }

    selectedFoodGroup = groupId;

    updateCategorySelection();
    renderFoods();
});

document.addEventListener("languageChanged", () => {
    renderCategories();
    renderFoods();
});

renderCategories();
renderFoods();
