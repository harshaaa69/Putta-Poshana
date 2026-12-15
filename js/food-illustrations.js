
function renderFoodIllustration(foodId) {
    const validId = /^[a-z]+$/.test(foodId);

    if (!validId) {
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
