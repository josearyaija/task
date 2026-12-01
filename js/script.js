// Photo switcher for Aryaija Jose's exam web page
document.addEventListener("DOMContentLoaded", function () {
  const photos = [
    {
      src: "image.png",
      alt: "Aryaija Jose - Photo 1"
    },
    {
      src: "image copy.png",
      alt: "Aryaija Jose - Photo 2"
    }
  ];

  let currentIndex = 0;

  const profilePhoto = document.getElementById("profilePhoto");
  const photoCounter = document.getElementById("photoCounter");
  const photoFrame = document.getElementById("photoFrame");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  function updatePhoto(index) {
    currentIndex = (index + photos.length) % photos.length;
    profilePhoto.src = photos[currentIndex].src;
    profilePhoto.alt = photos[currentIndex].alt;
    photoCounter.textContent = `Photo ${currentIndex + 1} of ${photos.length}`;
  }

  function showNextPhoto() {
    updatePhoto(currentIndex + 1);
  }

  function showPreviousPhoto() {
    updatePhoto(currentIndex - 1);
  }

  // Switch photo when clicking the image itself
  photoFrame.addEventListener("click", showNextPhoto);

  // Switch photo using Next Image and Previous Image buttons
  nextBtn.addEventListener("click", showNextPhoto);
  prevBtn.addEventListener("click", showPreviousPhoto);
});
