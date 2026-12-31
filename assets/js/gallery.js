const viewer = document.querySelector("#image-viewer");

if (viewer && typeof viewer.showModal === "function") {
  const photo = viewer.querySelector("img");
  const label = viewer.querySelector("#viewer-caption");
  let opener;

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-expand]");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const thumbnail = link.querySelector("img");
    event.preventDefault();
    opener = link;
    label.textContent = link.closest("figure").querySelector("figcaption").textContent;
    photo.alt = thumbnail.alt;
    photo.src = link.href;
    photo.hidden = false;
    viewer.showModal();
  });

  viewer.addEventListener("close", () => {
    photo.hidden = true;
    photo.removeAttribute("src");
    opener?.focus({ preventScroll: true });
  });
}
