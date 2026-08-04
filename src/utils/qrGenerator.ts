import QRCode from 'qrcode';

/**
 * Enterprise QR Code generator utility for Fitness Juice Bar.
 * Produces 100% REAL, CAMERA-SCANNABLE QR codes for any URL.
 */

// Generate a real scannable SVG string (Promise-based & helper)
export const generateQRCodeSVGAsync = async (url: string, size = 200): Promise<string> => {
  try {
    return await QRCode.toString(url, {
      type: 'svg',
      width: size,
      margin: 1,
      color: {
        dark: '#051A24',
        light: '#FFFFFF',
      },
    });
  } catch (err) {
    console.error('Error generating SVG QR code:', err);
    return '';
  }
};

// Generate PNG Data URL (100% scannable by smartphone camera)
export const generateQRCodePNGDataURL = async (url: string, size = 400): Promise<string> => {
  try {
    return await QRCode.toDataURL(url, {
      width: size,
      margin: 1,
      color: {
        dark: '#051A24',
        light: '#FFFFFF',
      },
    });
  } catch (err) {
    console.error('Error generating PNG QR code:', err);
    return '';
  }
};

// Synchronous SVG generator fallback using pure QR matrix algorithm
export const generateQRCodeSVG = (url: string, size = 200): string => {
  try {
    // Generate QR matrix using QRCode.create
    const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
    const modules = qr.modules;
    const count = modules.size;
    const cellSize = size / count;
    let pathD = '';

    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (modules.get(r, c)) {
          const x = (c * cellSize).toFixed(2);
          const y = (r * cellSize).toFixed(2);
          const w = (cellSize + 0.1).toFixed(2);
          pathD += `M ${x} ${y} h ${w} v ${w} h -${w} Z `;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" fill="#FFFFFF"/>
      <path d="${pathD}" fill="#051A24" />
    </svg>`;
  } catch (err) {
    console.error('Error in synchronous SVG QR generation:', err);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="#FFFFFF"/></svg>`;
  }
};

// Download File Helper
export const triggerFileDownload = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
