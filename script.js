// Function to handle form submission and redirect to TradingView
function redirectToTradingView(event) {
    event.preventDefault(); // Prevent the default form submission

    // Redirect to TradingView
    window.location.href = "https://in.tradingview.com/";
}

// Attach the redirect function to both login and register forms
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if (loginForm) {
    loginForm.addEventListener("submit", redirectToTradingView); // Redirect after login
}

if (registerForm) {
    registerForm.addEventListener("submit", redirectToTradingView); // Redirect after registration
}
