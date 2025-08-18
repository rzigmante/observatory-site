document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("lightbox");
  const modalImg = document.getElementById("lightbox-img");
  const captionText = document.getElementById("caption");
  const closeBtn = modal?.querySelector(".close");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const thumbs = document.querySelectorAll(
    ".gallery img.thumb, .mini-gallery img.thumb"
  );

  if (!modal || !modalImg || !captionText || !closeBtn) return;

  let currentIndex = 0;

  const showModal = (index) => {
    const img = thumbs[index];
    if (!img) return;
    modalImg.src = img.dataset.full;
    modalImg.alt = img.alt || img.dataset.caption || "Saulės nuotrauka";
    captionText.textContent = img.dataset.caption || "";
    modal.style.display = "flex";
    currentIndex = index;
  };

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", (e) => {
      e.preventDefault(); // sustabdo <a href> atidarymą naujame tabe
      showModal(index);
    });
  });

  closeBtn.addEventListener("click", () => (modal.style.display = "none"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  prevBtn?.addEventListener("click", () => {
    currentIndex = currentIndex === 0 ? thumbs.length - 1 : currentIndex - 1;
    showModal(currentIndex);
  });

  nextBtn?.addEventListener("click", () => {
    currentIndex = currentIndex === thumbs.length - 1 ? 0 : currentIndex + 1;
    showModal(currentIndex);
  });
});
