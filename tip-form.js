// ===== SETUP: fill these in from your Google Form (see instructions) =====
const GOOGLE_FORM = {
    id: "1FAIpQLSdTYIcya61Ybty-Z1nLQuq66fKBP60N5IN3IKF1El5wk4lWKg",          // the long id between /d/e/ and /viewform
    fields: {
        name:   "entry.1630887389",    // Name
        recipe: "entry.228471283" ,    // Recipe Name
        tip:    "entry.416766116" ,    // Your Tip or Memory
        photo:  "entry.649051071"      // Photo Link (Optional)
    }
};
// =========================================================================

(function () {
    const dialog = document.getElementById("tip-dialog");
    const form = document.getElementById("tip-form");
    const status = document.getElementById("tip-status");
    const sendBtn = document.getElementById("tip-send");

    document.getElementById("open-tip-form").addEventListener("click", () => {
        status.textContent = "";
        status.className = "";
        dialog.showModal();
    });
    document.getElementById("tip-cancel").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (form.website.value) return; // spam bot filled the hidden field

        const data = new URLSearchParams();
        data.append(GOOGLE_FORM.fields.name, form.name.value.trim());
        data.append(GOOGLE_FORM.fields.recipe, form.recipe.value.trim());
        data.append(GOOGLE_FORM.fields.tip, form.tip.value.trim());
        data.append(GOOGLE_FORM.fields.photo, form.photo.value.trim());

        sendBtn.disabled = true;
        status.className = "";
        status.textContent = "Sending...";
        try {
            // Google doesn't allow reading the reply from another site, so no-cors is expected.
            await fetch("https://docs.google.com/forms/d/e/" + GOOGLE_FORM.id + "/formResponse", {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: data.toString()
            });
            form.reset();
            status.className = "ok";
            status.textContent = "Thank you! Your tip will show up once it's approved.";
        } catch (err) {
            status.className = "err";
            status.textContent = "Something went wrong. Please check your connection and try again.";
        } finally {
            sendBtn.disabled = false;
        }
    });
})();
