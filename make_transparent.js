const sharp = require('sharp');
const path = require('path');

async function processLogosAndImages() {
  const assetsDir = path.join(__dirname, 'assets');
  const logoPath = path.join(assetsDir, 'logo.png');

  const { data, info } = await sharp(logoPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixelData = Buffer.from(data);
  for (let i = 0; i < pixelData.length; i += 4) {
    const r = pixelData[i];
    const g = pixelData[i + 1];
    const b = pixelData[i + 2];

    // If near white, turn transparent
    if (r > 240 && g > 240 && b > 240) {
      pixelData[i + 3] = 0;
    }
  }

  await sharp(pixelData, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4
    }
  })
  .png()
  .toFile(path.join(assetsDir, 'logo_clean.png'));

  console.log('Clean transparent logo created successfully!');
}

processLogosAndImages().catch(err => console.error(err));
