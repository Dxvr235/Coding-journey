
// Show a welcome message when the page loads
alert("Welcome to my portfolio!");

// Find the hero heading
const heading = document.querySelector(".hero h2");

// Change the heading when clicked
heading.addEventListener("click", function() {
    heading.textContent = "Thanks for visiting!";
});
