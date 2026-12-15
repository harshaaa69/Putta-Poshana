(() => {
    "use strict";

    if (!("serviceWorker" in navigator)) {
        console.info(
            "Service workers are not supported."
        );

        return;
    }

    if (!window.isSecureContext) {
        console.info(
            "PWA requires HTTPS or localhost."
        );

        return;
    }

    const currentScript = document.currentScript;

    if (!currentScript) {
        return;
    }

    const appRoot = new URL(
        "../",
        currentScript.src
    );

    const serviceWorkerURL = new URL(
        "service-worker.js",
        appRoot
    );

    async function registerPWA() {
        try {
            const registration =
                await navigator.serviceWorker.register(
                    serviceWorkerURL.href,
                    {
                        scope: appRoot.href,
                        updateViaCache: "none"
                    }
                );

            console.info(
                "Putta Poshana PWA registered:",
                registration.scope
            );

            await navigator.serviceWorker.ready;

            console.info(
                "Putta Poshana is ready for offline use."
            );

        } catch (error) {
            console.error(
                "PWA registration failed:",
                error
            );
        }
    }

    if (document.readyState === "complete") {
        registerPWA();
    } else {
        window.addEventListener(
            "load",
            registerPWA,
            { once: true }
        );
    }
})();