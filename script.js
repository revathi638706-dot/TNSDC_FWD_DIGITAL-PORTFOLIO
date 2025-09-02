// ===== Smooth Scrolling for Navigation =====

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", function (e) {

    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);

    const targetSection = document.getElementById(targetId);

    targetSection.scrollIntoView({ behavior: "smooth" });

  });

});

// ===== Contact Form Validation =====

const form = document.getElementById("contactForm");

if (form) {

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

      alert("⚠️ Please fill in all fields.");

      return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

      alert("⚠️ Please enter a valid email address.");

      return;

    }

    alert("✅ Thank you, " + name + "! Your message has been sent.");

    form.reset();

  });

}

// ===== Dark Mode Toggle =====

const toggleBtn = document.createElement("button");

toggleBtn.textContent = "🌙 Dark Mode";

toggleBtn.style.position = "fixed";

toggleBtn.style.bottom = "20px";

toggleBtn.style.right = "20px";

toggleBtn.style.padding = "10px";

toggleBtn.style.border = "none";

toggleBtn.style.borderRadius = "5px";

toggleBtn.style.cursor = "pointer";

toggleBtn.style.background = "#333";

toggleBtn.style.color = "#fff";

document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {

    toggleBtn.textContent = "☀️ Light Mode";

  } else {

    toggleBtn.textContent = "🌙 Dark Mode";

  }

});