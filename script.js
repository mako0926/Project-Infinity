(function () {
  "use strict";

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close menu when a link is clicked
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Cost calculator
  const jpyInput = document.getElementById("jpy-price");
  const rate = 111; // 1 CAD = 111 JPY (fixed for estimate)
  const shipping = 2100;
  const acTax = 100;
  const portBroker = 600;

  function formatCAD(n) {
    return "$" + Math.round(n).toLocaleString("en-CA");
  }

  function updateCalc() {
    const jpy = Math.max(0, parseFloat(jpyInput.value) || 0);
    const carCAD = jpy / rate;
    const subtotal = carCAD + shipping + acTax + portBroker;
    const gst = subtotal * 0.05;
    const rst = subtotal * 0.08;
    const total = subtotal + gst + rst;

    document.getElementById("car-cad").textContent = formatCAD(carCAD);
    document.getElementById("subtotal").textContent = formatCAD(subtotal);
    document.getElementById("gst").textContent = formatCAD(gst);
    document.getElementById("rst").textContent = formatCAD(rst);
    document.getElementById("total").textContent = formatCAD(total);
  }

  if (jpyInput) {
    jpyInput.addEventListener("input", updateCalc);
    updateCalc(); // initial
  }

  // Quick-fill buttons: on a car card, or under the calculator input.
  // Card buttons also scroll to the calculator so the result is visible.
  document.querySelectorAll("[data-jpy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!jpyInput) return;
      jpyInput.value = btn.getAttribute("data-jpy");
      updateCalc();
      if (btn.closest(".car-card")) {
        document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
        jpyInput.focus({ preventScroll: true });
      }
    });
  });

  // Contact form → mailto
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const looking = document.getElementById("looking-for").value.trim();
      const message = document.getElementById("message").value.trim();

      const subject = encodeURIComponent("Inquiry from " + (name || "website visitor"));
      const body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Looking for: " + looking + "\n\n" +
        message
      );

      // Placeholder address — change to your real email
      window.location.href = "mailto:hello@japanautoimports.ca?subject=" + subject + "&body=" + body;
    });
  }
})();
