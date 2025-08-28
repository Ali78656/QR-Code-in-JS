const qrInput = document.getElementById("qr-input");
const generateBtn = document.getElementById("generate-btn");
const qrImage = document.getElementById("qr-image");
const errorMessage = document.getElementById("error-message");

const generateQrCode = (data) => {
  if (data === "") {
    errorMessage.style.display = "block";
    qrImage.style.display = "none";
  } else {
    errorMessage.style.display = "none";
    qrImage.style.display = "block";
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
      data
    )}`;
  }
};

generateBtn.addEventListener("click", () => {
  generateQrCode(qrInput.value.trim());
});

// Generate a default QR code on page load
generateQrCode("https://www.frontendmentor.io");
