

const STORAGE_KEY = "carelink-appointments";
const form = document.querySelector("#booking-form");
const serviceSelect = document.querySelector("#service");
const dateInput = document.querySelector("#date");
const messageBox = document.querySelector("#form-message");
const appointmentList = document.querySelector("#appointment-list");

function getToday() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function getAppointments() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveAppointments(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function escapeHTML(text) {
  const characters = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return text.replace(/[&<>"']/g, (character) => characters[character]);
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
}

function formatTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

function getServiceName(id) {
  const service = services.find((item) => item.id === id);
  return service ? service.name : "Consultation";
}

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = `message message-${type}`;
}

function fillServiceOptions() {
  const options = services.map((service) => `<option value="${service.id}">${service.name}</option>`);
  serviceSelect.innerHTML = `<option value="">Choose a service</option>${options.join("")}`;
  const requested = new URLSearchParams(window.location.search).get("service");
  if (services.some((service) => service.id === requested)) {
    serviceSelect.value = requested;
  }
}

function validateAppointment(appointment, existing) {
  const dayOfWeek = new Date(`${appointment.date}T00:00:00`).getDay();
  if (appointment.name.length < 2) {
    return `Please enter your full name.`;
  }
  if (appointment.date < getToday()) {
    return `Please choose today or a later date.`;
  }
  if (dayOfWeek === 0) {
    return `Appointments are available Monday to Saturday.`;
  }
  if (existing.some((item) => item.date === appointment.date && item.time === appointment.time)) {
    return `You already have an appointment at that date and time.`;
  }
  return "";
}

function createAppointmentItem(appointment) {
  return `<li class="card appointment">
    <div>
      <strong>${escapeHTML(getServiceName(appointment.service))}</strong><br>
      ${formatDate(appointment.date)} at ${formatTime(appointment.time)}<br>
      Patient: ${escapeHTML(appointment.name)}
    </div>
    <button class="button button-secondary" type="button" data-id="${appointment.id}">Cancel</button>
  </li>`;
}

function renderAppointments() {
  const items = getAppointments().sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  appointmentList.innerHTML = items.length === 0
    ? `<li class="card">You have no booked appointments yet.</li>`
    : items.map(createAppointmentItem).join("");
}

function handleSubmit(event) {
  event.preventDefault();
  const data = new FormData(form);
  const appointment = {
    id: Date.now(),
    name: data.get("name").trim(),
    email: data.get("email").trim(),
    service: data.get("service"),
    date: data.get("date"),
    time: data.get("time"),
    notes: data.get("notes").trim()
  };
  const existing = getAppointments();
  const error = validateAppointment(appointment, existing);

  if (error) {
    showMessage(error, "error");
    return;
  }

  existing.push(appointment);
  saveAppointments(existing);
  renderAppointments();
  form.reset();
  showMessage(`Thank you, ${appointment.name}. Your ${getServiceName(appointment.service)} appointment is booked for ${formatDate(appointment.date)} at ${formatTime(appointment.time)}.`, "success");
}

function handleCancel(event) {
  const button = event.target.closest("button[data-id]");
  if (!button) {
    return;
  }
  const remaining = getAppointments().filter((item) => item.id !== Number(button.dataset.id));
  saveAppointments(remaining);
  renderAppointments();
  showMessage(`Your appointment was cancelled.`, "success");
}

dateInput.min = getToday();
fillServiceOptions();
renderAppointments();
form.addEventListener("submit", handleSubmit);
appointmentList.addEventListener("click", handleCancel);