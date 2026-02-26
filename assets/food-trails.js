(function () {
  const categories = ["All", "Indian", "Chinese", "Italian", "Fast Food", "Desserts", "Drinks"];
  const menuGrid = document.getElementById("menuGrid");
  const filtersContainer = document.getElementById("filters");
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  const menuDataScript = document.querySelector("script[id^='menuData-']");
  const menuItems = menuDataScript ? JSON.parse(menuDataScript.textContent || "[]") : [];

  function renderMenu(items) {
    if (!menuGrid) return;

    menuGrid.innerHTML = items
      .map(
        (item) => `
      <article class="food-card">
        <img src="${item.image || ''}" alt="${item.name}" loading="lazy" />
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
    if (!filtersContainer) return;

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

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function () {
      const nameInput = contactForm.querySelector("input[name='contact[name]']");
      const name = nameInput ? nameInput.value.trim() : "";

      // UX helper for asynchronous Shopify form submission result.
      formStatus.textContent = name
        ? `Thanks ${name}! Your message has been received.`
        : "Thanks! Your message has been received.";
    });
  }

  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  renderFilters();
  renderMenu(menuItems);
})();
