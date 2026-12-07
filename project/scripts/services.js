

const list = document.querySelector("#service-list");
const filter = document.querySelector("#category-filter");
const count = document.querySelector("#result-count");

function getCategories(items) {
  return ["All", ...new Set(items.map((item) => item.category))];
}

function createFilterOptions() {
  filter.innerHTML = getCategories(services)
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function createCard(service) {
  return `<li class="card">
    <h3>${service.name}</h3>
    <p class="meta">${service.category} | ${service.duration} minutes</p>
    <p>${service.description}</p>
    <a class="button" href="booking.html?service=${service.id}">Book this service</a>
  </li>`;
}

function displayServices(category) {
  const selected = category === "All" ? services : services.filter((service) => service.category === category);
  list.innerHTML = selected.map(createCard).join("");
  count.textContent = selected.length === 1 ? `Showing 1 service` : `Showing ${selected.length} services`;
}

filter.addEventListener("change", (event) => displayServices(event.target.value));

createFilterOptions();
displayServices("All");