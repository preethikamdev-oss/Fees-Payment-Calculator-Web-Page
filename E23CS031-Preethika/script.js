const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const resultDiv = document.getElementById("result");
const errorMsg = document.getElementById("errorMsg");

const calculateFee = () => {
    errorMsg.textContent = "";
    resultDiv.innerHTML = "";

    const tuition = document.getElementById("tuition").value;
    const semester = document.getElementById("semester").value;
    const addons = document.querySelectorAll(".addon:checked");

    if (tuition === "" || tuition <= 0) {
        errorMsg.textContent = "Please enter a valid tuition fee";
        return;
    }

    if (semester === "") {
        errorMsg.textContent = "Please select semester";
        return;
    }

    let total = Number(tuition);
    let addonList = "";

    addons.forEach(addon => {
        total += Number(addon.value);
        addonList += `<li>₹${addon.value}</li>`;
    });

    resultDiv.innerHTML = `
        <p><strong>Semester:</strong> ${semester}</p>
        <p><strong>Tuition Fee:</strong> ₹${tuition}</p>
        <p><strong>Add-ons:</strong></p>
        <ul>${addonList || "<li>No add-ons selected</li>"}</ul>
        <h3>Total Payable: ₹${total}</h3>
    `;
};

const resetForm = () => {
    document.getElementById("tuition").value = "";
    document.getElementById("semester").value = "";
    document.querySelectorAll(".addon").forEach(cb => cb.checked = false);
    resultDiv.innerHTML = "";
    errorMsg.textContent = "";
};

calculateBtn.addEventListener("click", calculateFee);
resetBtn.addEventListener("click", resetForm);
resetBtn.resetBtn.addEventListener


