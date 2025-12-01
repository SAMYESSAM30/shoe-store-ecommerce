import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Optimize image
export const optimizeImage = async (inputPath, outputPath, options = {}) => {
  try {
    const {
      width = 1200,
      height = 1200,
      quality = 80,
      format = 'webp'
    } = options;

    await sharp(inputPath)
      .resize(width, height, {
        fit: 'inside',
        withoutEnlargement: true
      })
      .toFormat(format, { quality })
      .toFile(outputPath);

    return { success: true, outputPath };
  } catch (error) {
    console.error('Error optimizing image:', error);
    return { success: false, error: error.message };
  }
};

// Generate multiple sizes
export const generateImageSizes = async (inputPath, baseName) => {
  const sizes = [
    { width: 300, height: 300, suffix: 'thumb' },
    { width: 600, height: 600, suffix: 'medium' },
    { width: 1200, height: 1200, suffix: 'large' }
  ];

  const results = [];
  const uploadDir = path.join(__dirname, '../uploads');

  for (const size of sizes) {
    const outputPath = path.join(
      uploadDir,
      `${baseName}_${size.suffix}.webp`
    );
    
    const result = await optimizeImage(inputPath, outputPath, {
      width: size.width,
      height: size.height,
      format: 'webp'
    });

    if (result.success) {
      results.push({
        size: size.suffix,
        path: `/uploads/${baseName}_${size.suffix}.webp`
      });
    }
  }

  return results;
};

// Compress existing image
export const compressImage = async (inputPath, quality = 80) => {
  try {
    const ext = path.extname(inputPath);
    const baseName = path.basename(inputPath, ext);
    const dir = path.dirname(inputPath);
    const outputPath = path.join(dir, `${baseName}_compressed.webp`);

    await sharp(inputPath)
      .webp({ quality })
      .toFile(outputPath);

    return { success: true, outputPath };
  } catch (error) {
    console.error('Error compressing image:', error);
    return { success: false, error: error.message };
  }
};

export default {
  optimizeImage,
  generateImageSizes,
  compressImage
};

