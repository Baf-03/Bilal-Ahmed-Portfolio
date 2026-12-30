const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const imageHosts = [
  "via.placeholder.com",
  "cdn.iconscout.com",
  "d3uom8aq23ax4d.cloudfront.net",
  "eiharold.com",
  "grademiners.com",
  "rawts.com.pk",
  "assets.zyrosite.com",
  "cdn.dribbble.com",
  "res.cloudinary.com",
  "cyan-tough-sheep.cyclic.app",
  "media.licdn.com",
];

/** @type {import('next').NextConfig} */
module.exports = {
  poweredByHeader: false,
  images: {
    remotePatterns: imageHosts.map((hostname) => ({ protocol: "https", hostname })),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
