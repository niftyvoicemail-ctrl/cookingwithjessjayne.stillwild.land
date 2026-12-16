// ===== Submit a Recipe: sends the popup form to your Google Form =====
// Everything lives inside one function, so it can't clash with other scripts.
(function () {
    const CONFIG = {
        id: "1FAIpQLSez3Szj8PCmomH612MxwZkQ3CEQZHV7E8_6pUuNx8EaguYUFg",   // the long id between /d/e/ and /viewform
        fields: {
            name:        "entry.1164382047",   // Your name
            title:       "entry.1215842109",   // Recipe name
            ingredients: "entry.99263935",     // Ingredients
            steps:       "entry.1162607721",   // Instructions
            story:       "entry.122631039",    // Story or who it came from
            photo:       "entry.2055964278"    // Photo link
        }
    };

    const dialog  = document.getElementById("recipe-dialog");
    const form    = document.getElementById("recipe-form");
    const status  = document.getElementById("recipe-status");
    const sendBtn = document.getElementById("recipe-send");

    document.getElementById("open-recipe-form").addEventListener("click", () => {
        status.textContent = "";
        status.className = "";
        dialog.showModal();
    });
    document.getElementById("recipe-cancel").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

    // The "true" makes this handler run first and stops any other script's handler on this form.
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (form.website.value) return; // spam bot filled the hidden field

        const data = new URLSearchParams();
        data.append(CONFIG.fields.name, form.name.value.trim());
        data.append(CONFIG.fields.title, form.title.value.trim());
        data.append(CONFIG.fields.ingredients, form.ingredients.value.trim());
        data.append(CONFIG.fields.steps, form.steps.value.trim());
        data.append(CONFIG.fields.story, form.story.value.trim());
        data.append(CONFIG.fields.photo, form.photo.value.trim());

        sendBtn.disabled = true;
        status.className = "";
        status.textContent = "Sending...";
        try {
            // Google doesn't allow reading the reply from another site, so no-cors is expected.
            await fetch("https://docs.google.com/forms/d/e/" + CONFIG.id + "/formResponse", {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: data.toString()
            });
            form.reset();
            status.className = "ok";
            status.textContent = "Thank you! We'll take a look at your recipe.";
        } catch (err) {
            status.className = "err";
            status.textContent = "Something went wrong. Please check your connection and try again.";
        } finally {
            sendBtn.disabled = false;
        }
    }, true);
})();
