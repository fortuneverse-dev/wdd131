// Shared list of services. Both services.js and booking.js import it.
const services = [
  { id: "general", name: "General Medicine", category: "Primary care", duration: 30, description: "Talk with a doctor about symptoms, minor illnesses, prescriptions, and health questions." },
  { id: "followup", name: "Follow-up Visit", category: "Primary care", duration: 20, description: "Review test results and check your progress after a previous visit." },
  { id: "pediatrics", name: "Child Health", category: "Family health", duration: 30, description: "Advice from a pediatric provider about growth, sleep, and common childhood illnesses." },
  { id: "womens", name: "Women's Health", category: "Family health", duration: 40, description: "A private conversation about reproductive health, pregnancy questions, and routine care." },
  { id: "nutrition", name: "Nutrition Counseling", category: "Wellness", duration: 40, description: "Build a simple, realistic eating plan with a nutrition specialist." },
  { id: "mental", name: "Mental Wellness", category: "Wellness", duration: 50, description: "Talk with a counselor about stress, sleep, and emotional well-being." }
];