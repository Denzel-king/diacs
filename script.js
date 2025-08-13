// Particle System
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext("2d")
    this.particles = []
    this.resize()
    this.init()

    window.addEventListener("resize", () => this.resize())
  }

  resize() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  init() {
    for (let i = 0; i < 100; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      })
    }
  }

  update() {
    this.particles.forEach((particle) => {
      particle.x += particle.vx
      particle.y += particle.vy

      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1
    })
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    // Draw connections
    this.particles.forEach((particle, i) => {
      this.particles.slice(i + 1).forEach((otherParticle) => {
        const dx = particle.x - otherParticle.x
        const dy = particle.y - otherParticle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 100) {
          this.ctx.strokeStyle = `rgba(0, 245, 255, ${0.2 * (1 - distance / 100)})`
          this.ctx.lineWidth = 1
          this.ctx.beginPath()
          this.ctx.moveTo(particle.x, particle.y)
          this.ctx.lineTo(otherParticle.x, otherParticle.y)
          this.ctx.stroke()
        }
      })
    })

    // Draw particles
    this.particles.forEach((particle) => {
      this.ctx.fillStyle = `rgba(0, 245, 255, ${particle.opacity})`
      this.ctx.beginPath()
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      this.ctx.fill()
    })
  }

  animate() {
    this.update()
    this.draw()
    requestAnimationFrame(() => this.animate())
  }
}

// Initialize particle system
const canvas = document.getElementById("particles-canvas")
const particleSystem = new ParticleSystem(canvas)
particleSystem.animate()

// Loading screen
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loadingScreen").classList.add("hidden")
  }, 2000)
})

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el)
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

// Add some interactive hover effects
document.querySelectorAll(".member-card, .app-card, .state-card, .comparison-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// Add typing effect to hero text
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.innerHTML = ""
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }
  type()
}

// Initialize typing effect after loading
setTimeout(() => {
  const courseInfo = document.querySelector(".course-info")
  if (courseInfo) {
    const paragraphs = courseInfo.querySelectorAll("p")
    paragraphs.forEach((p, index) => {
      const originalText = p.textContent
      setTimeout(() => {
        typeWriter(p, originalText, 30)
      }, index * 1000)
    })
  }
}, 3000)

// Mouse trail effect
let mouseTrail = []
document.addEventListener("mousemove", (e) => {
  mouseTrail.push({
    x: e.clientX,
    y: e.clientY,
    time: Date.now(),
  })

  // Keep only recent trail points
  mouseTrail = mouseTrail.filter((point) => Date.now() - point.time < 500)
})

// Add glitch effect to title
function glitchEffect() {
  const title = document.querySelector(".hero h1")
  if (title) {
    title.style.textShadow = `
            ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #ff00ff,
            ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #00f5ff,
            ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #ffff00
        `

    setTimeout(() => {
      title.style.textShadow = ""
    }, 100)
  }
}

// Trigger glitch effect randomly
setInterval(() => {
  if (Math.random() < 0.1) {
    // 10% chance every interval
    glitchEffect()
  }
}, 2000)

// Add pulse effect to important elements
function addPulseEffect() {
  const pulseElements = document.querySelectorAll(".cta-button, .logo")
  pulseElements.forEach((element) => {
    element.addEventListener("mouseenter", function () {
      this.style.animation = "pulse 0.5s ease-in-out"
    })

    element.addEventListener("animationend", function () {
      this.style.animation = ""
    })
  })
}

// Add pulse keyframes dynamically
const style = document.createElement("style")
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`
document.head.appendChild(style)

// Initialize pulse effects
addPulseEffect()

// Add dynamic background color changes
function changeBackgroundColor() {
  const colors = [
    "linear-gradient(45deg, #0a0a0a, #1a1a2e, #16213e)",
    "linear-gradient(45deg, #0a0a0a, #2e1a1a, #3e1621)",
    "linear-gradient(45deg, #0a0a0a, #1a2e1a, #213e16)",
    "linear-gradient(45deg, #0a0a0a, #2e2e1a, #3e3e16)",
  ]

  const canvas = document.getElementById("particles-canvas")
  const randomColor = colors[Math.floor(Math.random() * colors.length)]
  canvas.style.background = randomColor
}

// Change background color every 30 seconds
setInterval(changeBackgroundColor, 30000)

// Add scroll progress indicator
function addScrollProgress() {
  const progressBar = document.createElement("div")
  progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(45deg, #00f5ff, #ff00ff);
        z-index: 9999;
        transition: width 0.1s ease;
    `
  document.body.appendChild(progressBar)

  window.addEventListener("scroll", () => {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    progressBar.style.width = scrollPercent + "%"
  })
}

// Initialize scroll progress
addScrollProgress()

let diacState = false

function toggleDIAC() {
  diacState = !diacState
  const status = document.getElementById("diac-status")
  const indicator = document.getElementById("current-indicator")

  if (diacState) {
    status.textContent = "CONDUCTING"
    status.style.color = "#00ff00"
    indicator.style.opacity = "1"
  } else {
    status.textContent = "OFF"
    status.style.color = "#ff00ff"
    indicator.style.opacity = "0"
  }
}

let simulationRunning = false
let animationId

function updateVoltage(value) {
  document.getElementById("voltage-display").textContent = value + "V"
  const status = document.getElementById("simulation-status")

  if (value > 32) {
    status.textContent = "DIAC TRIGGERED"
    status.style.color = "#00ff00"
  } else {
    status.textContent = "BELOW THRESHOLD"
    status.style.color = "#ff6600"
  }
}

function updateFrequency(value) {
  document.getElementById("frequency-display").textContent = value + "Hz"
}

function startSimulation() {
  if (simulationRunning) return

  simulationRunning = true
  const canvas = document.getElementById("voltage-canvas")
  const ctx = canvas.getContext("2d")
  const voltage = Number.parseInt(document.getElementById("voltage-slider").value)
  const frequency = Number.parseInt(document.getElementById("frequency-slider").value)

  let time = 0

  function drawWaveform() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
    }
    for (let i = 0; i < canvas.height; i += 30) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    // Draw voltage waveform
    ctx.strokeStyle = "#00f5ff"
    ctx.lineWidth = 3
    ctx.beginPath()

    for (let x = 0; x < canvas.width; x++) {
      const angle = (x / canvas.width) * 4 * Math.PI + time
      const y = canvas.height / 2 + (voltage / 50) * (canvas.height / 3) * Math.sin((angle * frequency) / 50)

      if (x === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    ctx.stroke()

    // Draw threshold line
    const thresholdY = canvas.height / 2 - (32 / 50) * (canvas.height / 3)
    ctx.strokeStyle = "#ff00ff"
    ctx.lineWidth = 2
    ctx.setLineDash([5, 5])
    ctx.beginPath()
    ctx.moveTo(0, thresholdY)
    ctx.lineTo(canvas.width, thresholdY)
    ctx.stroke()
    ctx.setLineDash([])

    // Add labels
    ctx.fillStyle = "#ffffff"
    ctx.font = "12px Arial"
    ctx.fillText("Voltage", 10, 20)
    ctx.fillText("Time", canvas.width - 40, canvas.height - 10)
    ctx.fillStyle = "#ff00ff"
    ctx.fillText("VBO = 32V", canvas.width - 80, thresholdY - 5)

    time += 0.1

    if (simulationRunning) {
      animationId = requestAnimationFrame(drawWaveform)
    }
  }

  drawWaveform()
}

function resetSimulation() {
  simulationRunning = false
  if (animationId) {
    cancelAnimationFrame(animationId)
  }

  const canvas = document.getElementById("voltage-canvas")
  const ctx = canvas.getContext("2d")
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  document.getElementById("simulation-status").textContent = "READY"
  document.getElementById("simulation-status").style.color = "#00f5ff"
}
document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById('diacSlider');
    const voltageDisplay = document.getElementById('diacVoltage');
    const diacState = document.getElementById('diacState');

    function updateSliderColor() {
        const value = slider.value;
        const max = slider.max;
        const percent = (value / max) * 100;
        
        // Update background fill
        slider.style.background = `linear-gradient(90deg, #ff0000 0%, #ffff00 ${percent / 2}%, #00ff00 ${percent}%)`;
        
        // Update voltage display
        voltageDisplay.textContent = `${value}V`;

        // Change DIAC state
        if (value >= 30) {
            diacState.textContent = "State: CONDUCTING";
            diacState.style.color = "lime";
        } else {
            diacState.textContent = "State: BLOCKING";
            diacState.style.color = "red";
        }
    }

    // Initial update
    updateSliderColor();

    // Update on input
    slider.addEventListener('input', updateSliderColor);
});
