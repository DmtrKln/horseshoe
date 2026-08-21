// Кастомный селект «Направление» в форме contacts
const directionField = document.querySelector(".contacts__field--direction");

if (directionField) {
  const trigger = directionField.querySelector(".contacts__select");
  const valueEl = trigger?.querySelector("span");
  const options = directionField.querySelectorAll(".contacts__option");

  trigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    directionField.classList.toggle("is-open");
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      options.forEach((o) => o.classList.remove("is-selected"));
      opt.classList.add("is-selected");
      if (valueEl) valueEl.textContent = opt.textContent.trim();
      directionField.classList.remove("is-open");
    });
  });

  document.addEventListener("click", (e) => {
    if (!directionField.contains(e.target)) {
      directionField.classList.remove("is-open");
    }
  });
}
