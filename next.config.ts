import type { NextConfig } from "next";
import { legacyRedirects } from "./app/lib/redirects";
import { site } from "./app/lib/site";

const nextConfig: NextConfig = {
  images: {
    // All photos are served from public/images; no remote hosts are needed.
    qualities: [75, 90],
  },
  async headers() {
    // The 3D models are pages of their own, shown inside Our Story. Their titles carry the academy's old street
    // addresses, so keep them out of search results, where they could be taken for the current one.
    return [{ source: "/3d/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  async redirects() {
    // Once www.teamcama.com points at Vercel, set CANONICAL_HOST_LIVE=1 in the Vercel
    // project so the *.vercel.app alias stops serving a second copy of the site.
    // Leave it unset until then, or the preview URL would bounce to the old site.
    const hostRedirect = process.env.CANONICAL_HOST_LIVE === "1"
      ? [{
          source: "/:path*",
          has: [{ type: "host" as const, value: site.vercelHost }],
          destination: `${site.url}/:path*`,
          permanent: true,
        }]
      : [];
    return [
      ...hostRedirect,
      ...legacyRedirects.map(redirect => ({ ...redirect, permanent: true })),
    ];
  },
};

export default nextConfig;
