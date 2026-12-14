// DOM references for form, error display, and output section
const enrollmentForm = document.getElementById("enrollment-form");
const resetButton = document.getElementById("reset-btn");
const errorMessageElement = document.getElementById("form-error");
const outputSection = document.getElementById("output-section");

// Field configuration mapping input IDs to their display element IDs and labels
const fieldMappings = [
  { inputId: "student-id", displayId: "display-student-id", label: "Student ID" },
  { inputId: "full-name", displayId: "display-full-name", label: "Full Name" },
  { inputId: "course", displayId: "display-course", label: "Course" },
  { inputId: "year-level", displayId: "display-year-level", label: "Year Level" },
  { inputId: "subject-name", displayId: "display-subject-name", label: "Subject Name" },
  { inputId: "enrollment-status", displayId: "display-enrollment-status", label: "Enrollment Status" }
];

/**
 * Collects trimmed values from all form fields and checks for missing inputs.
 * Returns an object containing the collected record data and any missing field labels.
 */
function collectAndValidateFormData() {
  const recordData = {};
  const missingFields = [];

  for (const field of fieldMappings) {
    const inputElement = document.getElementById(field.inputId);
    const trimmedValue = inputElement.value.trim();

    if (!trimmedValue) {
      missingFields.push(field.label);
    }

    recordData[field.displayId] = trimmedValue;
  }

  return { recordData, missingFields };
}

/**
 * Displays an error message above the submit button, or hides it when cleared.
 */
function showError(message) {
  if (message) {
    errorMessageElement.textContent = message;
    errorMessageElement.hidden = false;
  } else {
    errorMessageElement.textContent = "";
    errorMessageElement.hidden = true;
  }
}

/**
 * Integrates and renders the student and enrollment data into the output table.
 */
function renderIntegratedRecord(recordData) {
  for (const field of fieldMappings) {
    const displayElement = document.getElementById(field.displayId);
    displayElement.textContent = recordData[field.displayId];
  }

  // Apply visual styling based on enrollment status
  const statusBadge = document.getElementById("display-enrollment-status");
  const statusValue = recordData["display-enrollment-status"];
  statusBadge.className = "status-badge";
  statusBadge.classList.add(statusValue === "Enrolled" ? "status-enrolled" : "status-pending");

  outputSection.hidden = false;
}

// Handle form submission: validate inputs, then integrate and display the record
enrollmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const { recordData, missingFields } = collectAndValidateFormData();

  if (missingFields.length > 0) {
    showError(`Please fill in all required fields: ${missingFields.join(", ")}.`);
    outputSection.hidden = true;
    return;
  }

  showError("");
  renderIntegratedRecord(recordData);
});

// Clear validation errors and hide output when the form is reset
resetButton.addEventListener("click", () => {
  showError("");
  outputSection.hidden = true;
});
