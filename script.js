// NAV ACTIVE STATE
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section, header.hero");

window.addEventListener("scroll", () => {
  let current = "home";
  const scrollPos = window.scrollY || window.pageYOffset;

  sections.forEach((section) => {
    const id = section.id || "home";
    const offsetTop = section.offsetTop - 180;
    if (scrollPos >= offsetTop) {
      current = id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
});

// HAMBURGER MENU
const hamburger = document.querySelector(".hamburger");
const navLinksContainer = document.querySelector(".nav-links");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  navLinksContainer.classList.toggle("active");
  hamburger.classList.toggle("active");
  const expanded = hamburger.classList.contains("active");
  hamburger.setAttribute("aria-expanded", expanded);
});

document.addEventListener("click", (e) => {
  if (!navLinksContainer.contains(e.target) && !hamburger.contains(e.target)) {
    navLinksContainer.classList.remove("active");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  }
});

// SMOOTH SCROLL & CLOSE MOBILE MENU
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const navHeight = document.querySelector(".nav").offsetHeight;
      const rect = target.getBoundingClientRect();
      const top = rect.top + window.scrollY - navHeight;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }

    navLinksContainer.classList.remove("active");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// SCROLL TO TOP
const scrollTopBtn = document.getElementById("scrollTop");
window.addEventListener("scroll", () => {
  scrollTopBtn.style.display = window.scrollY > 500 ? "block" : "none";
});
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// CONTACT FORM
const contactForm = document.querySelector(".simple-form");
const successPopup = document.getElementById("successPopup");

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const submitBtn = contactForm.querySelector(".simple-btn");
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        successPopup.classList.add("active");
        contactForm.reset();
        setTimeout(() => {
          successPopup.classList.remove("active");
        }, 4000);
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}


// ALWAYS START AT HOME ON REFRESH
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
  navLinks.forEach(link => link.classList.remove("active"));
  document.querySelector('.nav-links a[href="#home"]').classList.add("active");
});

// CLOSE POPUP ON CLICK OUTSIDE
successPopup.addEventListener("click", (e) => {
  if (e.target === successPopup) {
    successPopup.classList.remove("active");
  }
});
// DESKTOP NOTICE - MOBILE ONLY
document.addEventListener('DOMContentLoaded', function() {
  const popup = document.getElementById('desktopNotice');
  const closeBtn = document.getElementById('closeNotice');
  
  // CHECK SCREEN SIZE FIRST
  if (window.innerWidth >= 1024 || localStorage.getItem('desktopNoticeSeen') === 'true') {
    if (popup) popup.style.display = 'none';
    return;
  }
  
  if (!popup || !closeBtn) return;
  
  popup.style.display = 'block';
  
  closeBtn.onclick = function() {
    popup.style.display = 'none';
    localStorage.setItem('desktopNoticeSeen', 'true');
  };
});

