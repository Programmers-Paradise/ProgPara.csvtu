import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC_DIR = path.join(process.cwd(), 'public');

// Configuration bounds for optimal web load speed
const CONFIG = {
  gallery: { maxWidth: 1200, maxHeight: 1200, quality: 75, maxSizeBytes: 120 * 1024 },
  members: { maxWidth: 600, maxHeight: 600, quality: 75, maxSizeBytes: 80 * 1024 },
  general: { maxWidth: 1200, maxHeight: 1200, quality: 75, maxSizeBytes: 150 * 1024 },
};

function getCategory(filePath) {
  const relPath = path.relative(PUBLIC_DIR, filePath).replace(/\\/g, '/');
  if (relPath.startsWith('gallery/')) return 'gallery';
  if (relPath.startsWith('members/')) return 'members';
  return 'general';
}

async function processImage(filePath) {
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();

  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
    return { skipped: true, path: filePath, originalSize: stat.size, newSize: stat.size };
  }

  const category = getCategory(filePath);
  const conf = CONFIG[category];

  try {
    // Read into buffer first to prevent file locks on Windows
    const inputBuffer = fs.readFileSync(filePath);
    const image = sharp(inputBuffer);
    const metadata = await image.metadata();

    // Check if resize or re-compression is necessary
    const needsResize = (metadata.width && metadata.width > conf.maxWidth) || (metadata.height && metadata.height > conf.maxHeight);
    const needsCompression = stat.size > conf.maxSizeBytes;

    if (!needsResize && !needsCompression) {
      return { skipped: true, path: filePath, originalSize: stat.size, newSize: stat.size };
    }

    let pipeline = sharp(inputBuffer);

    if (needsResize) {
      pipeline = pipeline.resize({
        width: conf.maxWidth,
        height: conf.maxHeight,
        fit: 'inside',
        withoutEnlargement: true,
      });
    }

    let outputBuffer;
    if (ext === '.png') {
      // Keep PNG format for transparency if applicable, but compress
      outputBuffer = await pipeline.png({ quality: conf.quality, compressionLevel: 9, palette: true }).toBuffer();
    } else {
      // JPG / JPEG
      outputBuffer = await pipeline.jpeg({ quality: conf.quality, mozjpeg: true, progressive: true }).toBuffer();
    }

    // Write compressed buffer back only if it is smaller than original
    if (outputBuffer.length < stat.size) {
      fs.writeFileSync(filePath, outputBuffer);
      return {
        optimized: true,
        path: filePath,
        originalSize: stat.size,
        newSize: outputBuffer.length,
        saved: stat.size - outputBuffer.length,
      };
    } else {
      return { skipped: true, path: filePath, originalSize: stat.size, newSize: stat.size };
    }
  } catch (err) {
    console.error(`Error processing ${filePath}:`, err.message);
    return { error: true, path: filePath, originalSize: stat.size, newSize: stat.size };
  }
}

async function main() {
  console.log('⚡ Starting build-time image optimization scan...');
  let totalOriginal = 0;
  let totalNew = 0;
  let optimizedCount = 0;

  function getAllFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        getAllFiles(fullPath, fileList);
      } else {
        fileList.push(fullPath);
      }
    }
    return fileList;
  }

  const allFiles = getAllFiles(PUBLIC_DIR);

  for (const filePath of allFiles) {
    const result = await processImage(filePath);
    totalOriginal += result.originalSize;
    totalNew += result.newSize;
    if (result.optimized) {
      optimizedCount++;
      const savedMb = (result.saved / (1024 * 1024)).toFixed(2);
      const origMb = (result.originalSize / (1024 * 1024)).toFixed(2);
      const newMb = (result.newSize / (1024 * 1024)).toFixed(2);
      const rel = path.relative(PUBLIC_DIR, filePath);
      console.log(`  ✓ Compressed public/${rel}: ${origMb}MB -> ${newMb}MB (saved ${savedMb}MB)`);
    }
  }

  const origTotalMb = (totalOriginal / (1024 * 1024)).toFixed(2);
  const newTotalMb = (totalNew / (1024 * 1024)).toFixed(2);
  const savedTotalMb = ((totalOriginal - totalNew) / (1024 * 1024)).toFixed(2);
  const pctSaved = (((totalOriginal - totalNew) / totalOriginal) * 100).toFixed(1);

  console.log('\n==========================================');
  console.log(`🎉 Image Optimization Complete!`);
  console.log(`   Files optimized: ${optimizedCount}`);
  console.log(`   Total size before: ${origTotalMb} MB`);
  console.log(`   Total size after:  ${newTotalMb} MB`);
  console.log(`   Bandwidth saved:   ${savedTotalMb} MB (${pctSaved}% reduction)`);
  console.log('==========================================\n');
}

main();
