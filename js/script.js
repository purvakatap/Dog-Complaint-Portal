// ===============================
// INDEX → HOME
// ===============================
function goToHome() {
    window.location.href = "home.html";
}

// ===============================
// HOME PAGE NAVIGATION
// ===============================
function goToContact() {
    window.location.href = "contact.html";
}

function openDataGallery() {
    const modal = document.getElementById("dataModal");
    if (modal) {
        modal.style.display = "block";
    }
}

function closeDataGallery() {
    const modal = document.getElementById("dataModal");
    if (modal) {
        modal.style.display = "none";
    }
}

function goToLogin() {
    window.location.href = "login.html";
}

// ===============================
// LOGIN → COMPLAINT
// ===============================
function submitLogin() {
    window.location.href = "complain.html";
}

// ===============================
// COMMON
// ===============================
function goHome() {
    window.location.href = "home.html";
}

function goToSuggestions() {
    window.location.href = "suggestions.html";
}

function goToProjects() {
    window.location.href = "projects.html";
}

// ===============================
// 25 MB FILE VALIDATION
// ===============================
document.addEventListener("DOMContentLoaded", function () {

    const fileInput = document.getElementById("mediaUpload");
    const MAX_SIZE = 25 * 1024 * 1024; // 25MB

    if (fileInput) {
        fileInput.addEventListener("change", function () {
            const file = this.files[0];
            if (!file) return;

            if (file.size > MAX_SIZE) {
                alert("File size must be 25 MB or less.");
                this.value = "";
            }
        });
    }
});

// ===============================
// FORM FILE VALIDATION FUNCTION
// ===============================
function validateUpload() {
    const fileInput = document.getElementById("mediaUpload");
    const MAX_SIZE = 25 * 1024 * 1024;

    if (!fileInput || !fileInput.files.length) {
        alert("Please upload an image or video.");
        return false;
    }

    if (fileInput.files[0].size > MAX_SIZE) {
        alert("File size must be 25 MB or less.");
        return false;
    }

    return true;
}

// ===============================
// COMPLAINT FORM SUBMISSION (AJAX)
// ===============================
// ===============================
// SCRIPT FOR COMPLAINT FORM
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const complaintForm = document.getElementById("complaintForm");

    if (!complaintForm) return;

    complaintForm.addEventListener("submit", async function (e) {
        e.preventDefault(); // ⛔ stop page reload

        // Basic client-side validation
        const fileInput = document.getElementById("mediaUpload");
        if (!fileInput || fileInput.files.length === 0) {
            alert("❌ Please upload an image or video.");
            return;
        }

        const file = fileInput.files[0];
        const maxSize = 25 * 1024 * 1024; // 25 MB

        if (file.size > maxSize) {
            alert("❌ File size exceeds 25 MB limit.");
            return;
        }

        const formData = new FormData(complaintForm);

        try {
            const response = await fetch("/complain", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

if (data.success) {
    alert("✅ Complaint submitted successfully");
    complaintForm.reset();
    window.scrollTo(0, 0);
}
else if (data.error) {
    alert("❌ " + data.error);
}
else {
    alert("❌ Unexpected response from server.");
}


        } catch (error) {
            console.error(error);
            alert("❌ Server error. Please try again later.");
        }
    });
});

