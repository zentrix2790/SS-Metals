import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getProductSlugs } from "@/lib/product-pages";
import { getSupplierSlugs } from "@/lib/supplier-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/products", "/supplier", "/infrastructure", "/faq", "/contact",
    ...getProductSlugs().map(slug => "/products/" + slug),
    ...getSupplierSlugs().map(slug => "/supplier/" + slug),
  ].map(path => ({ url: SITE.url + path }));
}
