const banquet = document.querySelector(".home-banquet");
const delivery = document.querySelector(".home-delivery");
let activeDialog;

const closeDialog = () => {
  activeDialog.classList.remove("active");
  activeDialog.inert = true;
  document.body.classList.remove("modal-open");
  activeDialog = null;
};

document.addEventListener("click", (e) => {
  if (activeDialog) {
    if (e.target === activeDialog || e.target.closest(".home-dialog__close")) {
      closeDialog();
    }
    return;
  }

  if (e.target.closest('[data-dialog="banquet"]')) activeDialog = banquet;
  if (e.target.closest('.main-delivery, [data-dialog="delivery"]')) {
    activeDialog = delivery;
  }
  if (!activeDialog) return;

  activeDialog.classList.add("active");
  activeDialog.inert = false;
  document.body.classList.add("modal-open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && activeDialog) closeDialog();
});
