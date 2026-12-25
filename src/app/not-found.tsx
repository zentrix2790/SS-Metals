import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <p className="font-semibold text-brass-dark">SS Metals / 404</p>
      <h1 className="h-page mt-3">Page not found</h1>
      <p className="mt-4 text-steel-700">Explore our product range or contact our team for help.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/products" className="btn btn-primary">Browse products</Link>
        <Link href="/contact" className="btn btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
