
// ZARA Fashion Website

const discoverButton = document.querySelector(".hero-content button");

discoverButton.addEventListener("click", function () {
    document.querySelector(".hero").scrollIntoView({
        behavior: "smooth"
    });
    alert("Welcome to the ZARA New Collection!");
});

// Simple entrance animation
window.addEventListener("load", function () {
    document.querySelector(".hero-content").classList.add("show");
});


// Automatic fashion slideshow

const fashionImages = [
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1800",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800"
];

let currentSlide = 0;

const hero = document.querySelector(".hero");
const indicators = document.querySelectorAll(".slide-indicators span");

setInterval(function () {
    currentSlide = (currentSlide + 1) % fashionImages.length;

    hero.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url("${fashionImages[currentSlide]}")`;

    indicators.forEach(function (indicator, index) {
        indicator.classList.toggle("active", index === currentSlide);
    });

}, 4000);


/* INTERACTIVE SHOPPING BAG */

let bag = [];

const bagDisplay = document.getElementById("open-bag");
const bagPanel = document.getElementById("bag-panel");
const bagOverlay = document.getElementById("bag-overlay");
const bagItems = document.getElementById("bag-items");
const bagTotal = document.getElementById("bag-total");

function openBag() {
    bagPanel.classList.add("open");
    bagOverlay.classList.add("show");
}

function closeBag() {
    bagPanel.classList.remove("open");
    bagOverlay.classList.remove("show");
}

bagDisplay.addEventListener("click", openBag);

document.getElementById("close-bag").addEventListener("click", closeBag);
bagOverlay.addEventListener("click", closeBag);

document.querySelectorAll(".add-to-bag").forEach(function(button) {

    button.addEventListener("click", function() {

        const card = button.closest(".product-card");
        const name = card.querySelector("h3").textContent;
        const price = Number(
            card.querySelector("p").textContent.replace(/[₹,]/g, "")
        );

        bag.push({ name, price });

        button.textContent = "ADDED ✓";

        bagDisplay.textContent = `BAG (${bag.length})`;

        updateBag();
        
        setTimeout(function() {
            button.textContent = "ADD TO BAG";
        }, 1500);

    });

});

function updateBag() {

    bagItems.innerHTML = "";

    if (bag.length === 0) {
        bagItems.innerHTML = '<p class="empty-bag">YOUR BAG IS EMPTY</p>';
    }

    let total = 0;

    bag.forEach(function(item, index) {

        total += item.price;

        bagItems.innerHTML += `
            <div class="bag-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price.toLocaleString("en-IN")}</p>
                </div>
                <button onclick="removeItem(${index})">REMOVE</button>
            </div>
        `;

    });

    bagTotal.textContent = `TOTAL: ₹${total.toLocaleString("en-IN")}`;

}

function removeItem(index) {

    bag.splice(index, 1);

    bagDisplay.textContent = `BAG (${bag.length})`;

    updateBag();

}
/* NAVIGATION MENU FUNCTIONALITY */

const openMenuButton = document.getElementById("open-menu");
const closeMenuButton = document.getElementById("close-menu");
const sideMenu = document.getElementById("side-menu");
const menuOverlay = document.getElementById("menu-overlay");

function openMenu() {
    sideMenu.classList.add("open");
    menuOverlay.classList.add("show");
}

function closeMenu() {
    sideMenu.classList.remove("open");
    menuOverlay.classList.remove("show");
}

openMenuButton.addEventListener("click", openMenu);
closeMenuButton.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);

document.querySelectorAll(".side-menu nav a").forEach(function(link) {
    link.addEventListener("click", closeMenu);
});
/* SEARCH FUNCTIONALITY */

const openSearch = document.getElementById("open-search");
const closeSearch = document.getElementById("close-search");
const searchOverlay = document.getElementById("search-overlay");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

openSearch.addEventListener("click", function() {
    searchOverlay.classList.add("show");
    searchInput.focus();
});

closeSearch.addEventListener("click", function() {
    searchOverlay.classList.remove("show");
});

searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    searchResults.innerHTML = "";

    products.forEach(function(product) {
        const productName = product.querySelector("h3").textContent;

        if (productName.toLowerCase().includes(searchText) && searchText !== "") {
            const result = document.createElement("p");
            result.textContent = productName;
            result.style.padding = "12px 0";
            result.style.cursor = "pointer";

            result.addEventListener("click", function() {
                searchOverlay.classList.remove("show");
                product.scrollIntoView({ behavior: "smooth" });
            });

            searchResults.appendChild(result);
        }
    });

    if (searchText !== "" && searchResults.innerHTML === "") {
        searchResults.textContent = "No products found.";
    }
});
/* WISHLIST FUNCTIONALITY */

let wishlist = [];

document.querySelectorAll(".wishlist-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".product-card");
        const productName = card.querySelector("h3").textContent;

        if (wishlist.includes(productName)) {
            wishlist = wishlist.filter(function(item) {
                return item !== productName;
            });

            button.textContent = "♡ ADD TO WISHLIST";
            button.classList.remove("active");
        } else {
            wishlist.push(productName);

            button.textContent = "♥ ADDED TO WISHLIST";
            button.classList.add("active");
        }
    });
});
/* LOGIN FUNCTIONALITY */

const openLogin = document.getElementById("open-login");
const closeLogin = document.getElementById("close-login");
const loginOverlay = document.getElementById("login-overlay");
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

openLogin.addEventListener("click", function() {
    loginOverlay.classList.add("show");
});

closeLogin.addEventListener("click", function() {
    loginOverlay.classList.remove("show");
});

loginOverlay.addEventListener("click", function(event) {
    if (event.target === loginOverlay) {
        loginOverlay.classList.remove("show");
    }
});

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    loginMessage.textContent = "Demo login form submitted!";
});
