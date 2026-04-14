// scripts/generate-icons.js
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const inputFile = path.join(__dirname, '../public/ajr-icon.ico');
const outputDir = path.join(__dirname, '../public/icons');

// Создаем папку если её нет
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function generateIcons() {
  console.log('🎨 Generating PWA icons...\n');
  
  for (const size of sizes) {
    const outputFile = path.join(outputDir, `icon-${size}x${size}.png`);
    
    try {
      await sharp(inputFile)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 15, g: 17, b: 19, alpha: 0 } // Цвет фона #0F1113
        })
        .png()
        .toFile(outputFile);
      
      console.log(`✅ Generated ${size}x${size} icon`);
    } catch (error) {
      console.error(`❌ Error generating ${size}x${size}:`, error.message);
    }
  }
  
  // Создаем также favicon.ico и apple-touch-icon
  try {
    await sharp(inputFile)
      .resize(32, 32)
      .toFile(path.join(__dirname, '../public/favicon.png'));
    console.log('✅ Generated favicon.png');
    
    await sharp(inputFile)
      .resize(180, 180)
      .toFile(path.join(__dirname, '../public/apple-touch-icon.png'));
    console.log('✅ Generated apple-touch-icon.png');
  } catch (error) {
    console.error('❌ Error generating additional icons:', error.message);
  }
  
  console.log('\n✨ All icons generated successfully!');
}

generateIcons();