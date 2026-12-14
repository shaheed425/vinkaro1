import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="py-28 px-4 text-center bg-white">
      <div className="mx-auto max-w-lg">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C58A25]">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold text-[#123B5D]">
          Page Unavailable
        </h1>
        <p className="mt-4 text-base text-[#263746]/85">
          The page you are looking for could not be found. Return to the VINKARO homepage to explore our modular and infrastructure solutions.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#65BDF0] px-6 py-3 text-sm font-bold text-[#123B5D] hover:bg-[#4FAEE6] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
