import Link from "next/link";
import { membershipContributions } from "@/data/consortium-content";

export default function ConsortiumOverview() {
  return (
    <section id="societa-consortile" className="scroll-mt-8 border-b border-[#c8a45d]/25 bg-[#14110c]">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#c8a45d]">
          Atto Costitutivo, Statuto e Informativa
        </p>
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.35fr] lg:gap-20">
          <h2 className="font-serif text-4xl font-medium leading-tight text-white md:text-5xl lg:text-6xl">
            La Consortile e la partecipazione dei proprietari
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-[#d8d2c4] md:text-lg">
            <p>
              Il percorso del Polo della Qualità ha una struttura societaria già costituita.
              L&apos;Atto del 26 marzo 2026 e la Lettera Informativa precisano ruoli,
              regole di partecipazione e servizi previsti per il rilancio del complesso.
            </p>
            <p>
              Queste informazioni integrano il Documento Fondativo Ufficiale, versione 1.0,
              riportato integralmente più avanti. I suoi riferimenti alla futura costituzione
              della Consortile e alla ricerca del Direttore Generale descrivono la fase
              iniziale: la Consortile è stata costituita e l&apos;informativa comunica che
              il Direttore Generale è stato individuato dalla proprietà.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <article className="rounded-md border border-[#c8a45d]/25 bg-white/[0.035] p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c8a45d]">La proprietà</p>
            <h3 className="mt-4 font-serif text-3xl text-white">Il Polo S.r.l.</h3>
            <p className="mt-5 text-sm leading-relaxed text-[#d8d2c4] md:text-base">
              Partecipata al 50% ciascuno da Nicola Piccirillo e Felice Farina, detiene,
              secondo l&apos;informativa, circa il 75% degli immobili ad uso esclusivo e
              la piena proprietà dei beni destinati all&apos;uso comune individuati
              dall&apos;articolo 2 del Disciplinare d&apos;Uso.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#d8d2c4] md:text-base">
              La proprietà sostiene il rilancio e ha individuato il Direttore Generale,
              incaricato di coordinare la pianificazione e remunerato dalla proprietà stessa.
            </p>
          </article>
          <article className="rounded-md border border-[#c8a45d]/25 bg-white/[0.035] p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c8a45d]">La gestione comune</p>
            <h3 className="mt-4 font-serif text-3xl text-white">Polo della Qualità S.C.A.R.L.</h3>
            <p className="mt-5 text-sm leading-relaxed text-[#d8d2c4] md:text-base">
              Costituita il 26 marzo 2026 a Marcianise, è una Società Consortile a
              Responsabilità Limitata senza fini di lucro. Opera in nome proprio,
              per conto e nell&apos;interesse dei soci, per la gestione e il rilancio
              dei beni e dei servizi comuni.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#d8d2c4] md:text-base">
              Lo Statuto comprende amministrazione, manutenzione, sicurezza, vigilanza,
              pulizia, verde e impianti. Non è prevista la distribuzione di utili o
              avanzi di esercizio ai soci.
            </p>
          </article>
          <article className="rounded-md border border-[#c8a45d]/25 bg-white/[0.035] p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c8a45d]">La governance</p>
            <h3 className="mt-4 font-serif text-3xl text-white">Ruoli e responsabilità</h3>
            <p className="mt-5 text-sm leading-relaxed text-[#d8d2c4] md:text-base">
              L&apos;Atto Costitutivo nomina Enzo Russo e Stefano Cecere amministratori
              con poteri di firma congiunti. Il capitale iniziale è di € 54.959,40,
              interamente versato; la durata statutaria arriva al 31 dicembre 2100.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#d8d2c4] md:text-base">
              Le assemblee, i bilanci e le decisioni sono regolati dallo Statuto.
              La partecipazione e il voto dei soci seguono le quote e le condizioni
              statutarie.
            </p>
          </article>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:gap-20">
          <div className="space-y-5 text-base leading-relaxed text-[#d8d2c4]">
            <h3 className="font-serif text-3xl text-white">Adesione, quote e recesso</h3>
            <p>
              L&apos;adesione è facoltativa. I requisiti per diventare soci e gli obblighi
              di partecipazione sono definiti dallo Statuto, insieme al rispetto del
              Disciplinare d&apos;Uso e delle regole di gestione comune.
            </p>
            <p>La quota di capitale viene calcolata in base alle superfici:</p>
            <dl className="divide-y divide-white/10 rounded-md border border-white/15 px-5">
              {membershipContributions.map(({ surface, amount }) => (
                <div key={surface} className="flex flex-wrap justify-between gap-3 py-4">
                  <dt>{surface}</dt>
                  <dd className="font-semibold text-white">{amount}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm">
              Per i posti auto lo Statuto indica una superficie convenzionale di 25 m².
              La quota di capitale è distinta dai costi di gestione e dai servizi comuni.
            </p>
            <p>
              L&apos;articolo 9 consente il recesso in qualsiasi momento tramite PEC,
              con effetto dalla ricezione. La liquidazione della quota segue i criteri
              statutari, entro un massimo di 180 giorni. Restano gli obblighi economici
              previsti per i costi maturati e per l&apos;uso dei beni e servizi comuni.
            </p>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-[#d8d2c4]">
            <h3 className="font-serif text-3xl text-white">Servizi e trasparenza</h3>
            <p>
              L&apos;informativa prevede un CRM centralizzato per soci e proprietari:
              accesso completo per i soci, con proposte e segnalazioni, e consultazione
              in sola lettura per i non soci, con visibilità su costi e attività.
            </p>
            <p>
              Il progetto comprende marketing condiviso, eventi, logistica a regime o
              tramite partner, il collegamento previsto con Interporto Sud Europa,
              formazione e Comunità Energetiche Rinnovabili. Sono inoltre previste
              autorizzazioni centralizzate per commercio, antincendio e rapporti con ASI.
            </p>
            <p>
              La proprietà comunica di assumere i costi di manutenzione straordinaria
              dei beni di sua esclusiva proprietà. Gestione, servizi comuni e manutenzione
              ordinaria sono ripartiti secondo i criteri e le tabelle previsti, anche
              per chi non aderisce. Statuto e accordi regolano i singoli rapporti.
            </p>
            <p>
              Nell&apos;area riservata sono previsti spese, documenti, canoni di locazione
              e avanzamento del progetto. L&apos;informativa ne annuncia l&apos;attivazione
              senza indicare una data precisa.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#c8a45d]/25 pt-8 md:flex-row md:items-center">
          <p className="max-w-2xl text-sm leading-relaxed text-[#d8d2c4]">
            Sintesi dell&apos;Atto Costitutivo, dello Statuto e della Lettera Informativa.
            Le FAQ approfondiscono adesione, obblighi, costi, servizi e rapporti con i non soci,
            con i riferimenti ai documenti.
          </p>
          <Link href="/faq" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md border border-[#c8a45d] bg-[#c8a45d] px-5 py-3 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:border-white hover:bg-white">
            Leggi le 14 FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
