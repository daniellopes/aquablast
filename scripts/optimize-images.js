import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const inputDirs = [
  path.join(rootDir, 'public/carrossel'),
  path.join(rootDir, 'public/carrossel-mobile'),
];

// Options for optimization
const jpgOptions = { quality: 75, progressive: true };
const pngOptions = { quality: 75, progressive: true };
const webpOptions = { quality: 75 };

async function optimizeImage(filePath) {
  const fileInfo = path.parse(filePath);
  const extension = fileInfo.ext.toLowerCase();
  
  console.log(`Optimizing: ${filePath}`);
  
  try {
    let sharpInstance = sharp(filePath);
    
    // Get image metadata
    const metadata = await sharpInstance.metadata();
    
    // Resize large images if needed (keeping aspect ratio)
    if (metadata.width > 1600) {
      sharpInstance = sharpInstance.resize({ width: 1600, withoutEnlargement: true });
    }
    
    // Apply format-specific optimizations
    if (extension === '.jpg' || extension === '.jpeg') {
      await sharpInstance
        .jpeg(jpgOptions)
        .toBuffer()
        .then(data => fs.writeFileSync(filePath, data));
        
      // Also create WebP version
      const webpPath = path.join(fileInfo.dir, `${fileInfo.name}.webp`);
      await sharpInstance
        .webp(webpOptions)
        .toFile(webpPath);
        
    } else if (extension === '.png') {
      await sharpInstance
        .png(pngOptions)
        .toBuffer()
        .then(data => fs.writeFileSync(filePath, data));
        
      // Also create WebP version
      const webpPath = path.join(fileInfo.dir, `${fileInfo.name}.webp`);
      await sharpInstance
        .webp(webpOptions)
        .toFile(webpPath);
    }
    
    // Get stats about file size reduction
    const originalSize = metadata.size;
    const optimizedSize = fs.statSync(filePath).size;
    const reduction = ((originalSize - optimizedSize) / originalSize * 100).toFixed(2);
    
    console.log(`✅ ${filePath}: ${(originalSize/1024).toFixed(2)}KB → ${(optimizedSize/1024).toFixed(2)}KB (${reduction}% reduction)`);
  } catch (error) {
    console.error(`❌ Error optimizing ${filePath}:`, error);
  }
}

async function processDirectory(dirPath) {
  try {
    if (!fs.existsSync(dirPath)) {
      console.error(`Directory does not exist: ${dirPath}`);
      return;
    }
    
    const files = fs.readdirSync(dirPath);
    
    for (const file of files) {
      const filePath = path.join(dirPath, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        // Recursively process subdirectories
        await processDirectory(filePath);
      } else {
        const ext = path.extname(file).toLowerCase();
        if (['.jpg', '.jpeg', '.png'].includes(ext)) {
          await optimizeImage(filePath);
        }
      }
    }
  } catch (error) {
    console.error(`Error processing directory ${dirPath}:`, error);
  }
}

async function main() {
  console.log('🔍 Starting image optimization...');
  
  for (const dir of inputDirs) {
    console.log(`\nProcessing directory: ${dir}`);
    await processDirectory(dir);
  }
  
  console.log('\n✨ Image optimization complete!');
}

main().catch(error => {
  console.error('Error running optimization script:', error);
  process.exit(1);
}); 