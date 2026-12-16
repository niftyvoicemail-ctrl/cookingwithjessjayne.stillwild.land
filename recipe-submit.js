// ===== SETUP: fill these in from your "Submit a Recipe" Google Form =====
const RECIPE_FORM = {
    id: "1FAIpQLSez3Szj8PCmomH612MxwZkQ3CEQZHV7E8_6pUuNx8EaguYUFg",          // the long id between /d/e/ and /viewform
    fields: {
        name:         "entry.1164382047",   // Your name
        title:        "entry.1215842109",   // Recipe name
        ingredients:  "entry.99263935",   // Ingredients
        steps:        "entry.1162607721",   // Instructions
        story:        "entry.122631039",   // Story or who it came from
        photo:        "entry.2055964278"    // Photo link
    }
};
// =========================================================================

(function () {
    const dialog = document.getElementById("recipe-dialog");
    const form = document.getElementById("recipe-form");
    const status = document.getElementById("recipe-status");
    const sendBtn = document.getElementById("recipe-send");

    document.getElementById("open-recipe-form").addEventListener("click", () => {
        status.textContent = "";
        status.className = "";
        dialog.showModal();
    });
    document.getElementById("recipe-cancel").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (form.website.value) return; // spam bot filled the hidden field

        if (RECIPE_FORM.id.includes("PASTE")) {
            status.className = "err";
            status.textContent = "This form isn't connected yet.";
            return;
        }

        const data = new URLSearchParams();
        data.append(RECIPE_FORM.fields.name, form.name.value.trim());
        data.append(RECIPE_FORM.fields.title, form.title.value.trim());
        data.append(RECIPE_FORM.fields.ingredients, form.ingredients.value.trim());
        data.append(RECIPE_FORM.fields.steps, form.steps.value.trim());
        data.append(RECIPE_FORM.fields.story, form.story.value.trim());
        data.append(RECIPE_FORM.fields.photo, form.photo.value.trim());

        sendBtn.disabled = true;
        status.className = "";
        status.textContent = "Sending...";
        try {
            // Google doesn't allow reading the reply from another site, so no-cors is expected.
            await fetch("https://docs.google.com/forms/d/e/" + RECIPE_FORM.id + "/formResponse", {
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
    });
})();
