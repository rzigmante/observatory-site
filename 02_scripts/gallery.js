document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("lightbox");
  const modalImg = document.getElementById("lightbox-img");
  const captionText = document.getElementById("caption");
  const closeBtn = modal?.querySelector(".close");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const thumbs = document.querySelectorAll(".gallery img.thumb");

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

  thumbs.forEach((thumb, index) =>
    thumb.addEventListener("click", () => showModal(index))
  );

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
document
  .querySelectorAll(".gallery img.thumb")
  .forEach((img, i) =>
    img.addEventListener("click", () => console.log("Paspausta nuotrauka #", i))
  );

document.querySelectorAll(".gallery img.thumb").forEach((img, i) => {
  console.log(`Rasta nuotrauka #${i}`, img.src); // Patikrina, ar randa nuotraukas
  img.addEventListener("click", () => {
    console.log(`Paspausta nuotrauka #${i}`);
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
      console.log("Lightbox prieš:", getComputedStyle(lightbox).display);
      lightbox.style.display = "flex";
      console.log("Lightbox po:", getComputedStyle(lightbox).display);
    } else {
      console.warn("Lightbox nerastas!");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const thumbs = document.querySelectorAll(".gallery img.thumb");
  console.log("Rastos miniatiūros:", thumbs.length);

  thumbs.forEach((img, i) => {
    img.addEventListener(
      "click",
      (e) => {
        console.log(`Paspausta nuotrauka #${i}`);
        e.stopImmediatePropagation(); // sustabdo kitų click event'ų vykdymą
      },
      true
    ); // true reiškia capture fazę, įvykis pagaunamas anksčiau už kitus
  });
});

document.querySelectorAll(".gallery div").forEach((item, i) => {
  item.addEventListener("click", () => {
    console.log("Paspausta nuotrauka #", i);
  });
});

document.querySelectorAll(".gallery img.thumb").forEach((img, i) => {
  img.addEventListener("click", () => {
    console.log(
      "Paspaudei ant:",
      img.dataset.full,
      "su caption:",
      img.dataset.caption
    );
  });
});

document.querySelectorAll(".gallery img.thumb").forEach((img) => {
  img.addEventListener("click", (e) => {
    e.stopPropagation(); // sustabdo click kilimą į tėvus
    console.log(
      "Paspaudei ant:",
      img.dataset.full,
      "caption:",
      img.dataset.caption
    );
  });
});
