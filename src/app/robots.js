export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://sehatrahub.vercel.app/sitemap.xml",
  };
}