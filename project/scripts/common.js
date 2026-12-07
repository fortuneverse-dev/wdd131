// Runs on every page: fills in the footer dates.
function setFooterDates() {
  document.querySelector("#year").textContent = `${new Date().getFullYear()}`;
  document.querySelector("#last-modified").textContent = `Last modified: ${document.lastModified}`;
}

setFooterDates();