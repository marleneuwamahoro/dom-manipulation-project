// ================= HAMBURGER MENU =================

const menuBtn =
  document.getElementById("menuBtn");

const navMenu =
  document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

  navMenu.classList.toggle("hidden");

});



// ================= DROPDOWN MENU =================

const dropdownBtn =
  document.getElementById("dropdownBtn");

const dropdownMenu =
  document.getElementById("dropdownMenu");

dropdownBtn.addEventListener("click", () => {

  dropdownMenu.classList.toggle("hidden");

});



// ================= CHANGE TEXT =================

const changeTextBtn =
  document.getElementById("changeTextBtn");

const paragraph =
  document.getElementById("paragraph");

changeTextBtn.addEventListener("click", () => {

  paragraph.textContent =
    "The paragraph text has changed using JavaScript DOM.";

});



// ================= DARK MODE =================

const themeBtn =
  document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("bg-black");

  document.body.classList.toggle("text-white");

});



// ================= SEARCH FUNCTION =================

const searchInput =
  document.getElementById("searchInput");

const items =
  document.querySelectorAll("#searchList li");

searchInput.addEventListener("keyup", () => {

  const value =
    searchInput.value.toLowerCase();

  items.forEach(item => {

    const text =
      item.textContent.toLowerCase();

    if (text.includes(value)) {

      item.style.display = "block";

    } else {

      item.style.display = "none";

    }

  });

});



// ================= ACTIVITY DISPLAY =================

const hikingCard =
  document.getElementById("hikingCard");

const cookingCard =
  document.getElementById("cookingCard");

const swimmingCard =
  document.getElementById("swimmingCard");

items.forEach(item => {

  item.addEventListener("click", () => {

    // Hide all cards first
    hikingCard.classList.add("hidden");

    cookingCard.classList.add("hidden");

    swimmingCard.classList.add("hidden");

    // Get clicked text
    const activity =
      item.textContent.trim();

    // Show correct card
    if (activity === "Hiking") {

      hikingCard.classList.remove("hidden");

    }

    if (activity === "Cooking") {

      cookingCard.classList.remove("hidden");

    }

    if (activity === "Swimming") {

      swimmingCard.classList.remove("hidden");

    }

  });

});