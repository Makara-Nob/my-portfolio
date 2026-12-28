import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

for (const folder of [
  "src/assets/projects/vetms",
  "src/assets/projects/naga",
]) {
  for (const file of await readdir(folder)) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;

    const input = path.join(folder, file);
    const name = path.join(folder, path.parse(file).name);

    await sharp(input)
      .resize({
        width: 1600,
        height: 1600,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toFile(`${name}.webp`);

    await sharp(input)
      .resize({ width: 240, withoutEnlargement: true })
      .webp({ quality: 70 })
      .toFile(`${name}-thumb.webp`);
  }
}
