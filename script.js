document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");
  const form = document.getElementById("contact-form");
  const successEl = document.getElementById("form-success");

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      navList.classList.toggle("open");
    });

    navList.addEventListener("click", (event) => {
      if (event.target.tagName === "A") {
        navList.classList.remove("open");
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href")?.slice(1);
      const section = targetId ? document.getElementById(targetId) : null;
      if (section) {
        event.preventDefault();
        section.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  if (form && successEl) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      successEl.hidden = false;
      form.reset();

      window.setTimeout(() => {
        successEl.hidden = true;
      }, 4500);
    });
  }
});

