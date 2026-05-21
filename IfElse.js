let isDarkMode = true;
const theme = isDarkMode ? "dark" : "light";

let score = 75;
const result = score >= 50 ? "Pass" : "Fail";

let age = 15;
const ticketPrice = age >= 18 ? 15 : 10;

let isLoggedIn = false;
const message = isLoggedIn ? "Welcome back!" : "Please log in.";

let number = 8;
const type = number % 2 === 0 ? "Even" : "Odd";

let totalCartAmount = 45;
const shippingFee = totalCartAmount >= 50 ? 0 : 5;

let lives = 0;
const status = lives > 0 ? "Keep Playing" : "Game Over";

let hasUploadedAvatar = true;
const profileStatus = hasUploadedAvatar ? "Complete" : "Incomplete";

let currentHour = 20; // 8 PM
const storeStatus = currentHour < 18 ? "Open" : "Closed";

let speed = 75;
const alertMessage = speed > 70 ? "Slow Down!" : "Safe Speed";