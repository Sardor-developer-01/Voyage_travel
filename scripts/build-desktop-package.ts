import { ZipArchive } from 'archiver';
import fs from 'fs';
import path from 'path';

const ROOT_FOLDER = 'voyage-travel';

const USED_SRC_ASSETS = new Set(['voyage_brand_logo_1789476832187.jpg']);

function addDirectoryFiltered(
  zip: ZipArchive,
  srcDir: string,
  zipDir: string,
  shouldInclude?: (fullPath: string, relPath: string) => boolean
) {
  if (!fs.existsSync(srcDir)) return;
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(srcDir, entry.name);
    const relPath = path.posix.join(zipDir, entry.name);
    if (shouldInclude && !shouldInclude(fullPath, relPath)) {
      continue;
    }
    if (entry.isDirectory()) {
      addDirectoryFiltered(zip, fullPath, relPath, shouldInclude);
    } else if (entry.isFile()) {
      const mode = entry.name.endsWith('.sh') ? 0o755 : 0o644;
      zip.file(fullPath, { name: `${ROOT_FOLDER}/${relPath}`, mode });
    }
  }
}

export async function generateDesktopZip(): Promise<string> {
  const outputDir = path.join(process.cwd(), 'public', 'downloads');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, 'voyage-travel-desktop.zip');
  const tmpPath = path.join(outputDir, 'voyage-travel-desktop.tmp.zip');
  const output = fs.createWriteStream(tmpPath);
  const zip = new ZipArchive({ zlib: { level: 9 } });

  const done = new Promise<string>((resolve, reject) => {
    output.on('close', () => {
      fs.renameSync(tmpPath, outputPath);
      console.log(`Desktop package successfully generated: ${outputPath} (${zip.pointer()} bytes)`);
      resolve(outputPath);
    });
    output.on('error', (err) => {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      reject(err);
    });
    zip.on('error', (err) => {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      reject(err);
    });
  });

  zip.pipe(output);

  // Add source directories cleanly (skip unused duplicate images under src/assets/images)
  addDirectoryFiltered(zip, 'src', 'src', (_fullPath, relPath) => {
    if (relPath.startsWith('src/assets/images/')) {
      const base = path.posix.basename(relPath);
      return USED_SRC_ASSETS.has(base);
    }
    return true;
  });

  addDirectoryFiltered(zip, 'server', 'server');
  addDirectoryFiltered(zip, 'data', 'data');
  addDirectoryFiltered(zip, 'scripts', 'scripts');
  addDirectoryFiltered(zip, 'public/images', 'public/images');
  addDirectoryFiltered(zip, 'public/assets', 'public/assets', (_fullPath, relPath) => {
    return !relPath.endsWith('/.gitignore') && !relPath.includes('/downloads/');
  });

  // Add root & public files
  const rootFiles = [
    'server.ts',
    'index.html',
    'package.json',
    'tsconfig.json',
    'vite.config.ts',
    '.env.example',
    '.gitignore',
    'metadata.json',
    "DESKTOP_QO'LLANMA.md",
    'bun.lock',
    'public/icon.svg',
    'public/apple-touch-icon.png',
    'public/favicon.ico',
    'public/pwa-192x192.png',
    'public/pwa-512x512.png',
    'public/pwa-maskable-512x512.png',
  ];

  for (const f of rootFiles) {
    if (fs.existsSync(f)) {
      zip.file(f, { name: `${ROOT_FOLDER}/${f}`, mode: 0o644 });
    }
  }

  // Normalize Windows launcher to CRLF for maximum cmd.exe compatibility
  if (fs.existsSync('start-windows.bat')) {
    const batContent = fs.readFileSync('start-windows.bat', 'utf8').replace(/\r?\n/g, '\r\n');
    zip.append(batContent, { name: `${ROOT_FOLDER}/start-windows.bat`, mode: 0o644 });
  }

  // Normalize macOS/Linux launcher to LF with executable bit set
  if (fs.existsSync('start-mac-linux.sh')) {
    const shContent = fs.readFileSync('start-mac-linux.sh', 'utf8').replace(/\r?\n/g, '\n');
    zip.append(shContent, { name: `${ROOT_FOLDER}/start-mac-linux.sh`, mode: 0o755 });
  }

  await zip.finalize();
  return done;
}

// Allow direct run
if (process.argv[1]?.endsWith('build-desktop-package.ts')) {
  generateDesktopZip().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
