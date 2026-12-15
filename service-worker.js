const CACHE_PREFIX = "putta-poshana-";
const CACHE_VERSION = "v1";

const CACHE_NAME =
    CACHE_PREFIX + CACHE_VERSION;

const APP_SCOPE =
    new URL(self.registration.scope);

const APP_FILES = [
    "./",
    "./index.html",
    "./manifest.json",
    "./favicon.svg",

    // Module pages
    "./pages/food-groups.html",
    "./pages/food-game.html",
    "./pages/balanced-plate.html",
    "./pages/quiz.html",
    "./pages/parents.html",

    // Stylesheets
    "./css/style.css",
    "./css/home.css",
    "./css/food-groups.css",
    "./css/food-game.css",
    "./css/balanced-plate.css",
    "./css/quiz.css",
    "./css/parents.css",

    // Application scripts
    "./js/app.js",
    "./js/pwa.js",
    "./js/food-illustrations.js",
    "./js/food-groups.js",
    "./js/food-game.js",
    "./js/balanced-plate.js",
    "./js/quiz.js",
    "./js/parents.js",

    // Data files
    "./data/foods.js",
    "./data/quiz.js",
    "./data/parents.js",

    // Application icons
    "./assets/icons/icon-192.png",
    "./assets/icons/icon-512.png",
    "./assets/icons/icon-maskable.png",

    // Homepage images
    "./assets/images/home/hero.webp",
    "./assets/images/home/food-groups.webp",
    "./assets/images/home/food-game.webp",
    "./assets/images/home/balanced-plate.webp",
    "./assets/images/home/quiz.webp",
    "./assets/images/home/parents.webp",

    // Food images
    "./assets/images/foods/apple.webp",
    "./assets/images/foods/banana.webp",
    "./assets/images/foods/mango.webp",
    "./assets/images/foods/orange.webp",
    "./assets/images/foods/carrot.webp",
    "./assets/images/foods/tomato.webp",
    "./assets/images/foods/spinach.webp",
    "./assets/images/foods/beetroot.webp",
    "./assets/images/foods/rice.webp",
    "./assets/images/foods/ragi.webp",
    "./assets/images/foods/wheat.webp",
    "./assets/images/foods/jowar.webp",
    "./assets/images/foods/toor.webp",
    "./assets/images/foods/moong.webp",
    "./assets/images/foods/chickpeas.webp",
    "./assets/images/foods/peas.webp",
    "./assets/images/foods/milk.webp",
    "./assets/images/foods/curd.webp",
    "./assets/images/foods/paneer.webp",
    "./assets/images/foods/buttermilk.webp",
    "./assets/images/foods/chips.webp",
    "./assets/images/foods/candy.webp",
    "./assets/images/foods/soda.webp",
    "./assets/images/foods/fries.webp",
    "./assets/images/foods/doughnut.webp"
];

const APP_URLS = APP_FILES.map(
    path => new URL(path, APP_SCOPE).href
);

const APP_URL_SET = new Set(APP_URLS);

// Cache all required files during installation
self.addEventListener("install", event => {
    event.waitUntil(
        (async () => {
            const cache =
                await caches.open(CACHE_NAME);

            const requests = APP_URLS.map(
                url => new Request(url, {
                    cache: "reload"
                })
            );

            await cache.addAll(requests);

            console.log(
                "Putta Poshana: Offline assets cached."
            );
        })()
    );
});

// Remove outdated application caches
self.addEventListener("activate", event => {
    event.waitUntil(
        (async () => {
            const cacheNames = await caches.keys();

            await Promise.all(
                cacheNames
                    .filter(name =>
                        name.startsWith(CACHE_PREFIX) &&
                        name !== CACHE_NAME
                    )
                    .map(name => caches.delete(name))
            );

            await self.clients.claim();

            console.log(
                "Putta Poshana: Service worker active."
            );
        })()
    );
});

async function serveAppFile(request) {
    const cache = await caches.open(CACHE_NAME);

    const url = new URL(request.url);

    // Ignore query parameters for known static assets
    url.search = "";
    url.hash = "";

    const cachedResponse =
        await cache.match(url.href);

    if (cachedResponse) {
        return cachedResponse;
    }

    const response = await fetch(request);

    if (response.ok) {
        await cache.put(
            url.href,
            response.clone()
        );
    }

    return response;
}

// Serve known application files from the cache
self.addEventListener("fetch", event => {
    const request = event.request;

    if (request.method !== "GET") {
        return;
    }

    const url = new URL(request.url);

    // Do not interfere with other websites
    // or external medical reference links
    if (
        url.origin !== APP_SCOPE.origin ||
        !url.pathname.startsWith(APP_SCOPE.pathname)
    ) {
        return;
    }

    url.search = "";
    url.hash = "";

    if (!APP_URL_SET.has(url.href)) {
        return;
    }

    event.respondWith(
        serveAppFile(request)
    );
});