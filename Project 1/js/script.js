// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize all functionality
  initializeAuth()
  initializeForms()
  initializeNavigation()
  initializeAdminPanel()
  initializeUserPortal()
  initializeClinicPortal()
})

// Authentication functionality
function initializeAuth() {
  const loginForm = document.getElementById("loginForm")
  const userRegisterForm = document.getElementById("userRegisterForm")
  const clinicRegisterForm = document.getElementById("clinicRegisterForm")

  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin)
  }

  if (userRegisterForm) {
    userRegisterForm.addEventListener("submit", handleUserRegistration)
  }

  if (clinicRegisterForm) {
    clinicRegisterForm.addEventListener("submit", handleClinicRegistration)
  }
}

// Handle login form submission
function handleLogin(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const role = formData.get("role")
  const username = formData.get("username")
  const password = formData.get("password")

  // Basic validation
  if (!username || !password) {
    showAlert("Please fill in all fields", "error")
    return
  }

  // Admin credential validation
  if (role === "admin") {
    if (username !== "alu1234" || password !== "sap123") {
      showAlert("Invalid admin credentials", "error")
      return
    }
  }

  // Simulate login process
  showAlert("Logging in...", "info")

  setTimeout(() => {
    // Redirect based on role
    switch (role) {
      case "user":
        window.location.href = "user-portal.html"
        break
      case "clinic":
        window.location.href = "clinic-portal.html"
        break
      case "admin":
        window.location.href = "admin-panel.html"
        break
      default:
        showAlert("Invalid role selected", "error")
    }
  }, 1000)
}

// Handle user registration
function handleUserRegistration(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const password = formData.get("password")
  const confirmPassword = formData.get("confirmPassword")

  // Password validation
  if (password !== confirmPassword) {
    showAlert("Passwords do not match", "error")
    return
  }

  if (password.length < 6) {
    showAlert("Password must be at least 6 characters long", "error")
    return
  }

  // Simulate registration process
  showAlert("Creating your account...", "info")

  setTimeout(() => {
    showAlert("Account created successfully! Please login.", "success")
    setTimeout(() => {
      window.location.href = "login.html"
    }, 2000)
  }, 1500)
}

// Handle clinic registration
function handleClinicRegistration(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const password = formData.get("password")
  const confirmPassword = formData.get("confirmPassword")

  // Password validation
  if (password !== confirmPassword) {
    showAlert("Passwords do not match", "error")
    return
  }

  if (password.length < 6) {
    showAlert("Password must be at least 6 characters long", "error")
    return
  }

  // Simulate registration process
  showAlert("Creating clinic account...", "info")

  setTimeout(() => {
    showAlert("Clinic account created successfully! Please login.", "success")
    setTimeout(() => {
      window.location.href = "login.html"
    }, 2000)
  }, 1500)
}

// Form validation and enhancement
function initializeForms() {
  // Add real-time validation
  const inputs = document.querySelectorAll("input[required]")
  inputs.forEach((input) => {
    input.addEventListener("blur", validateField)
    input.addEventListener("input", clearFieldError)
  })

  // Contact form handling
  const contactForm = document.querySelector(".contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm)
  }
}

// Validate individual field
function validateField(e) {
  const field = e.target
  const value = field.value.trim()

  // Remove existing error styling
  field.classList.remove("error")

  // Check if field is empty
  if (!value && field.hasAttribute("required")) {
    showFieldError(field, "This field is required")
    return false
  }

  // Email validation
  if (field.type === "email" && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      showFieldError(field, "Please enter a valid email address")
      return false
    }
  }

  // Phone validation
  if (field.type === "tel" && value) {
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
    if (!phoneRegex.test(value.replace(/[\s\-$$$$]/g, ""))) {
      showFieldError(field, "Please enter a valid phone number")
      return false
    }
  }

  return true
}

// Show field error
function showFieldError(field, message) {
  field.classList.add("error")

  // Remove existing error message
  const existingError = field.parentNode.querySelector(".field-error")
  if (existingError) {
    existingError.remove()
  }

  // Add error message
  const errorDiv = document.createElement("div")
  errorDiv.className = "field-error"
  errorDiv.textContent = message
  errorDiv.style.color = "#ef4444"
  errorDiv.style.fontSize = "0.875rem"
  errorDiv.style.marginTop = "0.25rem"

  field.parentNode.appendChild(errorDiv)
}

// Clear field error
function clearFieldError(e) {
  const field = e.target
  field.classList.remove("error")

  const errorDiv = field.parentNode.querySelector(".field-error")
  if (errorDiv) {
    errorDiv.remove()
  }
}

// Handle contact form
function handleContactForm(e) {
  e.preventDefault()

  showAlert("Sending message...", "info")

  setTimeout(() => {
    showAlert("Message sent successfully! We'll get back to you soon.", "success")
    e.target.reset()
  }, 1500)
}

// Navigation functionality
function initializeNavigation() {
  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href").substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Mobile menu toggle (if needed)
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
  const navLinks = document.querySelector(".nav-links")

  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active")
    })
  }
}

// Admin Panel Functionality
function initializeAdminPanel() {
  // Only initialize if we're on the admin panel page
  if (!document.querySelector(".admin-main")) return

  initializeAdminNavigation()
  initializeAdminSearch()
  initializeAdminModals()
  loadAdminData()
}

// Admin navigation between sections
function initializeAdminNavigation() {
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll(".admin-section")

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()

      // Remove active class from all links and sections
      navLinks.forEach((l) => l.classList.remove("active"))
      sections.forEach((s) => s.classList.remove("active"))

      // Add active class to clicked link
      link.classList.add("active")

      // Show corresponding section
      const targetSection = link.getAttribute("href").substring(1)
      const section = document.getElementById(targetSection)
      if (section) {
        section.classList.add("active")
      }
    })
  })
}

// Search and filter functionality
function initializeAdminSearch() {
  const userSearch = document.getElementById("userSearch")
  const userFilter = document.getElementById("userFilter")
  const clinicSearch = document.getElementById("clinicSearch")
  const clinicFilter = document.getElementById("clinicFilter")

  if (userSearch) {
    userSearch.addEventListener("input", () => filterTable("users"))
  }

  if (userFilter) {
    userFilter.addEventListener("change", () => filterTable("users"))
  }

  if (clinicSearch) {
    clinicSearch.addEventListener("input", () => filterTable("clinics"))
  }

  if (clinicFilter) {
    clinicFilter.addEventListener("change", () => filterTable("clinics"))
  }
}

// Filter table data
function filterTable(type) {
  const searchInput = document.getElementById(`${type}Search`)
  const filterSelect = document.getElementById(`${type}Filter`)
  const tableBody = document.getElementById(`${type}TableBody`)

  if (!searchInput || !filterSelect || !tableBody) return

  const searchTerm = searchInput.value.toLowerCase()
  const filterValue = filterSelect.value
  const rows = tableBody.querySelectorAll("tr")

  rows.forEach((row) => {
    const cells = row.querySelectorAll("td")
    const name = cells[0]?.textContent.toLowerCase() || ""
    const email = cells[1]?.textContent.toLowerCase() || ""
    const status = cells[3]?.textContent.toLowerCase() || ""

    const matchesSearch = name.includes(searchTerm) || email.includes(searchTerm)
    const matchesFilter = filterValue === "all" || status.includes(filterValue)

    if (matchesSearch && matchesFilter) {
      row.style.display = ""
    } else {
      row.style.display = "none"
    }
  })
}

// Modal functionality
function initializeAdminModals() {
  // Close modal when clicking outside
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
      e.target.style.display = "none"
    }
  })

  // Handle modal form submissions
  const addUserForm = document.querySelector("#addUserModal .modal-form")
  const addClinicForm = document.querySelector("#addClinicModal .modal-form")

  if (addUserForm) {
    addUserForm.addEventListener("submit", handleAddUser)
  }

  if (addClinicForm) {
    addClinicForm.addEventListener("submit", handleAddClinic)
  }
}

// Show modal functions
function showAddUserModal() {
  const modal = document.getElementById("addUserModal")
  if (modal) {
    modal.style.display = "block"
  }
}

function showAddClinicModal() {
  const modal = document.getElementById("addClinicModal")
  if (modal) {
    modal.style.display = "block"
  }
}

// Close modal function
function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.style.display = "none"
    // Reset form
    const form = modal.querySelector("form")
    if (form) {
      form.reset()
    }
  }
}

// Handle add user
function handleAddUser(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const userData = {
    name: formData.get("name") || e.target.querySelector('input[type="text"]').value,
    email: formData.get("email") || e.target.querySelector('input[type="email"]').value,
    location: formData.get("location") || e.target.querySelectorAll('input[type="text"]')[1].value,
    phone: formData.get("phone") || e.target.querySelector('input[type="tel"]').value,
  }

  // Add user to table
  addUserToTable(userData)

  // Close modal and show success message
  closeModal("addUserModal")
  showAlert("User added successfully!", "success")

  // Update stats
  updateStats()
}

// Handle add clinic
function handleAddClinic(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const clinicData = {
    name: formData.get("name") || e.target.querySelector('input[type="text"]').value,
    contact: formData.get("contact") || e.target.querySelector('input[type="tel"]').value,
    location: formData.get("location") || e.target.querySelectorAll('input[type="text"]')[1].value,
    subscription: formData.get("subscription") || e.target.querySelector("select").value,
  }

  // Add clinic to table
  addClinicToTable(clinicData)

  // Close modal and show success message
  closeModal("addClinicModal")
  showAlert("Clinic added successfully!", "success")

  // Update stats
  updateStats()
}

// Add user to table
function addUserToTable(userData) {
  const tableBody = document.getElementById("usersTableBody")
  if (!tableBody) return

  const row = document.createElement("tr")
  const userId = Date.now() // Simple ID generation

  row.innerHTML = `
    <td>${userData.name}</td>
    <td>${userData.email}</td>
    <td>${userData.location}</td>
    <td><span class="status-badge active">Active</span></td>
    <td>${new Date().toISOString().split("T")[0]}</td>
    <td>
      <button class="btn-small btn-outline" onclick="editUser(${userId})">Edit</button>
      <button class="btn-small btn-danger" onclick="deleteUser(${userId})">Delete</button>
    </td>
  `

  tableBody.appendChild(row)
}

// Add clinic to table
function addClinicToTable(clinicData) {
  const tableBody = document.getElementById("clinicsTableBody")
  if (!tableBody) return

  const row = document.createElement("tr")
  const clinicId = Date.now() // Simple ID generation

  const subscriptionClass = clinicData.subscription.toLowerCase()
  const subscriptionText = clinicData.subscription.charAt(0).toUpperCase() + clinicData.subscription.slice(1)

  row.innerHTML = `
    <td>${clinicData.name}</td>
    <td>${clinicData.contact}</td>
    <td>${clinicData.location}</td>
    <td><span class="subscription-badge ${subscriptionClass}">${subscriptionText}</span></td>
    <td>0</td>
    <td><span class="status-badge active">Active</span></td>
    <td>
      <button class="btn-small btn-outline" onclick="editClinic(${clinicId})">Edit</button>
      <button class="btn-small btn-danger" onclick="deleteClinic(${clinicId})">Delete</button>
    </td>
  `

  tableBody.appendChild(row)
}

// Edit user function
function editUser(userId) {
  showAlert("Edit user functionality would be implemented here", "info")
}

// Delete user function
function deleteUser(userId) {
  if (confirm("Are you sure you want to delete this user?")) {
    // Find and remove the row
    const button = event.target
    const row = button.closest("tr")
    if (row) {
      row.remove()
      showAlert("User deleted successfully", "success")
      updateStats()
    }
  }
}

// Edit clinic function
function editClinic(clinicId) {
  showAlert("Edit clinic functionality would be implemented here", "info")
}

// Delete clinic function
function deleteClinic(clinicId) {
  if (confirm("Are you sure you want to delete this clinic?")) {
    // Find and remove the row
    const button = event.target
    const row = button.closest("tr")
    if (row) {
      row.remove()
      showAlert("Clinic deleted successfully", "success")
      updateStats()
    }
  }
}

// Update statistics
function updateStats() {
  const userRows = document.querySelectorAll('#usersTableBody tr:not([style*="display: none"])')
  const clinicRows = document.querySelectorAll('#clinicsTableBody tr:not([style*="display: none"])')

  const totalUsersElement = document.getElementById("totalUsers")
  const totalClinicsElement = document.getElementById("totalClinics")

  if (totalUsersElement) {
    totalUsersElement.textContent = userRows.length.toLocaleString()
  }

  if (totalClinicsElement) {
    totalClinicsElement.textContent = clinicRows.length.toLocaleString()
  }
}

// Load initial admin data
function loadAdminData() {
  // This would typically load data from a server
  // For now, we'll just update the stats based on existing table data
  updateStats()

  // Simulate loading recent activity
  setTimeout(() => {
    // Activity data would be loaded here
  }, 1000)
}

// User Portal Functionality
function initializeUserPortal() {
  // Only initialize if we're on the user portal page
  if (!document.querySelector(".user-main")) return

  initializeUserNavigation()
  initializeClinicSearch()
  initializeBookingModal()
  loadUserData()
}

// Clinic Portal Functionality
function initializeClinicPortal() {
  // Only initialize if we're on the clinic portal page
  if (!document.querySelector(".clinic-main")) return

  initializeClinicNavigation()
  initializeDoctorManagement()
  initializeBookingManagement()
  loadClinicData()
}

// User portal navigation
function initializeUserNavigation() {
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll(".user-section")

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()

      // Remove active class from all links and sections
      navLinks.forEach((l) => l.classList.remove("active"))
      sections.forEach((s) => s.classList.remove("active"))

      // Add active class to clicked link
      link.classList.add("active")

      // Show corresponding section
      const targetSection = link.getAttribute("href").substring(1)
      const section = document.getElementById(targetSection)
      if (section) {
        section.classList.add("active")
      }
    })
  })
}

// Clinic portal navigation
function initializeClinicNavigation() {
  const navLinks = document.querySelectorAll(".nav-link")
  const sections = document.querySelectorAll(".clinic-section")

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()

      // Remove active class from all links and sections
      navLinks.forEach((l) => l.classList.remove("active"))
      sections.forEach((s) => s.classList.remove("active"))

      // Add active class to clicked link
      link.classList.add("active")

      // Show corresponding section
      const targetSection = link.getAttribute("href").substring(1)
      const section = document.getElementById(targetSection)
      if (section) {
        section.classList.add("active")
      }
    })
  })
}

// Clinic search functionality
function initializeClinicSearch() {
  const clinicSearch = document.getElementById("clinicSearch")
  const locationFilter = document.getElementById("locationFilter")

  if (clinicSearch) {
    clinicSearch.addEventListener("input", filterClinics)
  }

  if (locationFilter) {
    locationFilter.addEventListener("change", filterClinics)
  }
}

// Filter clinics
function filterClinics() {
  const searchInput = document.getElementById("clinicSearch")
  const locationFilter = document.getElementById("locationFilter")
  const clinicCards = document.querySelectorAll(".clinic-card")

  if (!searchInput || !locationFilter) return

  const searchTerm = searchInput.value.toLowerCase()
  const locationValue = locationFilter.value

  clinicCards.forEach((card) => {
    const clinicName = card.querySelector("h3").textContent.toLowerCase()
    const clinicLocation = card.querySelector(".clinic-location").textContent.toLowerCase()

    const matchesSearch = clinicName.includes(searchTerm)
    const matchesLocation = locationValue === "all" || clinicLocation.includes(locationValue.replace("-", " "))

    if (matchesSearch && matchesLocation) {
      card.style.display = ""
    } else {
      card.style.display = "none"
    }
  })
}

// Booking modal functionality
function initializeBookingModal() {
  const bookingForm = document.getElementById("bookingForm")

  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBookingSubmission)
  }
}

// Book doctor function
function bookDoctor(doctorName, clinicName) {
  const modal = document.getElementById("bookingModal")
  const selectedDoctor = document.getElementById("selectedDoctor")
  const selectedClinic = document.getElementById("selectedClinic")

  if (modal && selectedDoctor && selectedClinic) {
    selectedDoctor.value = doctorName
    selectedClinic.value = clinicName
    modal.style.display = "block"
  }
}

// Handle booking submission
function handleBookingSubmission(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const bookingData = {
    doctor: document.getElementById("selectedDoctor").value,
    clinic: document.getElementById("selectedClinic").value,
    date: formData.get("date") || e.target.querySelector('input[type="date"]').value,
    time: formData.get("time") || e.target.querySelector("select").value,
    reason: formData.get("reason") || e.target.querySelector("textarea").value,
  }

  // Simulate booking process
  showAlert("Booking your appointment...", "info")

  setTimeout(() => {
    showAlert("Appointment booked successfully! You will receive a confirmation email.", "success")
    closeModal("bookingModal")

    // Add to appointments list (in a real app, this would be saved to database)
    addToAppointmentsList(bookingData)
  }, 1500)
}

// Add booking to appointments list
function addToAppointmentsList(bookingData) {
  const appointmentsContainer = document.querySelector(".appointments-container")
  if (!appointmentsContainer) return

  const appointmentCard = document.createElement("div")
  appointmentCard.className = "appointment-card upcoming"

  appointmentCard.innerHTML = `
    <div class="appointment-header">
      <h3>${bookingData.doctor}</h3>
      <span class="appointment-status status-upcoming">Upcoming</span>
    </div>
    <div class="appointment-details">
      <p><strong>Clinic:</strong> ${bookingData.clinic}</p>
      <p><strong>Date:</strong> ${new Date(bookingData.date).toLocaleDateString()}</p>
      <p><strong>Time:</strong> ${bookingData.time}</p>
      <p><strong>Reason:</strong> ${bookingData.reason}</p>
    </div>
    <div class="appointment-actions">
      <button class="btn btn-outline btn-small">Reschedule</button>
      <button class="btn btn-danger btn-small">Cancel</button>
    </div>
  `

  appointmentsContainer.insertBefore(appointmentCard, appointmentsContainer.firstChild)
}

// Doctor management functionality
function initializeDoctorManagement() {
  const addDoctorForm = document.getElementById("addDoctorForm")

  if (addDoctorForm) {
    addDoctorForm.addEventListener("submit", handleAddDoctor)
  }
}

// Show add doctor modal
function showAddDoctorModal() {
  const modal = document.getElementById("addDoctorModal")
  if (modal) {
    modal.style.display = "block"
  }
}

// Handle add doctor
function handleAddDoctor(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const doctorData = {
    name: formData.get("name") || e.target.querySelector('input[placeholder*="Dr."]').value,
    specialty: formData.get("specialty") || e.target.querySelector('input[placeholder*="Cardiologist"]').value,
    qualification: formData.get("qualification") || e.target.querySelector('input[placeholder*="MD"]').value,
    experience: formData.get("experience") || e.target.querySelector('input[placeholder*="years"]').value,
    description: formData.get("description") || e.target.querySelector("textarea").value,
  }

  // Add doctor to grid
  addDoctorToGrid(doctorData)

  // Close modal and show success message
  closeModal("addDoctorModal")
  showAlert("Doctor added successfully!", "success")

  // Update stats
  updateClinicStats()
}

// Add doctor to grid
function addDoctorToGrid(doctorData) {
  const doctorsGrid = document.getElementById("doctorsGrid")
  if (!doctorsGrid) return

  const doctorCard = document.createElement("div")
  doctorCard.className = "doctor-card"
  const doctorId = Date.now()

  doctorCard.innerHTML = `
    <div class="doctor-header">
      <h3>${doctorData.name}</h3>
      <div class="doctor-actions">
        <button class="btn btn-outline btn-small" onclick="editDoctor(${doctorId})">Edit</button>
        <button class="btn btn-danger btn-small" onclick="removeDoctor(${doctorId})">Remove</button>
      </div>
    </div>
    <div class="doctor-details">
      <p><strong>Specialty:</strong> ${doctorData.specialty}</p>
      <p><strong>Qualification:</strong> ${doctorData.qualification}</p>
      <p><strong>Experience:</strong> ${doctorData.experience}</p>
      <p><strong>Description:</strong> ${doctorData.description}</p>
    </div>
    <div class="doctor-stats">
      <span class="stat-badge">0 Appointments This Month</span>
    </div>
  `

  doctorsGrid.appendChild(doctorCard)
}

// Remove doctor function
function removeDoctor(doctorId) {
  if (confirm("Are you sure you want to remove this doctor?")) {
    const button = event.target
    const card = button.closest(".doctor-card")
    if (card) {
      card.remove()
      showAlert("Doctor removed successfully", "success")
      updateClinicStats()
    }
  }
}

// Booking management functionality
function initializeBookingManagement() {
  const bookingFilter = document.getElementById("bookingFilter")

  if (bookingFilter) {
    bookingFilter.addEventListener("change", filterBookings)
  }
}

// Filter bookings
function filterBookings() {
  const filterSelect = document.getElementById("bookingFilter")
  const bookingCards = document.querySelectorAll(".booking-card")

  if (!filterSelect) return

  const filterValue = filterSelect.value

  bookingCards.forEach((card) => {
    const status = card.querySelector(".booking-status").textContent.toLowerCase()

    if (filterValue === "all" || status.includes(filterValue)) {
      card.style.display = ""
    } else {
      card.style.display = "none"
    }
  })
}

// Booking action functions
function confirmBooking(bookingId) {
  const button = event.target
  const card = button.closest(".booking-card")
  const statusBadge = card.querySelector(".booking-status")

  if (card && statusBadge) {
    card.className = "booking-card confirmed"
    statusBadge.className = "booking-status status-confirmed"
    statusBadge.textContent = "Confirmed"

    // Update actions
    const actions = card.querySelector(".booking-actions")
    actions.innerHTML = `
      <button class="btn btn-outline btn-small" onclick="rescheduleBooking(${bookingId})">Reschedule</button>
      <button class="btn btn-primary btn-small" onclick="completeBooking(${bookingId})">Mark Complete</button>
    `

    showAlert("Booking confirmed successfully", "success")
  }
}

function cancelBooking(bookingId) {
  if (confirm("Are you sure you want to cancel this booking?")) {
    const button = event.target
    const card = button.closest(".booking-card")
    if (card) {
      card.remove()
      showAlert("Booking cancelled successfully", "success")
    }
  }
}

function rescheduleBooking(bookingId) {
  showAlert("Reschedule functionality would be implemented here", "info")
}

function completeBooking(bookingId) {
  const button = event.target
  const card = button.closest(".booking-card")
  const statusBadge = card.querySelector(".booking-status")

  if (card && statusBadge) {
    card.className = "booking-card completed"
    statusBadge.className = "booking-status status-completed"
    statusBadge.textContent = "Completed"

    // Update actions
    const actions = card.querySelector(".booking-actions")
    actions.innerHTML = `
      <button class="btn btn-outline btn-small">View Report</button>
      <button class="btn btn-primary btn-small">Send Follow-up</button>
    `

    showAlert("Booking marked as completed", "success")
  }
}

// Load user data
function loadUserData() {
  // This would typically load data from a server
  // For now, we'll just simulate loading
  setTimeout(() => {
    // User data would be loaded here
    console.log("User data loaded")
  }, 1000)
}

// Load clinic data
function loadClinicData() {
  // This would typically load data from a server
  // For now, we'll just update the stats based on existing data
  updateClinicStats()

  setTimeout(() => {
    // Clinic data would be loaded here
    console.log("Clinic data loaded")
  }, 1000)
}

// Update clinic statistics
function updateClinicStats() {
  const doctorCards = document.querySelectorAll('.doctor-card:not([style*="display: none"])')
  const bookingCards = document.querySelectorAll('.booking-card:not([style*="display: none"])')
  const pendingBookings = document.querySelectorAll('.booking-card.pending:not([style*="display: none"])')

  const totalDoctorsElement = document.getElementById("totalDoctors")
  const todayAppointmentsElement = document.getElementById("todayAppointments")
  const pendingBookingsElement = document.getElementById("pendingBookings")

  if (totalDoctorsElement) {
    totalDoctorsElement.textContent = doctorCards.length
  }

  if (todayAppointmentsElement) {
    todayAppointmentsElement.textContent = bookingCards.length
  }

  if (pendingBookingsElement) {
    pendingBookingsElement.textContent = pendingBookings.length
  }
}

// Utility function to show alerts
function showAlert(message, type = "info") {
  // Remove existing alerts
  const existingAlert = document.querySelector(".alert")
  if (existingAlert) {
    existingAlert.remove()
  }

  // Create alert element
  const alert = document.createElement("div")
  alert.className = `alert alert-${type}`
  alert.textContent = message

  // Style the alert
  alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        color: white;
        font-weight: 500;
        z-index: 1000;
        max-width: 300px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease;
    `

  // Set background color based on type
  switch (type) {
    case "success":
      alert.style.backgroundColor = "#10b981"
      break
    case "error":
      alert.style.backgroundColor = "#ef4444"
      break
    case "warning":
      alert.style.backgroundColor = "#f59e0b"
      break
    default:
      alert.style.backgroundColor = "#2563eb"
  }

  // Add animation styles
  const style = document.createElement("style")
  style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .error {
            border-color: #ef4444 !important;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
        }
    `

  if (!document.querySelector("#alert-styles")) {
    style.id = "alert-styles"
    document.head.appendChild(style)
  }

  // Add to page
  document.body.appendChild(alert)

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (alert.parentNode) {
      alert.remove()
    }
  }, 5000)
}

// Utility function to format phone numbers
function formatPhoneNumber(phoneNumber) {
  const cleaned = phoneNumber.replace(/\D/g, "")
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)

  if (match) {
    return "(" + match[1] + ") " + match[2] + "-" + match[3]
  }

  return phoneNumber
}

// Utility function to validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Export functions for use in other files
window.BrainwareHealthcare = {
  showAlert,
  formatPhoneNumber,
  isValidEmail,
  validateField,
  showAddUserModal,
  showAddClinicModal,
  closeModal,
  editUser,
  deleteUser,
  editClinic,
  deleteClinic,
  bookDoctor,
  showAddDoctorModal,
  confirmBooking,
  cancelBooking,
  rescheduleBooking,
  completeBooking,
  removeDoctor,
}
