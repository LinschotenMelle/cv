import { renderShareImage } from "@/lib/share-image";

export const alt = "Melle Linschoten, app developer uit Hapert";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderShareImage(size);
}
