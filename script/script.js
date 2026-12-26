
// =====================================
// 1. IMPORT FIREBASE
// =====================================

import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";


// =====================================
// 2. FIREBASE CONFIGURATION
// =====================================

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// =====================================
// 3. GET HTML ELEMENTS
// =====================================

const accountBtn = document.getElementById("accountBtn");
const accountOverlay = document.getElementById("accountOverlay");
const accountClose = document.getElementById("accountClose");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

const accountTitle = document.getElementById("accountTitle");
const accountDescription =
    document.getElementById("accountDescription");

const accountMessage = document.getElementById("accountMessage");


// =====================================
// 4. OPEN AND CLOSE POPUP
// =====================================

accountBtn.addEventListener("click", function () {

    accountOverlay.classList.add("show");

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    accountTitle.textContent = "Welcome Back!";
    accountDescription.textContent =
        "Login to continue shopping with FITSnHER.";

    accountMessage.textContent = "";
});

accountClose.addEventListener("click", function () {
    accountOverlay.classList.remove("show");
});

// Close when user clicks outside the form
accountOverlay.addEventListener("click", function (e) {

    if (e.target === accountOverlay) {
        accountOverlay.classList.remove("show");
    }

});


// =====================================
// 5. SWITCH TO REGISTER FORM
// =====================================

showRegister.addEventListener("click", function (e) {

    e.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    accountTitle.textContent = "Create Your Account";
    accountDescription.textContent =
        "Join FITSnHER and discover your style.";

    accountMessage.textContent = "";

});


// =====================================
// 6. SWITCH TO LOGIN FORM
// =====================================

showLogin.addEventListener("click", function (e) {

    e.preventDefault();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    accountTitle.textContent = "Welcome Back!";
    accountDescription.textContent =
        "Login to continue shopping with FITSnHER.";

    accountMessage.textContent = "";

});


// =====================================
// 7. REGISTER NEW USER
// =====================================

registerForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const name =
        document.getElementById("registerName").value.trim();

    const email =
        document.getElementById("registerEmail").value.trim();

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    // Check passwords
    if (password !== confirmPassword) {

        accountMessage.textContent =
            "Passwords do not match!";

        accountMessage.className = "error";

        return;
    }


    try {

        // Create Firebase account
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        // Save user's name in Firebase profile
        await updateProfile(userCredential.user, {
            displayName: name
        });

        accountMessage.textContent =
            "Account created successfully! Welcome to FITSnHER.";

        accountMessage.className = "success";

        registerForm.reset();

        // Automatically close popup
        setTimeout(function () {

            accountOverlay.classList.remove("show");

        }, 1800);


    } catch (error) {

        accountMessage.textContent = error.message;
        accountMessage.className = "error";

    }

});


// =====================================
// 8. LOGIN EXISTING USER
// =====================================

loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;


    try {

        // Login with Firebase
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        accountMessage.textContent =
            "Login successful! Welcome back.";

        accountMessage.className = "success";

        loginForm.reset();

        // Automatically close popup
        setTimeout(function () {

            accountOverlay.classList.remove("show");

        }, 1800);


    } catch (error) {

        accountMessage.textContent = error.message;
        accountMessage.className = "error";

    }

});



const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load saved theme
let savedTheme = localStorage.getItem("websiteTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update icon
function updateThemeIcon() {

    if (document.body.classList.contains("dark-mode")) {

        themeIcon.className = "bi bi-sun-fill";
        themeToggle.setAttribute("aria-label", "Switch to light mode");

    } else {

        themeIcon.className = "bi bi-moon-fill";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");

    }
}

// Change the entire website theme
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const theme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("websiteTheme", theme);

    updateThemeIcon();

});

// Set icon when website opens
updateThemeIcon();


// FITS N HER AUTOMATIC HERO SLIDER

const sliderTrack = document.getElementById("fnSliderTrack");
const sliderDots = document.querySelectorAll(".fn-dot");

if (sliderTrack) {

    let currentSlide = 0;

    const totalSlides = sliderTrack.children.length;


    // DISPLAY IMAGE
    function showSlide(index) {

        currentSlide = index;

        sliderTrack.style.transform =
            `translateX(-${currentSlide * 100}%)`;

        sliderDots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

    }


    // AUTOMATIC MOVEMENT
    function automaticSlide() {

        currentSlide++;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        showSlide(currentSlide);

    }


    // START AUTOMATICALLY WHEN PAGE LOADS
    showSlide(0);

    setInterval(automaticSlide, 4000);

}
