const magneticButtons = document.querySelectorAll(".button--magnetic");

magneticButtons.forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px) scale(1.02)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});
