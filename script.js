const menuItems = [
  {
    category: "Indian",
    name: "Paneer Tikka Platter",
    description: "Char-grilled paneer cubes with mint chutney and salad.",
    price: "$12.90",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Indian",
    name: "Hyderabadi Biryani",
    description: "Fragrant basmati rice layered with rich spices and herbs.",
    price: "$14.50",
    image:
      "https://images.unsplash.com/photo-1701579231378-372cd4597a33?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Chinese",
    name: "Chilli Garlic Noodles",
    description: "Wok-tossed noodles with crunchy vegetables and chili oil.",
    price: "$11.20",
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Chinese",
    name: "Kung Pao Chicken",
    description: "Savory chicken stir-fry with peanuts and bell peppers.",
    price: "$13.90",
    image:
      "https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Italian",
    name: "Margherita Pizza",
    description: "Wood-fired pizza with mozzarella, basil, and tomato sauce.",
    price: "$12.00",
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Italian",
    name: "Creamy Mushroom Risotto",
    description: "Arborio rice slow-cooked in stock with mushrooms and parmesan.",
    price: "$15.40",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Fast Food",
    name: "Smoky Cheese Burger",
    description: "Juicy grilled patty, cheddar, lettuce, and house sauce.",
    price: "$10.80",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Fast Food",
    name: "Loaded Fries",
    description: "Crispy fries topped with spicy mayo, cheese, and herbs.",
    price: "$8.20",
    image:
      "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Desserts",
    name: "Berry Cheesecake",
    description: "Creamy baked cheesecake with seasonal berry compote.",
    price: "$7.80",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Desserts",
    name: "Caramel Churros",
    description: "Crispy cinnamon churros served with warm caramel dip.",
    price: "$6.90",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Drinks",
    name: "Mango Lassi",
    description: "Refreshing yogurt drink blended with ripe mango pulp.",
    price: "$4.90",
    image:
      "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80"
  },
  {
    category: "Drinks",
    name: "Citrus Sparkler",
    description: "Zesty orange and lemon fizz with mint infusion.",
    price: "$5.40",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80"
  }
];

const categories = ["All", "Indian", "Chinese", "Italian", "Fast Food", "Desserts", "Drinks"];
const menuGrid = document.getElementById("menuGrid");
const filtersContainer = document.getElementById("filters");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function renderMenu(items) {
  menuGrid.innerHTML = items
    .map(
      (item) => `
      <article class="food-card">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <div class="card-content">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <p class="card-price">${item.price}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function setActiveFilter(button) {
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  button.classList.add("active");
}

function renderFilters() {
  filtersContainer.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.textContent = category;

    button.addEventListener("click", () => {
      setActiveFilter(button);
      const filtered = category === "All" ? menuItems : menuItems.filter((item) => item.category === category);
      renderMenu(filtered);
    });

    filtersContainer.append(button);
  });

  const firstFilter = filtersContainer.querySelector(".filter-btn");
  if (firstFilter) {
    setActiveFilter(firstFilter);
  }
}

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Demo-only submit behavior for a static website.
  const name = contactForm.name.value.trim();
  formStatus.textContent = name
    ? `Thanks ${name}! Your message has been received.`
    : "Thanks! Your message has been received.";

  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderFilters();
renderMenu(menuItems);
