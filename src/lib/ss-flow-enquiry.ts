/** Maps marketing-site form fields to SS-Flow public enquiry API. */

export type SiteEnquiryInput = {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  product_interest?: string;
  message?: string;
  website?: string;
  address?: string;
  requiredDeliveryDate?: string;
  commercialRemarks?: string;
  items?: Array<{
    productId?: string;
    productVariantId?: string;
    quantity: string;
    uom?: string;
    itemDescription?: string;
    specifications?: Record<string, string>;
    notes?: string;
  }>;
};

export function toSsFlowEnquiryBody(input: SiteEnquiryInput) {
  const customerName = String(input.name ?? "").trim();
  const phone = String(input.phone ?? "").trim();
  const product = String(input.product_interest ?? "").trim();
  const message = String(input.message ?? "").trim();
  const parts = [product, message].filter(Boolean);
  const itemDescription = parts.join("\n\n").slice(0, 500) || undefined;

  return {
    customerName,
    phone,
    email: String(input.email ?? "").trim() || undefined,
    companyName: String(input.company ?? "").trim() || undefined,
    address: String(input.address ?? "").trim() || undefined,
    requiredDeliveryDate: input.requiredDeliveryDate || undefined,
    commercialRemarks: String(input.commercialRemarks ?? "").trim() || undefined,
    items: input.items,
    itemDescription,
    quantity: "1" as const,
    uom: "PCS" as const,
    website: String(input.website ?? "").trim() || undefined,
    plantCode: process.env.PUBLIC_LEAD_PLANT_CODE?.trim() || undefined,
  };
}

export function isProductionDeployment() {
  return process.env.VERCEL === "1" || process.env.NODE_ENV === "production";
}

/**
 * SS-Flow origin for server-side proxy (/api/enquiries → SS-Flow).
 * Local dev defaults to port 3000; on Vercel/production SS_FLOW_API_URL is required.
 */
export function ssFlowApiBase(request: Request): string {
  const base = configuredBase();
  const host = (url: URL) => {
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    return local ? "localhost:" + url.port : url.host;
  };
  if (host(new URL(base)) === host(new URL(request.url))) {
    throw new Error("SS_FLOW_API_URL points to the marketing site.");
  }
  return base;
}

function configuredBase(): string {
  const fromEnv =
    process.env.SS_FLOW_API_URL?.trim() ||
    process.env.SS_FLOW_INTERNAL_URL?.trim() ||
    "";

  const normalized = fromEnv.replace(/\/$/, "");
  if (normalized) return normalized;

  if (isProductionDeployment()) {
    throw new Error(
      "SS_FLOW_API_URL is not set on this deployment. Add it to the SS-Metals website project on Vercel (e.g. https://ss-flow-opal.vercel.app), enable Production, then redeploy.",
    );
  }

  return "http://127.0.0.1:3000";
}

/** Browser → local /api/enquiries → SS-Flow. */
export async function submitSiteEnquiry(input: SiteEnquiryInput) {
  const res = await fetch("/api/enquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify(input),
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) {
    throw new Error(
      typeof json.error === "string" ? json.error : "Something went wrong. Please try again.",
    );
  }
  return json as { ok: true; reference?: string };
}
