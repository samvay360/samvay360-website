import Image from "next/image";
import { getClients } from "@/lib/content";

/** Headline beside an open grid of client logos. A client without a logo file shows its name. */
export async function TrustedBy() {
  const clients = await getClients();
  return (
    <section aria-labelledby="trusted-by" className="border-b border-ink/10 bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-copper">Trusted by</p>
          <h2 id="trusted-by" className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink">
            From extrusion plants to a power utility.
          </h2>
          <p className="mt-4 text-ink/70">Businesses we have built software and websites for.</p>
        </div>
        {/* Flex rather than grid so a short last row stays centred. */}
        <ul className="flex flex-wrap items-center justify-center gap-y-8">
          {clients.map((c) => (
            <li key={c.name} className="flex h-20 w-1/3 items-center justify-center px-3 text-center sm:w-1/4">
              {c.logo ? (
                <Image
                  src={c.logo}
                  alt={c.name}
                  title={c.name}
                  width={160}
                  height={64}
                  className="h-auto max-h-16 w-auto max-w-full object-contain"
                />
              ) : (
                <span className="font-display text-base font-bold tracking-tight text-ink/70">{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
