import Image from "next/image";
import { getClients, type Client } from "@/lib/content";

/** Client logos in one gliding row. A client without a logo file shows its name until one is added. */
export async function TrustedBy() {
  const clients = await getClients();
  return (
    <section aria-labelledby="trusted-by" className="border-b border-ink/10 bg-white py-14">
      <h2 id="trusted-by" className="text-center font-mono text-xs uppercase tracking-widest text-copper">
        Trusted by
      </h2>
      <div className="logo-strip mt-9 overflow-hidden">
        <div className="logo-track flex w-max">
          <LogoList clients={clients} />
          {/* Second copy makes the loop seamless; hidden from screen readers. */}
          <LogoList clients={clients} copy />
        </div>
      </div>
    </section>
  );
}

function LogoList({ clients, copy = false }: { clients: Client[]; copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={`flex items-center ${copy ? "logo-copy" : ""}`}>
      {clients.map((c) => (
        <li key={c.name} className="flex h-20 flex-none items-center px-8 sm:px-10">
          {c.logo ? (
            <Image
              src={c.logo}
              alt={c.name}
              title={c.name}
              width={176}
              height={64}
              loading="eager"
              className="h-16 w-auto max-w-[11rem] object-contain"
            />
          ) : (
            <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight text-ink/70">
              {c.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
