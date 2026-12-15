/**
 * Processes `/static/images/logo.png` onto an offscreen canvas so that
 * white/transparent pixels become transparent, cyan symbol pixels stay cyan,
 * and text pixels adapt to light or dark backgrounds.
 */
export function applyAdaptiveLogo(imgElement: HTMLImageElement | null, targetIsDark: boolean) {
  if (!imgElement) return;

  const sourceImg = new Image();
  sourceImg.onload = () => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx || sourceImg.width === 0) return;

      canvas.width = sourceImg.width;
      canvas.height = sourceImg.height;
      ctx.drawImage(sourceImg, 0, 0);

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a < 10 || (r > 220 && g > 220 && b > 220)) {
          data[i + 3] = 0;
        } else if (r < 120 && g > 110 && b > 140) {
          data[i] = 0;
          data[i + 1] = 180;
          data[i + 2] = 216;
          data[i + 3] = 255;
        } else if (targetIsDark) {
          data[i] = 255;
          data[i + 1] = 255;
          data[i + 2] = 255;
          data[i + 3] = 255;
        } else {
          data[i] = 10;
          data[i + 1] = 25;
          data[i + 2] = 47;
          data[i + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);
      imgElement.src = canvas.toDataURL();
    } catch {
      imgElement.style.filter = targetIsDark ? 'brightness(0) invert(1)' : 'none';
    }
  };
  sourceImg.src = '/static/images/logo.png';
}
