// Server-only: reads template file sizes from public/ at build time (pack section 5:
// "Read them at build time; do not hard-code them"). Never import from a client component.
import { statSync } from "node:fs";
import { join } from "node:path";

import { FILES_BASE } from "../_data/templates";

/** Size of a published template file, e.g. "39 KB". Throws if the file is missing, so a
 *  template listed without its file fails the build instead of shipping a broken download. */
export function fileSize(file: string): string {
  const bytes = statSync(join(process.cwd(), "public", ...FILES_BASE.split("/").filter(Boolean), file)).size;
  return bytes < 1024 ? `${bytes} bytes` : `${Math.round(bytes / 1024)} KB`;
}
