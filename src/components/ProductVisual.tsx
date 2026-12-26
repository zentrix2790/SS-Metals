import type { Product } from "@/lib/types";
import SmartImage from "./SmartImage";

// Schematic silhouettes for catalogue items awaiting photography.
const outlines: Record<string, string> = {
  TAPERS: "M22 26L32 84Q50 92 68 84L78 26 M22 26a28 7 0 1 0 56 0a28 7 0 1 0-56 0",
  "Straight Mug": "M21 27V78Q45 88 69 78V27 M21 27a24 7 0 1 0 48 0a24 7 0 1 0-48 0 M69 36C95 29 95 69 69 68",
  "Jug with Lid": "M17 27L26 38L22 77Q44 90 67 77L62 35L68 27Z M22 27Q42 9 63 27 M39 17V13H46V17 M64 35C93 24 95 67 66 66",
  "Kalvat Pot Large": "M20 33Q25 39 19 45Q6 62 23 78Q50 90 77 78Q94 62 81 45Q75 39 80 33 M18 30a32 7 0 1 0 64 0a32 7 0 1 0-64 0",
  "Cutlery Holder Round": "M26 28V78Q50 91 74 78V28 M26 28a24 7 0 1 0 48 0a24 7 0 1 0-48 0 M38 46v2m12 0v2m12-4v2 M38 59v2m12 0v2m12-4v2",
  "Ice Bucket Double Wall": "M18 30L23 76Q50 90 77 76L82 30 M18 30a32 8 0 1 0 64 0a32 8 0 1 0-64 0 M26 30a24 4 0 1 0 48 0a24 4 0 1 0-48 0 M19 39C4 40 5 58 20 58 M81 39C96 40 95 58 80 58",
  "Bar Tumbler": "M29 20L35 82Q50 89 65 82L71 20 M29 20a21 6 0 1 0 42 0a21 6 0 1 0-42 0 M35 76Q50 82 65 76",
  "Cocktail Shaker Body": "M24 18L35 86Q50 91 65 86L76 18 M24 18a26 6 0 1 0 52 0a26 6 0 1 0-52 0 M33 32L40 75",
  "Bath Bucket": "M16 35L26 81Q50 92 74 81L84 35 M16 35a34 8 0 1 0 68 0a34 8 0 1 0-68 0 M19 42C21 1 79 1 81 42",
};

export default function ProductVisual({ product, className, sizes }: { product: Product; className: string; sizes?: string }) {
  if (product.image_url || !outlines[product.name]) {
    return <SmartImage src={product.image_url} alt={product.name} sizes={sizes} className={className} />;
  }
  return (
    <div className={`flex flex-col items-center justify-center bg-steel-50 text-brand ${className}`}>
      <svg viewBox="0 0 100 100" role="img" aria-label={product.name + " illustration"}
        className="h-3/4 w-3/4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d={outlines[product.name]} />
      </svg>
      <span className="text-[10px] font-semibold tracking-widest uppercase">Illustration</span>
    </div>
  );
}
