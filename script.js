const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("open");
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("open");
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".main-nav a")];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach((section) => observer.observe(section));

document.querySelector("#rsvp-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const success = form.querySelector(".form-success");
  const formData = new FormData(form);
  const name = formData.get("name");
  const attendance = formData.get("attendance");
  const guests = formData.get("guests");
  const message = formData.get("message") || "";
  const subject = `Wedding RSVP - ${name}`;
  const body = [
    `Guest name: ${name}`,
    `Attendance: ${attendance}`,
    `Number of guests: ${guests}`,
    "",
    "A note for the couple:",
    message,
  ].join("\n");
  const mailto = `mailto:jewellweddingrsvp2027@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
  success.textContent = "Please send the prepared RSVP email in your email application.";
  form.reset();
});
