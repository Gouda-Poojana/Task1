document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     FORM VALIDATION
  ========================= */
  window.submitForm = function () {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const status = document.getElementById("status");

    if (!name || !email || !message || !status) return;

    const nameVal = name.value.trim();
    const emailVal = email.value.trim();
    const msgVal = message.value.trim();

    if (nameVal === "" || emailVal === "" || msgVal === "") {
      status.innerText = "❌ Please fill all fields";
      status.style.color = "red";
      return;
    }

    if (!emailVal.includes("@") || !emailVal.includes(".")) {
      status.innerText = "❌ Invalid email format";
      status.style.color = "red";
      return;
    }

    status.innerText = "✅ Message sent successfully!";
    status.style.color = "lightgreen";

    // clear form
    name.value = "";
    email.value = "";
    message.value = "";
  };


  /* =========================
     DARK MODE TOGGLE
  ========================= */
  window.toggleMode = function () {
    document.body.classList.toggle("light-mode");
  };


  /* =========================
     TYPING EFFECT (SAFE + RESET FIX)
  ========================= */
  const text = "Hi, I'm Poojana";
  let i = 0;
  const el = document.getElementById("typing");

  function typeEffect() {
    if (!el) return;

    el.innerHTML = ""; // reset before typing

    function type() {
      if (i < text.length) {
        el.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 100);
      }
    }

    type();
  }

  typeEffect();


  /* =========================
     SCROLL ANIMATION (OPTIMIZED)
  ========================= */
  const cards = document.querySelectorAll(".card");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    cards.forEach(card => observer.observe(card));
  } else {
    // fallback for older browsers
    cards.forEach(card => card.classList.add("show"));
  }

});