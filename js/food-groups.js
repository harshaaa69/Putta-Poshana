
const foodIllustrations = {
    apple: `
        <path d="M70 30C28 5 20 48 42 79
                 Q56 98 70 84Q88 98 104 76
                 C126 36 98 10 70 30Z"
              fill="#DF6454"/>
        <path d="M70 30Q63 12 76 7"
              stroke="#704E31" stroke-width="5"
              fill="none" stroke-linecap="round"/>
        <path d="M73 20Q80 1 101 10Q94 29 73 20"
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
              height="12" rx="3" fill="#7E8841"/>
        <path d="M108 57L115 49L116 58Z"
              fill="#795438"/>
    `,

    mango: `
        <path d="M55 14Q97 5 105 50
                 Q108 81 66 88
                 Q28 92 34 53Q38 26 55 14Z"
              fill="#F0AA37"/>
        <path d="M64 15Q76 0 98 8
                 Q90 24 64 15"
              fill="#58994D"/>
        <ellipse cx="51" cy="39"
                 rx="7" ry="16" fill="#FFD070"
                 transform="rotate(20 51 39)"/>
        <path d="M93 31Q112 65 80 82"
              stroke="#DE902B" stroke-width="3"
              fill="none" stroke-linecap="round"/>
    `,

    orange: `
        <circle cx="70" cy="55" r="35"
                fill="#F39B37"/>
        <path d="M70 22Q78 2 100 12
                 Q93 29 70 22"
              fill="#4C914A"/>
        <ellipse cx="51" cy="40" rx="6" ry="10"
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

    carrot: `
        <g transform="rotate(25 70 50)">
            <path d="M49 30Q70 22 91 30
                     Q84 63 70 94
                     Q53 65 49 30"
                  fill="#F09239"/>
            <path d="M62 29L51 7
                     M70 28V3
                     M77 29L91 9"
                  stroke="#4E984F" stroke-width="8"
                  stroke-linecap="round"/>
            <path d="M54 43H67M70 57H83M61 72H71"
                  stroke="#D77B2F" stroke-width="3"
                  stroke-linecap="round"/>
        </g>
    `,

    tomato: `
        <path d="M70 28C30 7 14 46 33 73
                 Q49 94 70 87
                 Q94 94 109 70
                 C126 38 99 10 70 28Z"
              fill="#E45D50"/>
        <path d="M70 25L55 10L61 27
                 L42 34L63 35L70 47
                 L77 35L97 33L79 26L86 10Z"
              fill="#4B9149"/>
        <path d="M70 25L73 5"
              stroke="#397640" stroke-width="5"
              stroke-linecap="round"/>
        <ellipse cx="43" cy="48" rx="5" ry="11"
                 fill="#F99A87"/>
    `,

    spinach: `
        <path d="M70 91L69 20
                 M70 72L37 32
                 M71 70L105 24"
              stroke="#55974B" stroke-width="5"
              fill="none" stroke-linecap="round"/>
        <path d="M68 64Q26 66 24 19
                 Q66 9 68 64"
              fill="#579F55"/>
        <path d="M73 60Q71 13 113 11
                 Q125 51 73 60"
              fill="#438B45"/>
        <path d="M70 53Q42 20 71 2
                 Q101 22 70 53"
              fill="#74AC60"/>
        <path d="M70 52L71 14
                 M62 54L36 29
                 M80 52L109 20"
              stroke="#A5CC8A" stroke-width="2.5"
              fill="none"/>
    `,

    beetroot: `
        <path d="M69 30C20 21 23 77 62 84
                 L70 96L77 83
                 C116 76 120 24 69 30Z"
              fill="#A63E6D"/>
        <path d="M69 34L48 7M70 34L72 2
                 M73 34L100 8"
              stroke="#55974B" stroke-width="7"
              stroke-linecap="round"/>
        <path d="M36 12Q52 -2 58 23
                 Q42 32 36 12
                 M80 18Q91 -7 109 7
                 Q108 28 80 18"
              fill="#579D50"/>
        <path d="M40 53Q43 36 55 38"
              stroke="#D67EA0" stroke-width="5"
              fill="none" stroke-linecap="round"/>
    `,

    rice: `
        <ellipse cx="70" cy="46" rx="48" ry="28"
                 fill="#FFFFFF"/>
        <g stroke="#D9D5C7" stroke-width="1.4"
           stroke-linecap="round">
            <path d="M34 38L42 34M49 29L58 35
                     M64 25L70 34M80 28L88 24
                     M96 36L102 43
                     M35 50L44 46M54 46L63 50
                     M72 41L81 46M91 49L100 53
                     M45 57L52 62M64 57L72 52
                     M80 59L89 56"/>
        </g>
        <path d="M21 49Q70 71 119 49
                 Q115 87 70 91Q25 87 21 49"
              fill="#7197AE"/>
        <path d="M24 59Q70 82 116 59"
              stroke="#A7C4D5" stroke-width="4"
              fill="none"/>
    `,

    ragi: `
        <path d="M70 91V40
                 M70 62L38 24
                 M70 58L54 11
                 M70 56V9
                 M70 58L87 11
                 M70 62L103 24"
              stroke="#987B4B" stroke-width="3.5"
              fill="none" stroke-linecap="round"/>
        <g fill="#945940">
            ${Array.from({ length: 5 }, (_, i) => {
                const x = 38 + i * 16;
                const y = i === 0 || i === 4 ? 24 : 12;

                return `
                    <ellipse cx="${x}" cy="${y}"
                             rx="7" ry="15"
                             transform="rotate(${(i - 2) * 19}
                             ${x} ${y})"/>
                `;
            }).join("")}
        </g>
        <path d="M36 68Q70 56 104 68L97 88
                 Q70 100 43 88Z"
              fill="#BF956C"/>
        <ellipse cx="70" cy="67" rx="34" ry="10"
                 fill="#86523D"/>
        <g fill="#B48162">
            ${Array.from({ length: 18 }, (_, i) => `
                <circle cx="${43 + (i % 7) * 9}"
                        cy="${63 + Math.floor(i / 7) * 4}"
                        r="2.2"/>
            `).join("")}
        </g>
    `,

    wheat: `
        <path d="M45 92L49 22M70 94V12
                 M95 92L91 22"
              stroke="#B68B41" stroke-width="3.5"
              fill="none" stroke-linecap="round"/>
        ${[49, 70, 91].map((x, index) => {
            const offset = index === 1 ? 0 : 10;

            return `
                <g fill="#D7A447">
                    ${[16, 28, 40, 52].map(y => `
                        <ellipse cx="${x - 6}"
                                 cy="${y + offset}"
                                 rx="5.5" ry="10"
                                 transform="rotate(-35
                                 ${x - 6} ${y + offset})"/>
                        <ellipse cx="${x + 6}"
                                 cy="${y + offset}"
                                 rx="5.5" ry="10"
                                 transform="rotate(35
                                 ${x + 6} ${y + offset})"/>
                    `).join("")}
                </g>
            `;
        }).join("")}
        <path d="M69 85Q46 62 26 70Q45 88 69 85
                 M72 83Q93 63 113 72Q92 92 72 83"
              fill="#91A85D"/>
    `,

    jowar: `
        <path d="M70 94V39M70 79L40 61
                 M70 72L100 52"
              stroke="#73904A" stroke-width="4"
              fill="none" stroke-linecap="round"/>
        <path d="M69 82Q30 81 27 48
                 Q54 51 69 82
                 M74 76Q79 39 116 40
                 Q108 70 74 76"
              fill="#80A453"/>
        <g fill="#D8C595" stroke="#BCA575"
           stroke-width="0.8">
            ${Array.from({ length: 24 }, (_, i) => {
                const row = Math.floor(i / 5);
                const col = i % 5;

                return `
                    <circle cx="${50 + col * 10 + (row % 2) * 3}"
                            cy="${12 + row * 10}"
                            r="5.5"/>
                `;
            }).join("")}
        </g>
    `,

    toor: createBowl(
        "#E6B83F",
        "#F6D66C",
        "#BD8054",
        "split"
    ),

    moong: createBowl(
        "#C5AF41",
        "#E7D47B",
        "#7C9F72",
        "split"
    ),

    chickpeas: createBowl(
        "#C99B5D",
        "#E5BE85",
        "#B8845B",
        "round"
    ),

    peas: `
        <path d="M18 55Q70 8 122 42
                 Q111 89 53 91
                 Q25 90 18 55Z"
              fill="#579C4E"/>
        <path d="M27 54Q74 21 113 45
                 Q104 76 54 82
                 Q35 81 27 54Z"
              fill="#A4CC75"/>
        <g fill="#77AE53" stroke="#4F9245"
           stroke-width="1.5">
            <circle cx="42" cy="61" r="11"/>
            <circle cx="62" cy="55" r="12"/>
            <circle cx="84" cy="49" r="12"/>
            <circle cx="103" cy="45" r="9"/>
        </g>
        <path d="M119 43L130 31"
              stroke="#438540" stroke-width="4"
              stroke-linecap="round"/>
    `,

    milk: `
        <path d="M42 27H97L91 88H48Z"
              fill="#FFFFFF"
              stroke="#A5BDCD" stroke-width="2"/>
        <ellipse cx="69.5" cy="27" rx="27.5" ry="7"
                 fill="#FFFFFF"
                 stroke="#A5BDCD" stroke-width="2"/>
        <path d="M47 47H92L88 85H51Z"
              fill="#F8F8F1"/>
        <path d="M48 35L53 77"
              stroke="#D6E8F3" stroke-width="4"
              stroke-linecap="round"/>
        <ellipse cx="69.5" cy="28" rx="22" ry="4"
                 fill="#F7F6E9"/>
    `,

    curd: `
        <ellipse cx="70" cy="40" rx="49" ry="22"
                 fill="#FFFFFF"
                 stroke="#D9E0E1" stroke-width="2"/>
        <path d="M21 40Q70 60 119 40
                 Q115 85 70 90Q25 85 21 40Z"
              fill="#8EAFCE"/>
        <ellipse cx="70" cy="40" rx="42" ry="16"
                 fill="#FFFDF2"/>
        <path d="M45 40Q70 27 91 40
                 Q71 48 60 40"
              stroke="#E8E4D5" stroke-width="3"
              fill="none"/>
        <path d="M25 53Q70 74 115 53"
              stroke="#BFD5E8" stroke-width="4"
              fill="none"/>
    `,

    paneer: `
        <g stroke="#D7C8A4" stroke-width="1.5"
           stroke-linejoin="round">
            <path d="M27 48L54 32L83 47L55 65Z"
                  fill="#FFFDF0"/>
            <path d="M27 48V76L55 92V65Z"
                  fill="#E9DDBB"/>
            <path d="M55 65L83 47V74L55 92Z"
                  fill="#F3E8CA"/>

            <path d="M71 30L95 16L119 30L95 46Z"
                  fill="#FFFDF0"/>
            <path d="M71 30V54L95 69V46Z"
                  fill="#E9DDBB"/>
            <path d="M95 46L119 30V54L95 69Z"
                  fill="#F3E8CA"/>

            <path d="M31 22L52 10L72 22L52 35Z"
                  fill="#FFFDF0"/>
            <path d="M31 22V43L52 55V35Z"
                  fill="#E9DDBB"/>
            <path d="M52 35L72 22V43L52 55Z"
                  fill="#F3E8CA"/>
        </g>
    `,

    buttermilk: `
        <path d="M44 22H96L89 91H51Z"
              fill="#FFFFFF"
              stroke="#9ABEB4" stroke-width="2"/>
        <ellipse cx="70" cy="22" rx="26" ry="7"
                 fill="#FFFFFF"
                 stroke="#9ABEB4" stroke-width="2"/>
        <ellipse cx="70" cy="23" rx="21" ry="4"
                 fill="#F5F4E9"/>
        <path d="M49 45H91L87 87H53Z"
              fill="#F5F4E9"/>
        <path d="M50 30L56 79"
              stroke="#E0F0EB" stroke-width="4"
              stroke-linecap="round"/>
        <g fill="#639A58">
            <circle cx="60" cy="23" r="1.4"/>
            <circle cx="73" cy="21" r="1.4"/>
            <circle cx="82" cy="24" r="1.4"/>
        </g>
    `
};

function createBowl(baseColor, lightColor, bowlColor, shape) {
    const grains = Array.from({ length: 35 }, (_, i) => {
        const row = Math.floor(i / 7);
        const col = i % 7;

        const x = 37 + col * 11 + (row % 2) * 3;
        const y = 30 + row * 6;

        if (shape === "split") {
            return `
                <ellipse cx="${x}" cy="${y}"
                         rx="5" ry="3.5"
                         fill="${i % 3 === 0
                             ? lightColor : baseColor}"
                         transform="rotate(${i * 19}
                         ${x} ${y})"/>
            `;
        }

        return `
            <circle cx="${x}" cy="${y}"
                    r="5"
                    fill="${i % 3 === 0
                        ? lightColor : baseColor}"/>
        `;
    }).join("");

    return `
        <ellipse cx="70" cy="44" rx="48" ry="25"
                 fill="${baseColor}"/>

        ${grains}

        <path d="M22 47Q70 68 118 47
                 Q114 88 70 92Q26 88 22 47Z"
              fill="${bowlColor}"/>

        <path d="M26 58Q70 79 114 58"
              stroke="#FFFFFF" stroke-opacity=".35"
              stroke-width="4" fill="none"/>
    `;
}

function renderFoodIllustration(foodId) {
    return `
        <svg viewBox="0 0 140 105"
             xmlns="http://www.w3.org/2000/svg"
             aria-hidden="true"
             focusable="false">

            <ellipse cx="70" cy="96"
                     rx="42" ry="5"
                     fill="#000000"
                     opacity=".07"/>

            ${foodIllustrations[foodId] || ""}
        </svg>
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

    categoryList.innerHTML = foodGroups.map(group => `
        <button type="button"
                class="food-category-button
                    ${selectedFoodGroup === group.id
                        ? "active" : ""}"
                data-group="${group.id}"
                aria-pressed="${selectedFoodGroup === group.id}"
                style="--category-color: ${group.color}">

            <span class="food-category-icon">
                ${renderFoodIllustration(group.illustration)}
            </span>

            <span>${group.name[language]}</span>

        </button>
    `).join("");
}

function updateCategorySelection() {
    categoryList.querySelectorAll("[data-group]")
        .forEach(button => {
            const isActive =
                button.dataset.group === selectedFoodGroup;

            button.classList.toggle("active", isActive);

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

    const filteredFoods = foods.filter(
        food => food.group === selectedFoodGroup
    );

    groupHeading.textContent = group.name[language];

    foodCount.textContent = language === "kn"
        ? `${filteredFoods.length} ಆಹಾರಗಳು`
        : `${filteredFoods.length} foods`;

    foodGrid.innerHTML = filteredFoods.map((food, index) => `
        <article class="food-item-card"
                 style="--food-color: ${food.color};
                        animation-delay: ${index * 45}ms">

            <div class="food-item-art">
                ${renderFoodIllustration(food.id)}
            </div>

            <div class="food-item-content">

                <h3>${food.name[language]}</h3>

                <p>${food.benefit[language]}</p>

            </div>

        </article>
    `).join("");
}

categoryList.addEventListener("click", event => {
    const button = event.target.closest("[data-group]");

    if (!button) {
        return;
    }

    selectedFoodGroup = button.dataset.group;

    updateCategorySelection();
    renderFoods();
});

document.addEventListener("languageChanged", () => {
    renderCategories();
    renderFoods();
});

renderCategories();
renderFoods();
