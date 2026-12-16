import sharp from 'sharp';

/**
 * Dot-matrix signature band for the OG posters: the author's name set in
 * the site's 3×5 dot glyphs (mirrors LETTERS in src/components/
 * GlyphMatrix.astro — the same forms as the footer signature strip),
 * rasterised to a transparent PNG data URI at 1200px wide, 72px tall,
 * lit dots in ink #1c1917. Generated per request; the band is derived
 * from the profile name, so it never goes stale.
 */
const LETTERS: Record<string, string[]> = {
  ' ': ['0', '0', '0', '0', '0'],
  A: ['010', '101', '111', '101', '101'],
  B: ['110', '101', '110', '101', '110'],
  C: ['011', '100', '100', '100', '011'],
  D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  G: ['011', '100', '101', '101', '011'],
  H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'],
  J: ['001', '001', '001', '101', '010'],
  K: ['101', '101', '110', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  M: ['101', '111', '101', '101', '101'],
  N: ['110', '101', '101', '101', '101'],
  O: ['010', '101', '101', '101', '010'],
  P: ['111', '101', '111', '100', '100'],
  Q: ['010', '101', '101', '010', '001'],
  R: ['111', '101', '110', '101', '101'],
  S: ['011', '100', '010', '001', '110'],
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  V: ['101', '101', '101', '101', '010'],
  W: ['101', '101', '101', '111', '101'],
  X: ['101', '101', '010', '101', '101'],
  Y: ['101', '101', '010', '010', '010'],
  Z: ['111', '001', '010', '100', '111'],
};

const BAND_W = 1200;
const BAND_H = 72;

export async function dotBandDataUri(text: string): Promise<string> {
  const clean = text.toUpperCase().replace(/[^A-Z ]/g, ' ');
  const chars = [...clean].map((ch) => LETTERS[ch] ?? LETTERS[' ']);
  const rows = Array.from({ length: 5 }, (_, r) =>
    chars.map((l) => l[r]).join('00')
  );
  const cols = rows[0].length;
  const pitch = BAND_W / cols;
  const padY = (BAND_H - pitch * 5) / 2;
  const ink = [28, 25, 23];

  const buf = Buffer.alloc(BAND_W * BAND_H * 4, 0);
  const rad = pitch * 0.3;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < cols; c++) {
      if (rows[r][c] !== '1') continue;
      const cx = (c + 0.5) * pitch;
      const cy = padY + (r + 0.5) * pitch;
      const x0 = Math.floor(cx - rad);
      const x1 = Math.ceil(cx + rad);
      const y0 = Math.floor(cy - rad);
      const y1 = Math.ceil(cy + rad);
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          if (x < 0 || x >= BAND_W || y < 0 || y >= BAND_H) continue;
          const dx = x + 0.5 - cx;
          const dy = y + 0.5 - cy;
          if (dx * dx + dy * dy <= rad * rad) {
            const i = (y * BAND_W + x) * 4;
            buf[i] = ink[0];
            buf[i + 1] = ink[1];
            buf[i + 2] = ink[2];
            buf[i + 3] = 255;
          }
        }
      }
    }
  }

  const png = await sharp(buf, {
    raw: { width: BAND_W, height: BAND_H, channels: 4 },
  })
    .png({ palette: true })
    .toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}
