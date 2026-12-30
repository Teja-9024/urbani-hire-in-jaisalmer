import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { MAIN_SITE_SECTIONS, MAIN_SITE_URL } from "./lib/main-site";

// Hash of the hero image files. It changes whenever an image is replaced, so the image URLs
// change too and browsers, the CDN and the Next.js image cache never serve a stale copy.
function heroImageVersion() {
  const dir = path.join(process.cwd(), "public", "images", "hero");
  const hash = createHash("md5");
  for (const file of readdirSync(dir).sort()) hash.update(file).update(readFileSync(path.join(dir, file)));
  return hash.digest("hex").slice(0, 10);
}

const RAJASTHAN = "(jaipur|udaipur|jodhpur|jaisalmer|bikaner|mount-abu)";

/** [old path here, path on the main website]. Order matters: the specific rule comes first. */
const legacyRedirects = [
  ["/our-fleet", "/urbania-hire"],
  ["/force-urbania-in-:city", "/urbania-hire/:city"],
  [`/tempo-traveller-in-:city${RAJASTHAN}`, "/tempo-traveller/tempo-traveller-in-:city"],
  ["/tempo-traveller-in-:city", "/tempo-traveller"],
  [`/taxi-service-in-:city${RAJASTHAN}`, "/taxi-services/taxi-service-in-:city"],
  ["/taxi-service-in-:city", "/taxi-services"],
  [`/mini-bus-service-in-:city${RAJASTHAN}`, "/bus-services/mini-bus-service-in-:city"],
  ["/mini-bus-service-in-:city", "/bus-services"],
  ["/ajmer-tour", "/rajasthan-tours/pushkar-tour"],
  ["/:city(jaipur|udaipur|mount-abu|jodhpur|jaisalmer|bikaner|delhi|agra|pushkar)-tour", "/rajasthan-tours/:city-tour"],
  ["/15-seater-urbania", "/fleet/force-urbania-dx-15-seater"],
  ["/:seats(12|17)-seater-urbania", "/urbania-hire"],
  ["/innova", "/fleet/toyota-innova"],
  ["/innova-crysta", "/fleet/toyota-innova-crysta"],
  ["/:seats(35|40|50)-seater-bus", "/fleet/:seats-seater-bus"],
  ["/:seats(25|30|45)-seater-bus", "/bus-services"],
  ["/delhi-to-:place", "/urbania-hire/delhi"],
  ["/vehicles/:path*", "/urbania-hire"],
  ["/cities/:path*", "/urbania-hire"],
  ["/tours/:path*", "/rajasthan-tours"],
  ["/force-urbania/:path*", "/urbania-hire"],
].map(([source, path]) => ({ source: source!, destination: `${MAIN_SITE_URL}${path}`, permanent: true }));

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_HERO_IMAGE_VERSION: heroImageVersion() },
  reactStrictMode: true,
  images: {
    // Serves uploaded photos from Cloudinary.
    loaderFile: "./lib/image-loader.ts",
    formats: ["image/avif", "image/webp"],
    // Allow a ?v= cache-busting query on local images (see HERO_IMAGE_VERSION in Hero.tsx).
    localPatterns: [{ pathname: "/images/**" }],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // One canonical host for this website.
      {
        source: "/:path*",
        has: [{ type: "host", value: "urbaniahireinjaisalmer.com" }],
        destination: "https://www.urbaniahireinjaisalmer.com/:path*",
        permanent: true,
      },
      // Old URLs of this website, sent to the closest page on the main website.
      ...legacyRedirects,
      // Only the home page is served here; see lib/main-site.ts.
      // The section page and its sub-pages need separate rules: with a single ":path*" rule the
      // host adds a trailing slash to the section page, which costs a second redirect.
      ...MAIN_SITE_SECTIONS.flatMap((section) => [
        { source: `/${section}`, destination: `${MAIN_SITE_URL}/${section}`, permanent: true },
        { source: `/${section}/:path+`, destination: `${MAIN_SITE_URL}/${section}/:path+`, permanent: true },
      ]),
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
