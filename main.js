document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const errorModal = document.getElementById("errorModal");
    const closeModalBtn = document.getElementById("closeModal");

    const validUsername = "admin";
    const validPassword = "password123";

    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (
                usernameInput.value.trim() === validUsername &&
                passwordInput.value.trim() === validPassword
            ) {
                window.location.href = "index.html";
            } else {
                showModal();
            }
        });
    }

    function showModal() {
        errorModal.style.display = "block";
    }

    function hideModal() {
        errorModal.style.display = "none";
    }

    hideModal(); 
    closeModalBtn.addEventListener("click", hideModal);

    window.addEventListener("click", (event) => {
        if (event.target === errorModal) hideModal();
    });


    const toggleBtn = document.getElementById("toggleBtn");
    const sidebar = document.getElementById("sidebar");
    const navLinks = document.querySelectorAll(".nav-link");

    let sidebarOpen = false;

    toggleBtn.addEventListener("click", () => {
        sidebarOpen = !sidebarOpen;

        if (sidebarOpen) {
            sidebar.style.width = "250px";
            toggleBtn.style.transform = "rotate(90deg)";
            navLinks.forEach(link => link.style.opacity = "1");
        } else {
            sidebar.style.width = "50px";
            toggleBtn.style.transform = "rotate(0deg)";
            navLinks.forEach(link => link.style.opacity = "0");
        }
    });

});