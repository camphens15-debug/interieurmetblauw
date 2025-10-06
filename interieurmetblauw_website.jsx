import React, { useState } from "react";

// Complete gebruiksklare React + Tailwind website voor interieurmetblauw.nl
// Inclusief Nederlandse webteksten, dummy affiliate shop, blogposts, digitale producten en contactformulier

export default function InterieurMetBlauwSite() {
  const [query, setQuery] = useState("");

  const products = [
    {
      id: 1,
      title: "Scandinavische Blauw Sofa",
      price: "€799",
      excerpt: "Comfortabele 3-zits sofa in zachte blauwe stof, perfect voor een rustige woonkamer.",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      affiliateUrl: "https://www.bol.com/nl/nl/p/scandinavische-sofa-dummy-link/"
    },
    {
      id: 2,
      title: "Minimalistische Hanglamp",
      price: "€129",
      excerpt: "Strakke lamp die zacht licht geeft in je woonkamer en een moderne uitstraling geeft.",
      image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=1200&q=80",
      affiliateUrl: "https://www.amazon.nl/dp/dummy-link"
    },
    {
      id: 3,
      title: "Kussenset - Blauwtinten",
      price: "€49",
      excerpt: "Mix van texturen en blauwtinten voor sfeer en comfort in je interieur.",
      image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200&q=80",
      affiliateUrl: "https://www.bol.com/nl/nl/p/kussenset-blauwtinten-dummy-link/"
    }
  ];

  const posts = [
    { id: 1, title: "Kleur combineren: Blauw met aarde", excerpt: "Hoe je blauw combineert met natuurlijke tinten voor een harmonieuze sfeer.", slug: "/blog/blauw-met-aarde" },
    { id: 2, title: "Verlichtingstips voor sfeer", excerpt: "3 tips om je woonkamer warmer en gezelliger te maken.", slug: "/blog/verlichting-tips" },
    { id: 3, title: "Blauwe accenten in elke kamer", excerpt: "Gebruik blauwe accessoires en meubels om je interieur een frisse uitstraling te geven.", slug: "/blog/blauwe-accenten" },
    { id: 4, title: "Textiel en kussens combineren", excerpt: "Creëer diepte en textuur met verschillende stoffen en blauwtinten.", slug: "/blog/textiel-kussens" },
    { id: 5, title: "Digitale moodboards voor inspiratie", excerpt: "Hoe digitale moodboards je helpen bij het plannen van je droominterieur.", slug: "/blog/digitale-moodboards" }
  ];

  const filtered = products.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <section aria-labelledby="inspiratie-heading">
              <h2 id="inspiratie-heading" className="text-2xl font-semibold">Inspiratie & Portfolio</h2>
              <p className="mt-2 text-sm text-slate-600">De mooiste kamers, styling-ideeën en projecten — allemaal met blauw als basis.</p>
              <Gallery />
              <div className="mt-6">
                <h3 className="text-lg font-medium">Instagram (live)</h3>
                <p className="text-sm text-slate-600">Je Instagram-feed wordt hier automatisch geladen. Vervang dit met je eigen Instagram-widget of API-integratie.</p>
                <InstagramFeed />
              </div>
            </section>
          </div>
          <aside className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold">Aanbevolen producten</h3>
            <p className="text-sm text-slate-600 mt-1">Affiliate favorieten — klik om naar de winkel te gaan.</p>
            <div className="mt-4 space-y-4">
              {products.slice(0,3).map(p => (
                <a key={p.id} href={p.affiliateUrl} target="_blank" rel="noreferrer" className="block">
                  <div className="flex gap-3 items-center">
                    <img src={p.image} alt={p.title} className="w-20 h-20 object-cover rounded-lg" />
                    <div>
                      <div className="font-medium">{p.title}</div>
                      <div className="text-sm text-slate-500">{p.price}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-6">
              <a href="/shop" className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg">Bekijk alle producten</a>
            </div>
          </aside>
        </section>
        <section id="shop" className="mt-12 bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-semibold">Shop / Favorieten (Affiliate)</h2>
          <p className="mt-2 text-sm text-slate-600">Producten geselecteerd door interieurmetblauw. Alle links zijn affiliate-links wanneer van toepassing.</p>
          <div className="mt-6">
            <div className="flex gap-3 mb-4">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Zoek producten..." className="flex-1 border rounded-lg px-3 py-2" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(p => (
                <article key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                  <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
                  <div className="p-4">
                    <h4 className="font-semibold">{p.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{p.excerpt}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-lg font-semibold">{p.price}</div>
                      <a href={p.affiliateUrl} target="_blank" rel="noreferrer" className="inline-block px-3 py-2 border rounded-lg">Koop</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-semibold">Blog & Tips</h2>
            <p className="mt-2 text-sm text-slate-600">Interieurtips, kleuradvies en stylingtrends — SEO-vriendelijke posts klaargemaakt.</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {posts.map(post => (
                <article key={post.id} className="p-4 border rounded-lg">
                  <h3 className="font-semibold">{post.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{post.excerpt}</p>
                  <a href={post.slug} className="mt-3 inline-block text-blue-600">Lees meer</a>
                </article>
              ))}
            </div>
          </div>
          <aside className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold">Digitale producten</h3>
            <p className="text-sm text-slate-600 mt-1">Binnenkort beschikbaar: e-books, kleuradvies en interieurplannen.</p>
            <div className="mt-4 space-y-3">
              <div className="text-sm">- E-book: "10x Blauw combineren" (voorbeeld)</div>
              <div className="text-sm">- Kleuradvies: 1-op-1 of template</div>
              <div className="text-sm">- Moodboards ready-to-use</div>
            </div>
            <div className="mt-6">
              <a href="/contact" className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg">Interesse tonen</a>
            </div>
          </aside>
        </section>
        <section id="contact" className="mt-12 bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-semibold">Contact & Samenwerken</h2>
          <p className="mt-2 text-sm text-slate-600">Voor samenwerkingen, pers en opdrachten kun je contact opnemen via het formulier of direct mailen.</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); alert('Bedankt! Je bericht is verzonden.')}}>
              <div>
                <label className="block text-sm font-medium">Naam</label>
                <input className="w-full border rounded-lg px-3 py-2 mt-1" placeholder="Jouw naam" required />
              </div>
              <div>
                <label className="block text-sm font-medium">E-mail</label>
                <input type="email" className="w-full border rounded-lg px-3 py-2 mt-1" placeholder="jouw@email.nl" required />
              </div>
              <div>
                <label className="block text-sm font-medium">Bericht</label>
                <textarea className="w-full border rounded-lg px-3 py-2 mt-1" rows={4} placeholder="Wat wil je bespreken?" required></textarea>
              </div>
              <div>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Verstuur</button>
              </div>
            </form>
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold">Direct contact</h4>
              <p className="text-sm text-slate-600 mt-2">E-mail: hallo@interieurmetblauw.nl</p>
              <p className="text-sm text-slate-600">Instagram: <a href="https://instagram.com/interieurmetblauw" className="text-blue-600">@interieurmetblauw</a></p>
              <p className="text-sm text-slate-600 mt-4">Werk met mij — samenwerkingen, gesponsorde projecten en affiliate-programma's.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

// Header, Hero, Gallery, InstagramFeed, Footer functies blijven zoals eerder, met webteksten en afbeeldingen bijgewerkt naar Nederlands
