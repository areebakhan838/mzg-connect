
const businesses = [
    {
        id: 1,
        name: "Rizwan Pizza Shop",
        category: "Food & Restaurants",
        description: "A local pizza shop in Muzaffargarh offering pizza and food services.",
        location: "Muzaffargarh, Punjab",
        image: "images/rizwan-pizza.jpeg"
    },
    {
        id: 2,
        name: "The Sicilian Eatery",
        category: "Food & Restaurants",
        description: "A restaurant listing for food lovers.",
        location: "Muzaffargarh, Punjab",
        image: "images/sicilian.jpg"
    },
    {
        id: 3,
        name: "Noor Falak Garments",
        category: "Shopping & Fashion",
        description: "Fashion and clothing retail brand.",
        location: "Muzaffargarh, Punjab",
        image: "images/noor-falak.jpeg"
    },
    {
        id: 4,
        name: "Local Peshawari Silk",
        category: "Shopping & Fashion",      
        description: "Discover beautiful Peshawari silk fabrics and traditional clothing with elegant designs.",
        location: "Muzaffargarh, Pakistan",
        image: "images/peshawari-silk.jpeg"
    },
    {
        id: 5,
        name: "Indus Hospital – Recep Tayyip Erdogan Campus",
        category: "Healthcare",
        description: "Hospital and healthcare services.",
        location: "Muzaffargarh, Punjab",
        image: "images/indus.jpeg"
    },
    {
        id: 6,
        name: "DHQ Hospital Muzaffargarh",
        category: "Healthcare",
        description: "District headquarters hospital.",
        location: "Muzaffargarh, Punjab",
        image: "images/dhq.jpg"
    },
    {
        id: 7,
        name: "TIME School System",
        category: "Education",
        description: "An educational institute listing.",
        location: "Muzaffargarh, Punjab",
        image: "images/time-school.jpg"
    },
    {
       id: 8,
        name: "Islamic Cadet School & Academy System",
        category: "Education",
        description: "Islamic Cadet School & Academy System provides educational and academic learning opportunities for students.",
        location: "Alipur Shumali, Muzaffargarh, Punjab, Pakistan",
        image: "images/islamic-cadet-school.jpg"
    },
    {
        id: 9,
        name: "Shades of Beauty – Ladies Salon & Training Center",
        category: "Beauty & Lifestyle",
        description: "Beauty salon and training services.",
        location: "Muzaffargarh, Punjab",
        image: "images/shades.jpg"
    },
    {
        id: 10,
        name: "Custom Craze",
        category: "Shopping & Fashion",
        description: "Personalized gifts, made with love! Explore customized photo frames, mugs, T-shirts and more.",
        location: "Online Store",
        image: "images/custom-craze.jpeg"
    }
];

const businessGrid = document.getElementById("businessGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";


// DISPLAY BUSINESS CARDS

function displayBusinesses(list) {
    businessGrid.innerHTML = "";

    noResults.style.display = list.length === 0 ? "block" : "none";

    list.forEach(business => {
        const card = document.createElement("article");
        card.className = "business-card";

        const image = document.createElement("img");
        image.src = business.image;
        image.alt = business.name;
        image.loading = "lazy";
        image.onerror = function () {
            this.onerror = null;
            this.src = "images/placeholder.jpg";
        };

        const info = document.createElement("div");
        info.className = "business-info";

        const category = document.createElement("span");
        category.className = "business-category";
        category.textContent = business.category;

        const name = document.createElement("h3");
        name.textContent = business.name;

        const description = document.createElement("p");
        description.textContent = business.description;

        const location = document.createElement("div");
        location.className = "location";
        location.textContent = "📍 " + business.location;

        const button = document.createElement("button");
        button.className = "details-btn";
        button.textContent = "View Details →";
        button.addEventListener("click", () => {
        const pages = 
        {
           1: "rizwan-pizza.html",
           2: "sicilian.html",
           3: "noor-falak.html",
           4: "peshawari-silk.html",
           5: "indus-hospital.html",
           6: "dhq-hospital.html",
           7: "time-school.html",
           8: "islamic-cadet.html",
           9: "shades-of-beauty.html",
           10: "custom-craze.html"
       };

    window.location.href = pages[business.id];
});
        info.append(category, name, description, location, button);
        card.append(image, info);
        businessGrid.appendChild(card);
    });
}


// SEARCH AND FILTER

function filterBusinesses() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filtered = businesses.filter(business => {
        const matchesCategory =
            selectedCategory === "All" ||
            business.category === selectedCategory;

        const matchesSearch =
            business.name.toLowerCase().includes(searchTerm) ||
            business.category.toLowerCase().includes(searchTerm) ||
            business.description.toLowerCase().includes(searchTerm) ||
            business.location.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    displayBusinesses(filtered);
}

searchInput.addEventListener("input", filterBusinesses);

document.getElementById("searchBtn").addEventListener("click", filterBusinesses);


// CATEGORY FILTER BUTTONS

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedCategory = button.dataset.filter;

        filterBusinesses();
    });
});


// CATEGORY CARDS

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        selectedCategory = card.dataset.category;

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === selectedCategory
            );
        });

        searchInput.value = "";
        filterBusinesses();
    });
});


// BUSINESS DETAILS MODAL

const modal = document.getElementById("businessModal");

function openBusinessModal(id) {
    const business = businesses.find(item => item.id === id);

    if (!business) return;

    document.getElementById("modalImage").src = business.image;
    document.getElementById("modalName").textContent = business.name;
    document.getElementById("modalCategory").textContent = business.category;
    document.getElementById("modalDescription").textContent = business.description;
    document.getElementById("modalLocation").textContent =
        "📍 " + business.location;

    modal.classList.add("show");
}

document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


// CONTACT FORM DEMO

document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Thank you! This demo form is ready to be connected to a backend.";

    event.target.reset();
});


// INITIAL DISPLAY

displayBusinesses(businesses);
