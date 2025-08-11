// Mobile Navigation
const navToggle = document.getElementById("navToggle")
const navMenu = document.getElementById("navMenu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  navToggle.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    navToggle.classList.remove("active")
  })
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Back to top button
const backToTop = document.getElementById("backToTop")

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTop.classList.add("show")
  } else {
    backToTop.classList.remove("show")
  }
})

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// Contact form handling
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", function (e) {
  e.preventDefault()

  // Get form data
  const formData = new FormData(this)
  const name = formData.get("name")
  const email = formData.get("email")
  const phone = formData.get("phone")
  const vehicle = formData.get("vehicle")
  const message = formData.get("message")

  // Create WhatsApp message
  const whatsappMessage = `Olá! Gostaria de solicitar um orçamento:
    
Nome: ${name}
Email: ${email}
Telefone: ${phone}
Veículo: ${vehicle}
Mensagem: ${message}`

  // Encode message for URL
  const encodedMessage = encodeURIComponent(whatsappMessage)

  // Open WhatsApp
  window.open(`https://wa.me/5531999999999?text=${encodedMessage}`, "_blank")

  // Show success message
  alert("Redirecionando para WhatsApp...")

  // Reset form
  this.reset()
})

// Competitor Analysis Chart
function createCompetitorChart() {
  const canvas = document.getElementById("competitorChart")
  if (!canvas) return

  const ctx = canvas.getContext("2d")
  canvas.width = 400
  canvas.height = 300

  // Chart data
  const data = {
    labels: ["Preço", "Qualidade", "Atendimento", "Localização", "Estoque"],
    values: [85, 95, 90, 88, 92],
    colors: ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
  }

  // Draw bars
  const barWidth = 60
  const barSpacing = 20
  const startX = 50
  const startY = 250
  const maxHeight = 200

  data.values.forEach((value, index) => {
    const barHeight = (value / 100) * maxHeight
    const x = startX + (barWidth + barSpacing) * index
    const y = startY - barHeight

    // Draw bar
    ctx.fillStyle = data.colors[index]
    ctx.fillRect(x, y, barWidth, barHeight)

    // Draw value text
    ctx.fillStyle = "#333"
    ctx.font = "14px Inter"
    ctx.textAlign = "center"
    ctx.fillText(`${value}%`, x + barWidth / 2, y - 10)

    // Draw label
    ctx.fillText(data.labels[index], x + barWidth / 2, startY + 20)
  })

  // Draw title
  ctx.fillStyle = "#1e293b"
  ctx.font = "bold 16px Inter"
  ctx.textAlign = "center"
  ctx.fillText("Nossa Performance vs Concorrência", canvas.width / 2, 30)
}

// Initialize chart when page loads
document.addEventListener("DOMContentLoaded", () => {
  createCompetitorChart()
})

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.95)"
    header.style.backdropFilter = "blur(10px)"
  } else {
    header.style.background = "#fff"
    header.style.backdropFilter = "none"
  }
})

// Animate elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe all cards and sections
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".service-card, .marketing-card, .testimonial-card, .ads-card")

  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
})

// Phone number formatting
document.getElementById("phone").addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "")
  if (value.length >= 11) {
    value = value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
  } else if (value.length >= 7) {
    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3")
  } else if (value.length >= 3) {
    value = value.replace(/(\d{2})(\d{0,5})/, "($1) $2")
  }
  e.target.value = value
})
