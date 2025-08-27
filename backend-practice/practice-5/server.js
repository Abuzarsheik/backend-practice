import fs from "fs/promises";
import fsn, { mkdir } from "fs";
import { fileURLToPath } from "url";
import path, { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let files = await fs.readdir(__dirname);

for (const item of files) {
  let ext = path.extname(item).slice(1);
  {
    if (ext !== "js" && ext !== "json") {
      const folderPath = path.join(__dirname, ext);
      if (!fsn.existsSync(folderPath)) {
        fsn.mkdir(folderPath);
      } else {
        fsn.renameSync(
          path.join(__dirname, item),
          path.join(__dirname, ext, item)
        );
      }
    }
  }
}
