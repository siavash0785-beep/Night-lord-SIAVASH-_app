// ==========================================
// NIGHT LORD SIAWASH
// Main Website JavaScript
// ==========================================

const API_URL = "";
const APP_NAME = "NIGHT LORD SIAWASH";

const serverSelect = document.getElementById("serverSelect");
const phoneInput = document.getElementById("phone");
const generateButton = document.getElementById("generateButton");
const codeBox = document.getElementById("codeBox");


// ------------------------------------------
// Generate Pair Code
// ------------------------------------------

async function generatePairCode() {

    const phone = phoneInput.value.trim();
    const server = serverSelect.value;

    if (!server) {
        showMessage(
            "⚠️ Please select a server first.",
            "warning"
        );
        return;
    }

    if (!/^[0-9]{8,15}$/.test(phone)) {
        showMessage(
            "⚠️ Please enter a valid WhatsApp number.",
            "warning"
        );
        return;
    }

    showMessage(
        "⏳ Connecting to server...",
        "loading"
    );

    /*
     * Backend connection will be added here.
     *
     * Example later:
     *
     * const response = await fetch(
     *     `${API_URL}/pair`,
     *     {
     *         method: "POST",
     *         headers: {
     *             "Content-Type": "application/json"
     *         },
     *         body: JSON.stringify({
     *             phone: phone,
     *             server: server
     *         })
     *     }
     * );
     *
     * const data = await response.json();
     *
     * if (data.code) {
     *     showMessage(
     *         "Pair Code: " + data.code,
     *         "success"
     *     );
     * }
     */

    setTimeout(() => {

        showMessage(
            "✓ Server selected successfully.<br><br>" +
            "<small>Secure WhatsApp backend will be connected in the next step.</small>",
            "success"
        );

    }, 800);
}


// ------------------------------------------
// Display Message
// ------------------------------------------

function showMessage(message, type) {

    codeBox.innerHTML = message;

    codeBox.className = "code-box";

    if (type === "success") {
        codeBox.classList.add("success");
    }

    if (type === "warning") {
        codeBox.classList.add("warning");
    }

    if (type === "loading") {
        codeBox.classList.add("warning");
    }
}


// ------------------------------------------
// Button Event
// ------------------------------------------

if (generateButton) {

    generateButton.addEventListener(
        "click",
        generatePairCode
    );

}
