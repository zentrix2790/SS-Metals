"use client";

import { CATALOGUE_PRODUCTS } from "@/lib/catalogue-data";
import { supplierNavItems } from "@/lib/supplier-pages";
import { waLink, SITE } from "@/lib/site";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers, Plus, Trash2, Truck, UserRound } from "lucide-react";
import { submitSiteEnquiry } from "@/lib/ss-flow-enquiry";

type ProductSpec = { key: string; label: string; unit?: string; required: boolean; value: string; type?: "select" | "number" | "text"; options?: string[] };
type Product = {
  id: string;
  name: string;
  code: string;
  category: { id: string; name: string };
  productVariantId: string | null;
  displayName?: string | null;
  uom: { id: string | null; code: string; name: string };
  uomOptions?: { id: string | null; code: string; name: string; isDefault?: boolean }[];
  specifications: ProductSpec[];
};
type Line = {
  key: string;
  categoryId: string;
  parentProductId: string;
  productId: string;
  productVariantId: string;
  selectedProduct?: Product;
  quantity: string;
  uom: string;
  description: string;
  specifications: Record<string, string>;
  notes: string;
};

function newLine(description = "", key = "initial-item"): Line {
  return { key, categoryId: "", parentProductId: "", productId: "", productVariantId: "", quantity: "1", uom: "", description, specifications: {}, notes: "" };
}

async function readResponse<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => ({})) as { data?: T; error?: { message?: string } | string };
  if (!response.ok) {
    const message = typeof body.error === "string" ? body.error : body.error?.message;
    throw new Error(message || "Could not load product options. Please retry.");
  }
  return body.data as T;
}

function productLabel(product: Product) {
  return product.name;
}

function specificationValue(product: Product, key: string) {
  return product.specifications.find((spec) => spec.key === key)?.value ?? "";
}

export default function ContactForm({ defaultProduct = "", urgent = false }: { defaultProduct?: string; urgent?: boolean }) {
  const [state, setState] = useState<"loading" | "ready" | "error" | "sending" | "done">("loading");
  const [error, setError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [lines, setLines] = useState<Line[]>([newLine(defaultProduct)]);
  const [highlightedKey, setHighlightedKey] = useState<string | null>(null);

  function handleAddItem() {
    if (lines.length >= 10) return;
    const newKey = crypto.randomUUID();
    setLines((current) => [...current, newLine("", newKey)]);
    setHighlightedKey(newKey);
    setTimeout(() => {
      const el = document.getElementById(`item-card-${newKey}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        const select = document.getElementById(`category-${newKey}`) as HTMLElement | null;
        if (select) {
          select.focus({ preventScroll: true });
        }
      }
    }, 100);
    setTimeout(() => {
      setHighlightedKey((curr) => (curr === newKey ? null : curr));
    }, 2000);
  }

  const [interest, setInterest] = useState(defaultProduct);
  const [requirements, setRequirements] = useState("");
  const [reference, setReference] = useState("");
  const [retry, setRetry] = useState(0);
  const loadProducts = useCallback(async (signal: AbortSignal) => {
    try {
      const loaded: Product[] = [];
      let page = 1;
      for (;;) {
        const response = await fetch(`/api/catalog/products?page=${page}`, { signal, cache: "no-store" });
        const result = await readResponse<{ products: Product[]; hasMore?: boolean }>(response);
        loaded.push(...(result.products ?? []));
        if (!result.hasMore) break;
        page += 1;
        if (page > 1000) throw new Error("The product catalog returned too many pages.");
      }
      if (signal.aborted) return;
      setProducts(loaded);
      if (defaultProduct) {
        const needle = defaultProduct.trim().toLowerCase();
        const matched = loaded.find(p => [p.id, p.code, p.name].some(value => value?.trim().toLowerCase() === needle));
        if (matched) {
          const variants = loaded.filter(p => p.id === matched.id && p.productVariantId);
          const variant = variants.length === 1 ? variants[0] : undefined;
          setLines(current => current.map((line, i) => i === 0 && !line.productId ? {
            ...line,
            categoryId: matched.category.id,
            parentProductId: matched.id,
            productId: matched.id,
            productVariantId: variant?.productVariantId ?? "",
            selectedProduct: variant,
            uom: variant?.uom.code ?? "",
            specifications: Object.fromEntries((variant?.specifications ?? []).filter(s => s.value).map(s => [s.key, s.value])),
          } : line));
        }
      }
      setState("ready");
    } catch {
      if (signal.aborted) return;
      setError("Product options are temporarily unavailable.");
      setState("error");
    }
  }, [defaultProduct]);

  useEffect(() => {
    const controller = new AbortController();
    void loadProducts(controller.signal);
    return () => controller.abort();
  }, [loadProducts, retry]);

  function updateLine(key: string, update: Partial<Line>) {
    setLines((current) => current.map((line) => line.key === key ? { ...line, ...update } : line));
  }

  function chooseProduct(line: Line, value: string) {
    const parent = products.find((option) => option.id === value);
    if (!parent) {
      updateLine(line.key, { parentProductId: "", productId: "", productVariantId: "", selectedProduct: undefined, uom: "", specifications: {} });
      return;
    }
    const variants = products.filter((option) => option.id === parent.id && option.productVariantId);
    const product = variants.length === 1 ? variants[0] : undefined;
    updateLine(line.key, {
      categoryId: parent.category.id,
      parentProductId: parent.id,
      productId: parent.id,
      productVariantId: product?.productVariantId ?? "",
      selectedProduct: product,
      uom: product?.uom.code ?? "",
      specifications: Object.fromEntries((product?.specifications ?? []).filter((spec) => spec.value).map((spec) => [spec.key, spec.value])),
    });
  }

  function chooseCategory(line: Line, categoryId: string) {
    updateLine(line.key, { categoryId, parentProductId: "", productId: "", productVariantId: "", selectedProduct: undefined, uom: "", specifications: {} });
  }

  function chooseSpecification(line: Line, variants: Product[], keys: string[], key: string, value: string) {
    const next = { ...line.specifications };
    const index = keys.indexOf(key);
    for (const later of keys.slice(index + 1)) delete next[later];
    if (value) next[key] = value;
    else delete next[key];
    const matches = variants.filter((product) => keys.every((specKey) => specificationValue(product, specKey) === (next[specKey] ?? "")));
    const exact = matches.length === 1 ? matches[0] : undefined;
    updateLine(line.key, {
      specifications: next,
      selectedProduct: exact,
      productId: line.parentProductId,
      productVariantId: exact?.productVariantId ?? "",
      uom: exact?.uom.code ?? "",
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    for (const [index, line] of lines.entries()) {
      if (!line.categoryId) {
        setError(`Please select what type of product you are looking for in item ${index + 1}.`);
        setState("error");
        return;
      }
      if (!line.parentProductId || !line.productVariantId || !line.selectedProduct) {
        setError(`Choose a saved, complete product specification for item ${index + 1}.`);
        setState("error");
        return;
      }
      const missing = line.selectedProduct?.specifications.find((spec) => spec.required && !line.specifications[spec.key]?.trim());
      if (missing) {
        setError(`Enter ${missing.label.toLowerCase()} for item ${index + 1}.`);
        setState("error");
        return;
      }
      if (!Number.isFinite(Number(line.quantity)) || Number(line.quantity) <= 0) {
        setError(`Enter a quantity greater than zero for item ${index + 1}.`);
        setState("error");
        return;
      }
    }
    setState("sending");
    const form = new FormData(event.currentTarget);
    try {
      const result = await submitSiteEnquiry({
        name: String(form.get("name") ?? ""),
        company: String(form.get("company") ?? ""),
        phone: String(form.get("phone") ?? ""),
        email: String(form.get("email") ?? ""),
        address: String(form.get("address") ?? ""),
        requiredDeliveryDate: String(form.get("deliveryDate") ?? ""),
        commercialRemarks: [urgent && "Urgent requirement", form.get("remarks")].filter(Boolean).join("\n"),
        website: String(form.get("website") ?? ""),
        items: lines.map((line) => ({
          categoryId: line.categoryId,
          productId: line.productId,
          parentProductId: line.parentProductId,
          productVariantId: line.productVariantId || undefined,
          quantity: line.quantity,
          uom: line.uom,
          itemDescription: line.description.trim() || undefined,
          specifications: Object.fromEntries(Object.entries(line.specifications).filter(([, value]) => value.trim())),
          notes: line.notes.trim() || undefined,
        })),
      });
      if (result.reference && result.reference !== "received") setReference(result.reference);
      setState("done");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border-t-4 border-brass bg-ink p-8 text-white shadow-lg" role="status">
        <CheckCircle2 aria-hidden="true" className="mb-4 size-9 text-brass" />
        <h2 className="font-display text-3xl font-semibold">Enquiry received</h2>
        {reference && <p className="mt-3">Reference {reference}</p>}
        <p className="mt-2 text-steel-200">Thank you. Our team will contact you shortly.</p>
        <p className="mt-4 text-sm">For urgent requests, call <a href="tel:+919410480440" className="text-brass underline">+91 9410480440</a>.</p>
      </div>
    );
  }

  const heading = urgent ? "Urgent requirement" : "Request a quote";
  const enquiry = [
    `Hello SS Metals, I need ${urgent ? "an urgent quote" : "a quote"}${interest.trim() ? " for " + interest.trim() : ""}.`,
    requirements.trim(),
  ].filter(Boolean).join("\n");
  if (!products.length) {
    return (
      <section className="rounded-2xl border border-steel-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-3xl font-semibold">{heading}</h2>
        {defaultProduct && state === "loading" && <p className="mt-2 font-semibold wrap-anywhere text-brand">{defaultProduct}</p>}
        {state === "loading" ? (
          <div role="status" className="mt-5 space-y-3">
            <p>Loading product options...</p>
            <div className="h-11 animate-pulse rounded-lg bg-steel-100" />
            <div className="h-11 animate-pulse rounded-lg bg-steel-100" />
          </div>
        ) : (
          <div className="mt-4 text-steel-700">
            <p role="alert">Online product selection is unavailable. Share the product, quantity and delivery location with our team directly.</p>
            <label htmlFor="interest" className="label mt-5">Product or material</label>
            <input className="field" id="interest" list="direct-products" placeholder="Type or choose a product" maxLength={120} value={interest} onChange={event => setInterest(event.target.value)} />
            <datalist id="direct-products">
              {CATALOGUE_PRODUCTS.map(p => <option key={p.id} value={p.name} />)}
              {supplierNavItems.map(p => <option key={p.slug} value={p.label} />)}
            </datalist>
            <label htmlFor="requirements" className="label mt-4">Quantity, specifications and delivery location</label>
            <textarea id="requirements" rows={3} className="field" maxLength={500} value={requirements} onChange={event => setRequirements(event.target.value)} />
            <p className="mt-2 text-sm">Review and send your draft in WhatsApp or your email app.</p>
            <button type="button" className="mt-3 font-semibold text-brand underline" onClick={() => { setState("loading"); setError(""); setRetry(n => n + 1); }}>Retry product selection</button>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" target="_blank" rel="noopener noreferrer" href={waLink(enquiry)}>WhatsApp enquiry</a>
          <a className="btn btn-outline" href={`tel:+${SITE.whatsapp}`}>Call sales</a>
          <a className="btn btn-outline" href={`mailto:${SITE.email}?subject=${encodeURIComponent(heading)}&body=${encodeURIComponent(enquiry)}`}>Email sales</a>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={onSubmit} className="enquiry-form overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-lg shadow-ink/5">
      <header className="border-b-4 border-brass bg-ink px-5 py-6 text-white sm:px-8">
        <h2 className="font-display text-3xl font-semibold">{heading}</h2>
        <p className="mt-1 text-sm text-steel-200">Fields marked * are required.</p>
      </header>
      <section className="space-y-4" aria-labelledby="customer-details-heading">
        <h3 id="customer-details-heading" className="enquiry-heading"><UserRound aria-hidden="true" />Your details</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="name">Contact person *</label><input id="name" name="name" required minLength={2} maxLength={120} className="field" autoComplete="name" /></div>
          <div><label className="label" htmlFor="company">Company / firm</label><input id="company" name="company" maxLength={120} className="field" autoComplete="organization" /></div>
          <div><label className="label" htmlFor="phone">Phone / WhatsApp *</label><input id="phone" name="phone" type="tel" required minLength={8} maxLength={20} className="field" autoComplete="tel" /></div>
          <div><label className="label" htmlFor="email">Email (optional)</label><input id="email" name="email" type="email" className="field" autoComplete="email" /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="address">Address (optional)</label><textarea id="address" name="address" rows={2} maxLength={500} className="field" autoComplete="street-address" /></div>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="items-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 id="items-heading" className="enquiry-heading"><Layers aria-hidden="true" />Materials required</h3>
            <p className="mt-1 text-sm text-steel-500">Select the products and quantities you need.</p>
          </div>
        </div>
        <div className="space-y-4">
          {lines.map((line, index) => {
            const chosen = line.selectedProduct;
            const categoryOptions = [...new Map(products.map(p => [p.category.id, p.category])).values()];
            const parentOptions = [...new Map(products
              .filter(p => p.category.id === line.categoryId)
              .map(p => [p.id, p])).values()];
            const variants = products.filter((product) => product.id === line.parentProductId && product.productVariantId);
            const standardSpecOrder = ["grade", "finish", "thickness", "width", "length", "diameter"];
            const specKeys = [...new Set(variants.flatMap((product) => product.specifications.filter((spec) => spec.value).map((spec) => spec.key)))].sort((a, b) => {
              const ai = standardSpecOrder.indexOf(a); const bi = standardSpecOrder.indexOf(b);
              if (ai >= 0 || bi >= 0) return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
              return a.localeCompare(b);
            });
            const specMeta = new Map(variants.flatMap((product) => product.specifications.map((spec) => [spec.key, spec] as const)));
            return (
              <div
                id={`item-card-${line.key}`}
                key={line.key}
                role="group"
                aria-label={`Item ${index + 1}`}
                className={`scroll-mt-36 space-y-4 rounded-xl border bg-steel-50 p-4 sm:p-5 transition-all duration-300 ${
                  highlightedKey === line.key
                    ? "border-brand ring-2 ring-brand/30 shadow-md"
                    : "border-steel-200"
                }`}
              >
                <div className="flex items-center justify-between border-b border-steel-100 pb-2.5">
                  <h3 className="font-semibold text-ink">Item {index + 1}</h3>
                  {lines.length > 1 && (
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 hover:text-red-700 hover:underline"
                      onClick={() => setLines((current) => current.filter((entry) => entry.key !== line.key))}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove item
                    </button>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor={`category-${line.key}`}>
                      What type of product are you looking for? *
                    </label>
                    <select
                      id={`category-${line.key}`}
                      className="field"
                      required
                      value={line.categoryId}
                      disabled={state === "sending" || !categoryOptions.length}
                      onChange={(event) => chooseCategory(line, event.target.value)}
                    >
                      <option value="">Select product type</option>
                      {categoryOptions.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor={`product-${line.key}`}>Product *</label>
                    <select
                      id={`product-${line.key}`}
                      required
                      className="field"
                      value={line.parentProductId}
                      disabled={state === "sending" || !line.categoryId}
                      onChange={(event) => chooseProduct(line, event.target.value)}
                    >
                      <option value="">Choose a product</option>
                      {parentOptions.map((product) => (
                        <option key={product.id} value={product.id}>{productLabel(product)}</option>
                      ))}
                    </select>
                  </div>
                  {line.parentProductId && !variants.length ? (
                    <p className="sm:col-span-2 text-sm text-amber-800">
                      No active specifications are available for this product. Please contact SS-Metals for assistance.
                    </p>
                  ) : null}
                  {specKeys.map((key) => {
                    const meta = specMeta.get(key)!;
                    const options = [...new Set(variants.filter((product) => specKeys.slice(0, specKeys.indexOf(key)).every((otherKey) => !line.specifications[otherKey] || specificationValue(product, otherKey) === line.specifications[otherKey])).map((product) => specificationValue(product, key)).filter(Boolean))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
                    return (
                      <div key={key}>
                        <label className="label" htmlFor={`${key}-${line.key}`}>
                          {meta.label}{meta.unit ? ` (${meta.unit})` : ""}{meta.required ? " *" : ""}
                        </label>
                        <select
                          id={`${key}-${line.key}`}
                          className="field"
                          value={line.specifications[key] ?? ""}
                          required={meta.required}
                          disabled={state === "sending" || !variants.length}
                          onChange={(event) => chooseSpecification(line, variants, specKeys, key, event.target.value)}
                        >
                          <option value="">Select {meta.label.toLowerCase()}</option>
                          {options.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                  {line.parentProductId && variants.length > 1 && !line.productVariantId ? (
                    <p className="sm:col-span-2 text-sm text-steel-500">Select a valid combination of the available specifications.</p>
                  ) : null}
                  {chosen?.displayName ? (
                    <p className="sm:col-span-2 text-sm font-medium text-ink">Selected specification: {chosen.displayName}</p>
                  ) : null}
                  <div>
                    <label className="label" htmlFor={`quantity-${line.key}`}>Quantity *</label>
                    <input
                      id={`quantity-${line.key}`}
                      className="field"
                      required
                      type="number"
                      min="0.001"
                      step="0.001"
                      value={line.quantity}
                      onChange={(event) => updateLine(line.key, { quantity: event.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor={`uom-${line.key}`}>Unit</label>
                    <input
                      id={`uom-${line.key}`}
                      className="field"
                      value={line.uom || "Select a complete specification"}
                      readOnly
                      aria-readonly="true"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor={`description-${line.key}`}>Additional requirements</label>
                    <textarea
                      id={`description-${line.key}`}
                      className="field"
                      rows={2}
                      maxLength={500}
                      value={line.description}
                      onChange={(event) => updateLine(line.key, { description: event.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor={`notes-${line.key}`}>Item notes (optional)</label>
                    <input
                      id={`notes-${line.key}`}
                      className="field"
                      maxLength={500}
                      value={line.notes}
                      onChange={(event) => updateLine(line.key, { notes: event.target.value })}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {lines.length < 10 && lines.length > 0 && (
          <div className="pt-1">
            <button
              type="button"
              className="btn w-full rounded-lg border border-dashed border-brand/50 text-brand hover:bg-brand-light"
              onClick={handleAddItem}
            >
              <Plus className="h-4 w-4" />
              Add another item
            </button>
          </div>
        )}
      </section>

      <section className="space-y-4" aria-labelledby="delivery-heading">
        <h3 id="delivery-heading" className="enquiry-heading"><Truck aria-hidden="true" />Delivery details</h3>
        <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="deliveryDate">Required delivery date (optional)</label><input id="deliveryDate" name="deliveryDate" type="date" className="field" /></div><div className="sm:col-span-2"><label className="label" htmlFor="remarks">Commercial remarks (optional)</label><textarea id="remarks" name="remarks" className="field" rows={3} maxLength={1000} /></div></div></section>
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="space-y-3 border-t border-steel-200 bg-steel-50 px-5 py-5 sm:px-8">
      <ul className="space-y-1 text-sm text-steel-700" aria-label="Enquiry summary">
        {lines.map(line => line.selectedProduct && (
          <li key={line.key}>{line.selectedProduct.displayName || line.selectedProduct.name} &times; {line.quantity} {line.uom}</li>
        ))}
      </ul>
      {state === "error" && products.length > 0 && Boolean(error) && <p className="text-sm font-medium text-red-700" role="alert">{error} <a className="underline" href={waLink(enquiry)} target="_blank" rel="noopener noreferrer">Contact sales on WhatsApp</a></p>}
      <button className="btn btn-primary w-full rounded-lg sm:w-auto" disabled={state === "sending" || state === "loading" || !products.length} type="submit">{state === "sending" ? "Sending…" : "Send enquiry"}<ArrowUpRight aria-hidden="true" className="size-4" /></button>
      </div>
    </form>
  );
}
