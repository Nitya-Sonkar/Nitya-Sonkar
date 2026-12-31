const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const sectionLinks = document.querySelectorAll(
  ".nav-links a[href^='#']"
);

const sections = document.querySelectorAll(
  "main section[id]"
);

// Mobile menu
menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.textContent = isOpen ? "×" : "☰";

});

// Close menu after clicking a link
sectionLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.textContent = "☰";

  });

});

// Highlight active navigation section
const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (!entry.isIntersecting) return;

      sectionLinks.forEach((link) => {

        link.classList.toggle(
          "active",
          link.getAttribute("href") ===
          `#${entry.target.id}`
        );

      });

    });

  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

sections.forEach((section) => {
  observer.observe(section);
});