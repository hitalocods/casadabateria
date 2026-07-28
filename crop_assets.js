const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, 'assets');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const inputImage = path.join(__dirname, 'casa da bateria.png');

async function extractAssets() {
  const image = sharp(inputImage);
  const metadata = await image.metadata();
  console.log(`Source image size: ${metadata.width}x${metadata.height}`);

  // 1. Main Logo
  await image
    .clone()
    .extract({ left: 35, top: 40, width: 230, height: 75 })
    .toFile(path.join(outputDir, 'logo.png'));

  // 2. Hero Battery Pedestal & Products
  await image
    .clone()
    .extract({ left: 370, top: 155, width: 420, height: 450 })
    .toFile(path.join(outputDir, 'hero_batteries.png'));

  // 3. Delivery Badge
  await image
    .clone()
    .extract({ left: 570, top: 175, width: 200, height: 100 })
    .toFile(path.join(outputDir, 'delivery_badge.png'));

  // 4. Storefront Photo
  await image
    .clone()
    .extract({ left: 370, top: 1460, width: 405, height: 265 })
    .toFile(path.join(outputDir, 'storefront.jpg'));

  // 5. Brands
  await image
    .clone()
    .extract({ left: 40, top: 885, width: 130, height: 95 })
    .toFile(path.join(outputDir, 'brand_moura.png'));

  await image
    .clone()
    .extract({ left: 188, top: 885, width: 130, height: 95 })
    .toFile(path.join(outputDir, 'brand_heliar.png'));

  await image
    .clone()
    .extract({ left: 336, top: 885, width: 130, height: 95 })
    .toFile(path.join(outputDir, 'brand_pioneiro.png'));

  await image
    .clone()
    .extract({ left: 484, top: 885, width: 130, height: 95 })
    .toFile(path.join(outputDir, 'brand_cral.png'));

  await image
    .clone()
    .extract({ left: 632, top: 885, width: 130, height: 95 })
    .toFile(path.join(outputDir, 'brand_zetta.png'));

  console.log('Asset extraction complete!');
}

extractAssets().catch(err => console.error(err));
