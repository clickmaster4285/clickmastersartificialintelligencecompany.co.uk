import { OG_SIZE } from "../../../lib/service-og";
import { toolOgAlt, toolOgImage } from "../_components/hub/tool-og";

export const alt = toolOgAlt("content-brief");
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return toolOgImage("content-brief");
}
