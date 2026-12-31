const SITE = "https://sehatrahub.vercel.app";

export default function sitemap() {
  return ["", "/ecole", "/donate", "/contact", "/founder", "/founder/more"].map(
    (page) => ({ url: `${SITE}${page}` })
  );
}