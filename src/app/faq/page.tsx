import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { consortiumFaqs, type FaqBlock } from "@/data/consortium-content";

export const metadata: Metadata = {
  title: "Informativa e FAQ | Polo della Qualità",
  description:
    "Le 14 risposte per i proprietari del Polo della Qualità: proprietà, Società Consortile, adesione, quote, recesso, servizi, costi comuni e sviluppo del progetto.",
};

function AnswerBlock({ block }: { block: FaqBlock }) {
  if (block.type === "list") {
    return (
      <ul className="list-disc space-y-3 pl-5 marker:text-[#c8a45d]">
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }

  return <p>{block.text}</p>;
}

export default function FaqPage() {
  return (
    <main className="relative min-h-screen bg-[#0b0b0b] text-white">
      <Header />
      <section className="relative overflow-hidden border-b border-[#c8a45d]/25 px-6 pb-16 pt-36 md:px-12 md:pb-24 md:pt-44">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(200,164,93,0.18),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/#societa-consortile" className="text-xs uppercase tracking-[0.14em] text-[#c8a45d] underline-offset-4 hover:underline">
            Il progetto e la Consortile
          </Link>
          <p className="mb-5 mt-10 text-xs font-bold uppercase tracking-[0.18em] text-[#c8a45d]">
            Informativa per i proprietari
          </p>
          <h1 className="max-w-4xl font-serif text-5xl font-medium leading-tight md:text-7xl">
            Domande frequenti
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#d8d2c4] md:text-xl">
            Proprietà, partecipazione e gestione del Polo della Qualità. Le 14 domande
            della Lettera Informativa, approfondite con i riferimenti all&apos;Atto
            Costitutivo e allo Statuto della Società Consortile.
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#d8d2c4]">
            I servizi e l&apos;area riservata annunciati nell&apos;informativa sono descritti
            secondo lo stato indicato nel documento. Per quote, obblighi e rapporti con
            la Consortile si fa riferimento ai testi societari e agli accordi applicabili.
          </p>
        </div>
      </section>

      <section aria-label="Le 14 domande e risposte" className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="Indice delle domande" className="lg:sticky lg:top-8">
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[#c8a45d]">Trova una risposta</h2>
            <ol className="space-y-1">
              {consortiumFaqs.map((faq) => (
                <li key={faq.number}>
                  <a href={`#domanda-${faq.number}`} className="grid min-h-11 grid-cols-[1.5rem_1fr] gap-3 py-2 text-sm leading-relaxed text-[#d8d2c4] transition-colors hover:text-white">
                    <span className="text-[#c8a45d]">{faq.number}</span>
                    <span>{faq.question}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0">
          {consortiumFaqs.map((faq) => (
            <details key={faq.number} id={`domanda-${faq.number}`} className="group scroll-mt-8 border-b border-[#c8a45d]/25 py-6 first:border-t open:pb-8">
              <summary className="flex cursor-pointer list-none items-start gap-4 rounded-sm py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a45d] [&::-webkit-details-marker]:hidden">
                <span className="mt-1 shrink-0 text-xs font-bold tracking-[0.14em] text-[#c8a45d]">{faq.number}</span>
                <h2 className="flex-1 font-serif text-2xl font-medium leading-snug md:text-3xl">{faq.question}</h2>
                <span aria-hidden="true" className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center text-2xl leading-none text-[#c8a45d] group-open:hidden">+</span>
                <span aria-hidden="true" className="mt-1 hidden h-6 w-6 shrink-0 items-center justify-center text-2xl leading-none text-[#c8a45d] group-open:flex">−</span>
              </summary>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#d8d2c4] md:pl-9 md:text-lg">
                {faq.blocks.map((block, index) => <AnswerBlock key={index} block={block} />)}
                <p className="border-t border-white/10 pt-4 text-xs leading-relaxed text-[#b9ad96]">Riferimenti: {faq.source}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-[#c8a45d]/25 px-6 py-16 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl">Conosci il progetto completo</h2>
            <p className="mt-4 leading-relaxed text-[#d8d2c4]">Leggi il Documento Fondativo e l&apos;approfondimento sulla Società Consortile, oppure presenta il tuo interesse a partecipare al Polo.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/#inizio" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/35 px-5 py-3 text-center text-[11px] font-bold uppercase tracking-[0.14em] transition-colors hover:border-[#c8a45d] hover:text-[#c8a45d]">Documento Fondativo</Link>
            <Link href="/entra-nel-polo" className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#c8a45d] bg-[#c8a45d] px-5 py-3 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:border-white hover:bg-white">Partecipa al progetto</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
