document.addEventListener("DOMContentLoaded", async () => {
  const response = await fetch("components/head.html");
  const text = await response.text();
  document.head.insertAdjacentHTML("beforeend", text);
});
