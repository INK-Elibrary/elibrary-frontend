export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://elibrary.ink.samnangchan.me"
).replace(/\/+$/, "");
export const SITE_NAME = "INK E-Library";
export const SITE_TITLE =
  "INK E-Library — Khmer New Generation Institute Digital Library";
export const SITE_DESCRIPTION =
  "Access thousands of academic books, audio lessons, videos, and learning resources from Khmer New Generation Institute's digital library.";
export const SITE_IMAGE = `${SITE_URL}/og-social.png`;
export const SITE_KEYWORDS = [
  "Khmer New Generation Institute",
  "INK",
  "E-Library",
  "digital library",
  "academic books",
  "ebooks",
  "audio books",
  "video lectures",
  "student resources",
  "research materials",
  "online library",
];

export const getPageTitle = (pageTitle: string) =>
  `${pageTitle} | ${SITE_NAME}`;
export const getCanonicalUrl = (pathname: string) =>
  `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
export const getBookUrl = (id: string) => `${SITE_URL}/books/${id}`;
export const getImageUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path}`;
