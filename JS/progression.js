// ==========================================
// MODULE: GLOBAL PROGRESSION
// ID: SYS-PROGRESSION
// VERSION: 1.0.0
// ==========================================

window.Progression = (() => {

    const STORAGE_KEY = "sweetpoison_layer";

    const VALID_LAYERS = [
        "principal",
        "alternate",
        "alternate2"
    ];

    let currentLayer = "principal";


    function getLayer() {
        return currentLayer;
    }


    function setLayer(layer) {

        if (!VALID_LAYERS.includes(layer)) {
            console.warn("Invalid Sweetpoison layer:", layer);
            return false;
        }

        currentLayer = layer;

        try {
            localStorage.setItem(STORAGE_KEY, layer);
        } catch (error) {
            console.warn("Could not save progression:", error);
        }

        applyToPage();

        window.dispatchEvent(
            new CustomEvent("sweetpoison:layerchange", {
                detail: { layer: currentLayer }
            })
        );

        return true;
    }


    function applyToPage() {

        document.querySelectorAll("[data-layer]").forEach(section => {

            const isActive = section.dataset.layer === currentLayer;

            section.classList.toggle("active", isActive);

        });

        document.documentElement.dataset.currentLayer = currentLayer;
    }


    function load() {

        try {
            const savedLayer = localStorage.getItem(STORAGE_KEY);

            if (VALID_LAYERS.includes(savedLayer)) {
                currentLayer = savedLayer;
            }
        } catch (error) {
            console.warn("Could not load progression:", error);
        }

        applyToPage();
    }


    // Synchronize layer changes across browser tabs.
    window.addEventListener("storage", event => {

        if (event.key !== STORAGE_KEY) return;

        if (VALID_LAYERS.includes(event.newValue)) {
            currentLayer = event.newValue;
            applyToPage();
        }

    });


    load();

    return {
        getLayer,
        setLayer,
        applyToPage
    };

})();
