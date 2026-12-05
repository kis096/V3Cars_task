"use strict";

(function () {
  const cars = [
    { name: "Swift", brand: "Maruti", price: 700000 },
    { name: "Creta", brand: "Hyundai", price: 1200000 },
    { name: "Punch", brand: "Tata", price: 650000 },
    { name: "Nexon", brand: "Tata", price: 900000 },
    { name: "Venue", brand: "Hyundai", price: 850000 },
  ];

  const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const searchInput = document.getElementById("search-input");
  const brandSelect = document.getElementById("brand-select");
  const sortSelect = document.getElementById("sort-select");
  const resetBtn = document.getElementById("reset-btn");
  const resultCount = document.getElementById("result-count");
  const carGrid = document.getElementById("car-grid");
  const noResults = document.getElementById("no-results");

  function populateBrandOptions() {
    const brands = [];
    for (let i = 0; i < cars.length; i++) {
      if (!brands.includes(cars[i].brand)) {
        brands.push(cars[i].brand);
      }
    }

    for (let i = 0; i < brands.length; i++) {
      const option = document.createElement("option");
      option.value = brands[i];
      option.textContent = brands[i];
      brandSelect.appendChild(option);
    }
  }

  function formatINR(price) {
    return inrFormatter.format(price);
  }

  function getFilteredAndSortedCars() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedBrand = brandSelect.value;
    const sortOrder = sortSelect.value;

    const filtered = cars.filter((car) => {
      const matchesBrand =
        selectedBrand === "all" || car.brand === selectedBrand;
      const matchesModel = car.name.toLowerCase().includes(query);
      return matchesBrand && matchesModel;
    });

    if (sortOrder === "asc") {
      return filtered.slice().sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "desc") {
      return filtered.slice().sort((a, b) => b.price - a.price);
    }

    return filtered;
  }

  function createCarCard(car) {
    const card = document.createElement("article");
    card.className = "car-card";

    const brandBadge = document.createElement("span");
    brandBadge.className = "car-brand";
    brandBadge.textContent = car.brand;

    const modelHeading = document.createElement("h2");
    modelHeading.className = "car-model";
    modelHeading.textContent = car.name;

    const priceTag = document.createElement("p");
    priceTag.className = "car-price";
    priceTag.textContent = formatINR(car.price);

    card.appendChild(brandBadge);
    card.appendChild(modelHeading);
    card.appendChild(priceTag);

    return card;
  }

  function renderCars() {
    const visibleCars = getFilteredAndSortedCars();

    carGrid.replaceChildren();
    resultCount.textContent = `Count: ${visibleCars.length}`;

    if (visibleCars.length === 0) {
      noResults.hidden = false;
      return;
    }

    noResults.hidden = true;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < visibleCars.length; i++) {
      fragment.appendChild(createCarCard(visibleCars[i]));
    }
    carGrid.appendChild(fragment);
  }

  function resetFilters() {
    searchInput.value = "";
    brandSelect.value = "all";
    sortSelect.value = "default";
    renderCars();
  }

  searchInput.addEventListener("input", renderCars);
  brandSelect.addEventListener("change", renderCars);
  sortSelect.addEventListener("change", renderCars);
  resetBtn.addEventListener("click", resetFilters);

  populateBrandOptions();
  renderCars();
})();
