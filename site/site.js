// The corner and size buttons move the window on the drawn TV.
const tv = document.querySelector(".tv");
for (const button of document.querySelectorAll(".pick button")) {
  button.addEventListener("click", () => {
    Object.assign(tv.dataset, button.dataset);
    for (const b of button.parentElement.children) b.setAttribute("aria-pressed", b === button);
  });
}
