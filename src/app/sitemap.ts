import type { MetadataRoute } from "next";

const baseUrl = "https://autopro.pp.ua";
const locales = ["uk", "en", "ru"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    alternates: {
      languages: {
        uk: `${baseUrl}/uk`,
        en: `${baseUrl}/en`,
        ru: `${baseUrl}/ru`,
      },
    },
  }));
}
