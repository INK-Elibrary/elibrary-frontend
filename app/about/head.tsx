import {
  getCanonicalUrl,
  getPageTitle,
  SITE_DESCRIPTION,
  SITE_IMAGE,
} from "@/lib/seo";

const title = getPageTitle("About INK E-Library");
const description =
  "Learn about INK E-Library and Khmer New Generation Institute — degree programs, fields of study, our mission, and how to reach us in Phnom Penh.";
const url = getCanonicalUrl("/about");

export default function Head() {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SITE_IMAGE} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SITE_IMAGE} />
    </>
  );
}
