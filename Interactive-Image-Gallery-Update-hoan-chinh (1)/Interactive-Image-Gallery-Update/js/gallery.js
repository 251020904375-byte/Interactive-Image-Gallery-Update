// This function runs when the pointer enters an image or the image receives keyboard focus.
function upDate(PreviewPic) {
  console.log("upDate event fired");
  console.log("PreviewPic alt:", PreviewPic.alt);
  console.log("PreviewPic source:", PreviewPic.src);

  const imageDiv = document.getElementById("image");
  imageDiv.textContent = PreviewPic.alt;
  imageDiv.style.backgroundImage = "url('" + PreviewPic.src + "')";
}

// This function restores the original preview when the pointer/focus leaves an image.
function undo() {
  console.log("undo event fired");

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over an image below to display here.";
}

// Add mouse and keyboard event listeners to all six thumbnails.
function addGalleryListeners() {
  console.log("Gallery listeners are being added");

  const previewImages = document.querySelectorAll(".preview");

  for (let i = 0; i < previewImages.length; i++) {
    previewImages[i].setAttribute("tabindex", "0");
    previewImages[i].addEventListener("mouseover", function () {
      upDate(previewImages[i]);
    });
    previewImages[i].addEventListener("mouseleave", undo);
    previewImages[i].addEventListener("focus", function () {
      upDate(previewImages[i]);
    });
    previewImages[i].addEventListener("blur", undo);
  }
}

window.addEventListener("load", addGalleryListeners);
