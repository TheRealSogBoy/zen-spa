/** @type {import('next').NextConfig} */
const isPreviewOrNonProd =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.postimg.cc",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    if (!isPreviewOrNonProd) {
      return [];
    }
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/servicios",
        destination: "/",
        permanent: true,
      },
      {
        source: "/catalog_products",
        destination: "/data/meta_catalog.csv",
        permanent: true,
      },
      // Legacy URLs still receiving Google Search impressions (rescued from 404)
      {
        source: "/roldanillo",
        destination: "/",
        permanent: true,
      },
      {
        source: "/mini-divas",
        destination: "/minidivas",
        permanent: true,
      },
      {
        source: "/massages",
        destination: "/masajes",
        permanent: true,
      },
      {
        source: "/facials",
        destination: "/faciales",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/nosotros",
        permanent: true,
      },
      // Preserve external compatibility for previously misnamed JPEG-as-PNG asset
      {
        source: "/images/friend-plans-bg.png",
        destination: "/images/friend-plans-bg.webp",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
