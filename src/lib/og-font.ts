/**
 * Unbounded for the next/og image routes (opengraph-image, icon,
 * apple-icon), read from the repo instead of fetched from Google Fonts.
 *
 * Why local: on 2026-12-05 Google Fonts began answering the build servers
 * with WOFF2, which Satori cannot read ("Unsupported OpenType signature
 * wOF2"), and every production build failed on /apple-icon. Earlier it had
 * also returned per-script subsets whose first block was Cyrillic, which
 * rendered mixed weights. A local TrueType file removes the network, the
 * format and the subset from the build entirely.
 *
 * Files: Unbounded v12 (SIL Open Font License), full TTF, in
 * src/assets/fonts/.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";

const FILES = {
  400: "Unbounded-400.ttf",
  700: "Unbounded-700.ttf",
} as const;

export async function loadUnbounded(
  weight: keyof typeof FILES
): Promise<ArrayBuffer> {
  const file = path.join(process.cwd(), "src", "assets", "fonts", FILES[weight]);
  const buf = await readFile(file);
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}
