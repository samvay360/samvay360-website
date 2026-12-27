import Image from "next/image";
import { getClients } from "@/lib/content";

/** Client logos. A client without a logo file shows its name as a wordmark until one is added. */
export async function TrustedBy() {
  const clients = await getClients();
  return (
    <section aria-labelledby="trusted-by" className="border-b border-ink/10 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 id="trusted-by" className="text-center font-mono text-xs uppercase tracking-widest text-copper">
          Trusted by
        </h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {clients.map((c) => (
            <li
              key={c.name}
              className={`flex h-20 w-[calc(50%-0.375rem)] items-center justify-center rounded-xl border border-ink/10 px-4 sm:w-44 ${c.logo && c.onDark ? "bg-ink" : "bg-background"}`}
            >
              {c.logo ? (
                <Image src={c.logo} alt={c.name} width={144} height={56} className="max-h-14 w-auto object-contain" />
              ) : (
                <span className="text-center font-display text-base font-bold leading-tight tracking-tight text-ink/70">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
