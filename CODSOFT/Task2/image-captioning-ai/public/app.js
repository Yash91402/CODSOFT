const captionForm = document.querySelector("#captionForm");
const imageInput = document.querySelector("#imageInput");
const uploadBox = document.querySelector("#uploadBox");
const previewImage = document.querySelector("#previewImage");
const imageFrame = document.querySelector("#imageFrame");
const generateButton = document.querySelector("#generateButton");
const captionText = document.querySelector("#captionText");
const message = document.querySelector("#message");

const allowedTypes = ["image/jpeg", "image/png"];
const maxFileSize = 6 * 1024 * 1024;

let selectedImage = null;
let selectedImageBase64 = "";
let selectedImageDataUrl = "";

function showMessage(text, type = "info") {
  message.textContent = text;
  message.classList.toggle("error", type === "error");
}

function setLoading(isLoading) {
  generateButton.disabled = isLoading || !selectedImage;
  generateButton.textContent = isLoading ? "Generating..." : "Generate Caption";
  imageInput.disabled = isLoading;
}

function resetResult() {
  captionText.textContent = "Your caption will appear here.";
  showMessage("");
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result);
    };

    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load the selected image."));
    image.src = src;
  });
}

function validateFile(file) {
  if (!file) {
    return "Please choose an image first.";
  }

  if (!allowedTypes.includes(file.type)) {
    return "Please upload a JPG or PNG image.";
  }

  if (file.size > maxFileSize) {
    return "Please upload an image under 6 MB.";
  }

  return null;
}

function previewFile(file, dataUrl) {
  previewImage.src = dataUrl;
  previewImage.hidden = false;
  imageFrame.querySelector("p").hidden = true;
  uploadBox.querySelector(".upload-title").textContent = file.name;
  uploadBox.querySelector(".upload-hint").textContent = "Ready to generate a caption";
}

function getToneName(red, green, blue) {
  if (red > green + 24 && red > blue + 24) {
    return "warm red";
  }

  if (green > red + 18 && green > blue + 18) {
    return "green";
  }

  if (blue > red + 20 && blue > green + 12) {
    return "cool blue";
  }

  if (red > 170 && green > 135 && blue < 115) {
    return "golden";
  }

  if (Math.abs(red - green) < 18 && Math.abs(green - blue) < 18) {
    return "neutral";
  }

  return "mixed";
}

function getBrightnessName(brightness) {
  if (brightness < 70) {
    return "dark";
  }

  if (brightness < 130) {
    return "softly lit";
  }

  if (brightness < 190) {
    return "bright";
  }

  return "very bright";
}

function getContrastName(contrast) {
  if (contrast < 35) {
    return "low-contrast";
  }

  if (contrast < 65) {
    return "balanced-contrast";
  }

  return "high-contrast";
}

function getOrientationName(width, height) {
  if (Math.abs(width - height) < Math.max(width, height) * 0.12) {
    return "square";
  }

  return width > height ? "landscape-oriented" : "portrait-oriented";
}

function analyzeImagePixels(image) {
  const canvas = document.createElement("canvas");
  const maxSize = 120;
  const scale = Math.min(maxSize / image.naturalWidth, maxSize / image.naturalHeight, 1);
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d");

  canvas.width = width;
  canvas.height = height;
  context.drawImage(image, 0, 0, width, height);

  const pixels = context.getImageData(0, 0, width, height).data;
  let redTotal = 0;
  let greenTotal = 0;
  let blueTotal = 0;
  let brightnessTotal = 0;
  let brightnessSquares = 0;
  let colorfulPixels = 0;
  let centerBrightness = 0;
  let centerCount = 0;
  let borderBrightness = 0;
  let borderCount = 0;

  for (let index = 0; index < pixels.length; index += 4) {
    const pixelNumber = index / 4;
    const x = pixelNumber % width;
    const y = Math.floor(pixelNumber / width);
    const red = pixels[index];
    const green = pixels[index + 1];
    const blue = pixels[index + 2];
    const brightness = (red + green + blue) / 3;
    const colorSpread = Math.max(red, green, blue) - Math.min(red, green, blue);

    redTotal += red;
    greenTotal += green;
    blueTotal += blue;
    brightnessTotal += brightness;
    brightnessSquares += brightness * brightness;

    if (colorSpread > 45) {
      colorfulPixels += 1;
    }

    const isCenter =
      x > width * 0.28 &&
      x < width * 0.72 &&
      y > height * 0.28 &&
      y < height * 0.72;

    if (isCenter) {
      centerBrightness += brightness;
      centerCount += 1;
    } else {
      borderBrightness += brightness;
      borderCount += 1;
    }
  }

  const pixelCount = pixels.length / 4;
  const averageRed = redTotal / pixelCount;
  const averageGreen = greenTotal / pixelCount;
  const averageBlue = blueTotal / pixelCount;
  const averageBrightness = brightnessTotal / pixelCount;
  const variance = brightnessSquares / pixelCount - averageBrightness * averageBrightness;
  const contrast = Math.sqrt(Math.max(variance, 0));
  const colorfulness = colorfulPixels / pixelCount;
  const centerAverage = centerBrightness / Math.max(centerCount, 1);
  const borderAverage = borderBrightness / Math.max(borderCount, 1);

  return {
    tone: getToneName(averageRed, averageGreen, averageBlue),
    brightness: getBrightnessName(averageBrightness),
    contrast: getContrastName(contrast),
    orientation: getOrientationName(image.naturalWidth, image.naturalHeight),
    colorfulness,
    centerDifference: centerAverage - borderAverage,
    width: image.naturalWidth,
    height: image.naturalHeight,
  };
}

function buildCaption(analysis) {
  const colorPhrase =
    analysis.colorfulness > 0.42
      ? `vivid ${analysis.tone} color palette`
      : `${analysis.tone} color palette`;

  const focusPhrase =
    analysis.centerDifference > 18
      ? "a brighter central area"
      : analysis.centerDifference < -18
        ? "darker detail near the center"
        : "an even visual balance across the frame";

  return `A ${analysis.brightness}, ${analysis.orientation} image with a ${colorPhrase}, ${analysis.contrast} detail, and ${focusPhrase}.`;
}

async function generateLocalCaption() {
  const image = await loadImage(selectedImageDataUrl);
  const analysis = analyzeImagePixels(image);
  return buildCaption(analysis);
}

imageInput.addEventListener("change", async () => {
  const file = imageInput.files[0];
  const validationError = validateFile(file);

  resetResult();

  if (validationError) {
    selectedImage = null;
    selectedImageBase64 = "";
    selectedImageDataUrl = "";
    previewImage.hidden = true;
    imageFrame.querySelector("p").hidden = false;
    uploadBox.querySelector(".upload-title").textContent = "Choose an image";
    uploadBox.querySelector(".upload-hint").textContent = "JPG or PNG, up to 6 MB";
    generateButton.disabled = true;
    showMessage(validationError, "error");
    return;
  }

  try {
    const dataUrl = await fileToDataUrl(file);

    selectedImage = file;
    selectedImageDataUrl = dataUrl;
    selectedImageBase64 = dataUrl.split(",")[1];
    previewFile(file, dataUrl);
    generateButton.disabled = false;
    showMessage("Image loaded locally. Ready to generate a caption.");
  } catch (error) {
    selectedImage = null;
    selectedImageBase64 = "";
    selectedImageDataUrl = "";
    generateButton.disabled = true;
    showMessage(error.message || "Could not load the selected image.", "error");
  }
});

captionForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const validationError = validateFile(selectedImage);
  if (validationError) {
    showMessage(validationError, "error");
    return;
  }

  setLoading(true);
  captionText.textContent = "Generating caption...";
  showMessage("Analyzing the image locally in your browser.");

  try {
    const caption = await generateLocalCaption();

    captionText.textContent = caption;
    showMessage(`Caption generated locally. Base64 size: ${selectedImageBase64.length} characters.`);
  } catch (error) {
    captionText.textContent = "Your caption will appear here.";
    showMessage(error.message || "Something went wrong.", "error");
  } finally {
    setLoading(false);
  }
});
