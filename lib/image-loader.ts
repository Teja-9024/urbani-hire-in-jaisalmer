import images from "@/data/cloudinary-images.json";

const cloudinary: Record<string, string> = images;

/**
 * Loader for every next/image (see next.config.ts). Uploaded photos come straight from
 * Cloudinary, resized and compressed there; anything else still goes through Next.js.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const url = cloudinary[src.split("?")[0]!];
  if (url) return url.replace("/upload/", `/upload/f_auto,q_${quality ?? "auto"},c_limit,w_${width}/`);
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality ?? 75}`;
}
