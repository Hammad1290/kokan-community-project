import TopBar from "@/components/website/layout/TopBar";
import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";
import Reveal from "@/components/website/Reveal";

export const metadata = {
  title: "Our History | Kokan Community Pakistan",
  description:
    "Kokan Community Pakistan — united for welfare, education, healthcare and heritage.",
};

const CARDS = [
  {
    num: "01",
    title: "The Konkan coast and maritime exchange",
    body: "The Konkan coast formed part of western India’s wider maritime world. Ports and coastal settlements connected local communities with merchants and travellers moving across the Arabian Sea.",
  },
  {
    num: "02",
    title: "Muslim communities along the western coast",
    body: "Historical scholarship describes Muslim trading communities settling along the western coast, including the Konkan, Gujarat and Malabar. These histories developed through trade, migration, local relationships and religious life.",
  },
  {
    num: "03",
    title: "Community memory and family histories",
    body: "Family names, migration stories, places of origin, language, customs and oral accounts are important parts of Kokani identity. These memories should be recorded alongside documentary evidence, while recognising that individual family histories can differ.",
  },
  {
    num: "04",
    title: "Preserving heritage for future generations",
    body: "Kokan Community Pakistan can help preserve oral histories, photographs, family records, language, traditions and community contributions through a shared archive and intergenerational programmes.",
  },
];

export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="relative bg-brand-navy text-white py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80"
              alt="Konkan coast"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4">
            <p className="text-blue-200 uppercase tracking-widest text-sm font-bold">
              Our roots &amp; heritage
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
              The History of Kokani Muslims
            </h1>
            <p className="max-w-3xl text-blue-100 mt-5 leading-8">
              A growing record of the people, journeys and traditions that
              shaped Muslim communities of the Konkan and their descendants.
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-brand-dark">
              A coastal history shaped by exchange
            </h2>
            <p className="text-slate-600 leading-8 mt-4">
              The history of Kokani Muslims is connected to the wider history of
              the Konkan coast. It is not one single story of origin: different
              families and local communities may preserve different accounts of
              ancestry, migration and settlement.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {CARDS.map((card) => (
              <Reveal
                key={card.num}
                as="article"
                className="rounded-2xl border border-slate-200 p-7 shadow-card hover:shadow-card-hover transition"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue grid place-items-center font-bold">
                  {card.num}
                </div>
                <h3 className="text-xl font-bold text-brand-dark mt-5">
                  {card.title}
                </h3>
                <p className="text-slate-600 leading-7 mt-3">{card.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 bg-blue-50 rounded-2xl p-7">
            <h3 className="text-xl font-bold text-brand-navy">Research note</h3>
            <p className="text-sm text-slate-700 leading-7 mt-2">
              The regional context below is supported by published scholarship
              on Muslim trading communities and maritime exchange along India’s
              western coast. It should not be read as proof of a single origin
              story for every Kokani family. A fuller community history should
              incorporate verified local records and oral histories.
            </p>
            <ul className="list-disc pl-5 text-sm text-brand-blue mt-4 space-y-2">
              <li>
                Encyclopaedia Iranica, “Bombay: Persian Muslim Communities”.
              </li>
              <li>
                Cambridge, <em>The New Cambridge History of Islam</em>,
                discussion of Muslim trading communities on the western coast.
              </li>
              <li>
                “Trade and Geography in the Spread of Islam”, available through
                PubMed Central.
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
