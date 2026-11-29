const params = new URLSearchParams(window.location.search);

// Increment the review counter only when the page loads after a form submission
let reviewCount = 0;
try {
  reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
  if (params.has("productName") && params.has("rating")) {
    reviewCount += 1;
    localStorage.setItem("reviewCount", reviewCount);
  }
} catch (error) {
  console.error("localStorage unavailable:", error);
}
document.querySelector("#reviewCount").textContent = reviewCount;

// Show what the user submitted
const summary = document.querySelector("#summary");

const productId = params.get("productName");
const product = products.find((item) => item.id === productId);
const rating = Number(params.get("rating")) || 0;
const features = params.getAll("features");

const rows = [
  ["Product", product ? product.name : productId],
  ["Rating", rating ? "\u2605".repeat(rating) + "\u2606".repeat(5 - rating) + ` (${rating}/5)` : ""],
  ["Installed on", params.get("installDate")],
  ["Useful features", features.join(", ")],
  ["Review", params.get("writtenReview")],
  ["Name", params.get("userName")]
];

rows.forEach(([label, value]) => {
  if (!value) return;
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = label;
  dd.textContent = value; // textContent keeps user input safe
  summary.append(dt, dd);
});

// Footer
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;