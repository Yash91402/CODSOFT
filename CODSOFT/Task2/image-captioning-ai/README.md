# Local AI Image Captioning Web App

This project lets a user upload a JPG or PNG image, preview it in the browser, convert it to base64, analyze its pixels locally, and display a generated caption.

It does not use Claude, OpenAI, or any external API. No API key is required.

## Features

- JPG and PNG upload support
- Image preview before caption generation
- Browser-side base64 conversion
- Local image analysis using the Canvas API
- Loading state while the caption is generated
- Clean minimal UI
- Works by opening `index.html` directly
- Optional local Node.js static server

## Project Structure

```text
image-captioning-ai/
  package.json
  server.js
  public/
    index.html
    styles.css
    app.js
  README.md
```

## How It Works

1. The user selects a JPG or PNG file.
2. `public/app.js` checks the file type and size.
3. The browser converts the image to a data URL with `FileReader`.
4. The app extracts the base64 part of the data URL.
5. The image is drawn onto a hidden canvas.
6. JavaScript reads the image pixels with `getImageData`.
7. The app estimates:
   - brightness
   - dominant color tone
   - contrast
   - orientation
   - central visual balance
8. A caption is generated from those local image features.

Because this version does not use a real vision model, it cannot identify exact objects like "dog", "car", or "mountain". Instead, it creates descriptive visual captions such as:

```text
A bright, landscape-oriented image with a vivid cool blue color palette, balanced-contrast detail, and an even visual balance across the frame.
```

## How To Run

### Option 1: Open Directly

Open this file in your browser:

```text
public/index.html
```

This is the simplest option. No terminal, API key, or server is needed.

### Option 2: Run With Local Server

If you have Node.js installed, open a terminal in this folder:

```bash
cd image-captioning-ai
```

Then run:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## Important Code

### File Upload

The input accepts JPG and PNG images:

```html
<input id="imageInput" type="file" accept="image/jpeg,image/png" />
```

### File Validation

The app allows only JPG and PNG files up to 6 MB:

```js
const allowedTypes = ["image/jpeg", "image/png"];
const maxFileSize = 6 * 1024 * 1024;
```

### Base64 Conversion

The browser reads the selected file as a data URL:

```js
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
```

The base64 data is extracted like this:

```js
selectedImageBase64 = dataUrl.split(",")[1];
```

### Local Pixel Analysis

The app draws the image to a canvas:

```js
context.drawImage(image, 0, 0, width, height);
```

Then it reads the pixels:

```js
const pixels = context.getImageData(0, 0, width, height).data;
```

From those pixels, it calculates average color, brightness, contrast, and composition.

### Caption Generation

The caption is created from the local analysis:

```js
return `A ${analysis.brightness}, ${analysis.orientation} image with a ${colorPhrase}, ${analysis.contrast} detail, and ${focusPhrase}.`;
```

## Build Notes

There is no build step because this project uses plain HTML, CSS, and JavaScript.

To submit it, include the whole `image-captioning-ai` folder.

## Limitations

This project is intentionally API-free. That makes it easy to run, private, and free, but it also means the captions are based on visual statistics rather than object recognition.

For real object-aware captions, you would need a machine learning model or an external vision API. This version is designed to run completely by itself.
