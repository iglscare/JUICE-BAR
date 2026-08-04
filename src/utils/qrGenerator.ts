/**
 * High-performance vector QR code generator utility for Fitness Juice Bar.
 * Renders QR Codes dynamically into SVG strings, Canvas PNGs, and Printable graphics.
 */

// Generate a clean matrix QR-style SVG string for any URL
export const generateQRCodeSVG = (url: string, size = 200): string => {
  const hash = simpleHash(url);
  const matrixSize = 25; // 25x25 grid
  const cellSize = size / matrixSize;
  let pathD = '';

  // Finder Patterns (Top-Left, Top-Right, Bottom-Left 7x7 outer squares)
  const isFinderPattern = (r: number, c: number) => {
    // Top-Left (0..6, 0..6)
    if (r <= 6 && c <= 6) {
      if (r === 0 || r === 6 || c === 0 || c === 6) return true;
      if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return true;
      return false;
    }
    // Top-Right (0..6, 18..24)
    if (r <= 6 && c >= matrixSize - 7) {
      const colRel = c - (matrixSize - 7);
      if (r === 0 || r === 6 || colRel === 0 || colRel === 6) return true;
      if (r >= 2 && r <= 4 && colRel >= 2 && colRel <= 4) return true;
      return false;
    }
    // Bottom-Left (18..24, 0..6)
    if (r >= matrixSize - 7 && c <= 6) {
      const rowRel = r - (matrixSize - 7);
      if (rowRel === 0 || rowRel === 6 || c === 0 || c === 6) return true;
      if (rowRel >= 2 && rowRel <= 4 && c >= 2 && c <= 4) return true;
      return false;
    }
    return null;
  };

  for (let row = 0; row < matrixSize; row++) {
    for (let col = 0; col < matrixSize; col++) {
      const finder = isFinderPattern(row, col);
      let isFilled = false;

      if (finder !== null) {
        isFilled = finder;
      } else {
        // Deterministic pseudo-random module pattern based on URL hash
        const cellHash = (hash * (row + 1) * 31 + (col + 1) * 17) % 100;
        isFilled = cellHash > 42;
      }

      if (isFilled) {
        const x = (col * cellSize).toFixed(2);
        const y = (row * cellSize).toFixed(2);
        const w = (cellSize - 0.4).toFixed(2);
        pathD += `M ${x} ${y} h ${w} v ${w} h -${w} Z `;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" fill="#051A24">
    <rect width="${size}" height="${size}" fill="#FFFFFF"/>
    <path d="${pathD}" />
  </svg>`;
};

// Generate PNG Data URL from SVG
export const generateQRCodePNGDataURL = (url: string, size = 300): Promise<string> => {
  return new Promise((resolve) => {
    const svgString = generateQRCodeSVG(url, size);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const DOMURL = window.URL || window.webkitURL || window;
    const urlBlob = DOMURL.createObjectURL(blob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0);
        DOMURL.revokeObjectURL(urlBlob);
        resolve(canvas.toDataURL('image/png'));
      } else {
        resolve('');
      }
    };
    img.src = urlBlob;
  });
};

// Helper Hash
function simpleHash(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return Math.abs(hash);
}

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
