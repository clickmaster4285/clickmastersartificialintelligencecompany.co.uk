import { OG_SIZE, serviceOgImage } from "../../../lib/service-og";
import { OG } from "./content";

// Social sharing image for /services/software-development/microservices-architecture (built at build time).
export const alt = "Microservices Architecture Services UK – ClickMasters";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return serviceOgImage(OG);
}
