import { OG_SIZE, serviceOgImage } from "../../lib/service-og";

// Social sharing image for /resources/free-tools (built at build time).
// The page's metadata sets openGraph without an image, so without this file shares have no picture.
export const alt = "Free AI, SEO & Business Tools UK – ClickMasters";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return serviceOgImage({
    title: "Free AI, SEO & Business Tools",
    accent: "No account needed",
    rows: [
      [["AI readiness", "purple"], ["Automation ROI", "purple"]],
      [["SERP preview", "plain"], ["Schema markup", "plain"]],
      [["Content brief", "teal"], ["Word counter", "teal"]],
      [["UTM link builder", "sun"]],
    ],
  });
}
