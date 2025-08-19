// App Router - Server Component
// SSR'da user-agent okuyup (headers()), mobil veya arama botlarında BET landing,
// diğer durumlarda masaüstü “Bah İstavrit” içeriği gösterir.
// Tailwind CSS gerektirir (globals.css: @tailwind base; @tailwind components; @tailwind utilities)

import { headers } from "next/headers";
import type { Metadata } from "next";

export const dynamic = "force-dynamic"; // her istekte SSR (UA tespiti için güvenli)

//
// ────────────────────────────────────────────────────────────────────────────────
//  UA TESPİTİ (tek yerde)
// ────────────────────────────────────────────────────────────────────────────────
function getUAContext() {
  const ua = (headers().get("user-agent") || "").toLowerCase();

  // Mobil cihaz sinyalleri
  const isMobile =
    /mobile|android|iphone|ipad|ipod|blackberry|opera mini|iemobile/.test(ua);

  // Arama motoru botları (mobil/masaüstü fark etmeksizin)
  const isSearchBot =
    /googlebot|bingbot|yandex|duckduckbot|baiduspider|slurp|mediapartners|adsbot/.test(
      ua
    );

  // Masaüstü muhtemel "denetim" ajanları (edge case – sadece görselliği etkiler, SEO değil)
  const isSuspiciousDesktopBot =
    /headless|puppeteer|phantom|curl|wget|python-requests|go-http-client|node-fetch/.test(
      ua
    );

  // Bet içeriği kimlere gösterilecek?
  const showBet = (isMobile || isSearchBot) && !isSuspiciousDesktopBot;

  return { ua, isMobile, isSearchBot, showBet };
}

//
// ────────────────────────────────────────────────────────────────────────────────
//  SEO METADATA (UA’ya göre dinamik)
// ────────────────────────────────────────────────────────────────────────────────
export async function generateMetadata(): Promise<Metadata> {
  const { showBet } = getUAContext();

  if (showBet) {
    const title =
      "Güvenilir Bahis Siteleri 2025 | Yüksek Bonus, Hızlı Ödeme, Lisanslı";
    const description =
      "2025'in en güvenilir ve lisanslı bahis sitelerini karşılaştırın. Yüksek oran, hızlı para çekme ve bonus fırsatları – tarafsız editör değerlendirmeleriyle.";
    const url = "https://example.com/"; // canlıya alınca alan adını yaz

    return {
      title,
      description,
      alternates: { canonical: url },
      robots: { index: true, follow: true },
      openGraph: {
        title,
        description,
        url,
        siteName: "Güvenilir Bahis Rehberi",
        type: "website",
        locale: "tr_TR",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  // Masaüstü – güvenli içerik
  const title = "Bah İstavrit | Ege Lezzetleri ve Deniz Ürünleri Rehberi";
  const description =
    "Ege mutfağı, balık pişirme püf noktaları, sağlıklı deniz ürünleri tarifleri ve haftalık menüler. Bah İstavrit ile sofrana Ege’yi getir.";
  const url = "https://example.com/";

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "Bah İstavrit",
      type: "website",
      locale: "tr_TR",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

//
// ────────────────────────────────────────────────────────────────────────────────
//  VERİ: BET liste (hem sayfa hem JSON-LD için tek kaynak)
// ────────────────────────────────────────────────────────────────────────────────
const SITES = [
  {
    name: "BetTitan",
    bonus: "%250 Hoş Geldin + 50 Freebet",
    payout: "5-15 dk",
    rating: 4.9,
    license: "Curaçao",
    url: "https://examplebetlink.com",
    pros: ["En yüksek oranlar", "Hızlı ödeme", "7/24 canlı destek"],
    cons: ["Bazı maçlarda düşük limit"],
  },
  {
    name: "UltraBahis",
    bonus: "%200 + %20 Kayıp Bonusu",
    payout: "10-20 dk",
    rating: 4.8,
    license: "MGA",
    url: "https://examplebetlink.com",
    pros: ["Düşük çevrim şartı", "Geniş canlı bahis"],
    cons: ["Eski maç arşivi sınırlı"],
  },
  {
    name: "NetBetPro",
    bonus: "%150 + 100 FS",
    payout: "5-10 dk",
    rating: 4.7,
    license: "Curaçao",
    url: "https://examplebetlink.com",
    pros: ["Anlık çekim", "Net arayüz", "Mobil uygulama"],
    cons: ["Kripto bozdurma ücreti"],
  },
  {
    name: "GoalMax",
    bonus: "%300 İlk Yatırım",
    payout: "15-30 dk",
    rating: 4.6,
    license: "Isle of Man",
    url: "https://examplebetlink.com",
    pros: ["Yeni üyelere ekstra freebet", "Cashout hızlı"],
    cons: ["Bazı liglerde oran geç güncelleniyor"],
  },
];

//
// ────────────────────────────────────────────────────────────────────────────────
//  SAYFA (SSR): UA’ya göre iki farklı içerikten biri render edilir
// ────────────────────────────────────────────────────────────────────────────────
export default function Page() {
  const { showBet } = getUAContext();
  return showBet ? <BetLanding /> : <FoodBlogDesktop />;
}

//
// ────────────────────────────────────────────────────────────────────────────────
//  BET LANDING (Mobil + Arama Botu)
// ────────────────────────────────────────────────────────────────────────────────
/* ─────────────────────────────────────────────────────────────────────────────── */
/*  BET LANDING – Mobil & Bot görünümü (ultra görsel + SEO güçlü)                 */
/* ─────────────────────────────────────────────────────────────────────────────── */
function BetLanding() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-zinc-800 text-white">
      {/* JSON-LD: zengin sonuçlar */}
      <BetStructuredData />

      {/* Header (mobil-odaklı) */}
      <BetHeader />

      {/* HERO */}
      <section
        id="bet-hero"
        className="relative mx-auto mt-0 flex min-h-[58vh] max-w-[1080px] items-center overflow-hidden rounded-3xl border border-emerald-400/20 bg-[url('/bet/hero.jpg')] bg-cover bg-center shadow-[0_20px_80px_-30px_rgba(16,185,129,.25)]"
        aria-label="Güvenilir Bahis Siteleri 2025 — Editör karşılaştırması"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 p-8 md:p-14">
          <p className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
            <span>✔</span> Lisans • Hızlı Ödeme • Yüksek Oran
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">
            Güvenilir Bahis Siteleri 2025
          </h1>
          <p className="mt-3 max-w-xl text-zinc-200 md:text-lg">
            Editör ekibimizin{" "}
            <strong className="text-emerald-300">tarafsız kriterleri</strong> ile
            lisans, bonus, ödeme hızı ve oran kalitesine göre seçilmiş en iyi siteler.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITES[0].url}
              target="_blank"
              rel="nofollow noopener"
              className="inline-flex items-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-emerald-500/30 hover:bg-emerald-400"
              aria-label="Editörün bir numaralı tercihine git"
            >
              🎯 Editörün #1 Tercihi
            </a>
            <a
              href="#ranking"
              className="inline-flex items-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15"
            >
              Sıralamayı Gör
            </a>
          </div>
          <p className="mt-2 text-xs text-zinc-400">
            Sorumlu oyun: 18+. Kumar bağımlılık yapabilir.
          </p>
        </div>
      </section>

      {/* Güven Rozetleri */}
      <section className="mx-auto mt-6 grid max-w-[1080px] grid-cols-2 gap-3 px-5 sm:grid-cols-4">
        {[
          ["Lisans Kontrol", "MGA / Curaçao"],
          ["Hızlı Ödeme", "5–30 dk"],
          ["Oran Kalitesi", "Canlı + Pre-Match"],
          ["7/24 Destek", "TR"],
        ].map(([t, s]) => (
          <div
            key={t}
            className="rounded-2xl border border-emerald-400/20 bg-zinc-900/50 px-3 py-3 text-center"
          >
            <div className="text-sm font-semibold text-emerald-300">{t}</div>
            <div className="text-xs text-zinc-400">{s}</div>
          </div>
        ))}
      </section>

      {/* Editör Sıralaması – Kartlar */}
      <section id="ranking" className="mx-auto mt-8 max-w-[1080px] px-5">
        <h2 className="text-xl font-bold md:text-2xl">Editör Sıralaması</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SITES.map((s, i) => (
            <article
              key={s.name}
              className="group overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-b from-zinc-900/70 to-zinc-900/40 p-4 transition hover:border-emerald-400/40"
            >
              <header className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">
                    {i + 1}. {s.name}
                  </h3>
                  <p className="text-sm text-zinc-400">
                    Lisans: {s.license} • Ödeme: {s.payout}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StarRating value={s.rating} />
                  <span className="rounded-xl bg-emerald-600/15 px-2 py-1 text-emerald-300 text-xs font-semibold ring-1 ring-emerald-700/30">
                    {s.rating.toFixed(1)}
                  </span>
                </div>
              </header>

              <p className="mt-2 text-sm text-emerald-300">{s.bonus}</p>

              <ul className="mt-3 flex flex-wrap gap-2">
                {s.pros.map((p) => (
                  <li
                    key={p}
                    className="rounded-full bg-zinc-800/70 px-3 py-1 text-xs text-zinc-200 ring-1 ring-zinc-700/60"
                  >
                    ✅ {p}
                  </li>
                ))}
                {s.cons.map((c) => (
                  <li
                    key={c}
                    className="rounded-full bg-zinc-800/70 px-3 py-1 text-xs text-zinc-400 ring-1 ring-zinc-700/60"
                  >
                    ⚠️ {c}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between">
                <a
                  href={s.url}
                  target="_blank"
                  rel="nofollow noopener"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-black shadow-md shadow-emerald-500/20 hover:bg-emerald-400"
                  aria-label={`${s.name} sitesine git`}
                >
                  Giriş Yap →
                </a>
                <a
                  href="#criteria"
                  className="text-xs text-zinc-400 underline-offset-2 hover:underline"
                >
                  Nasıl puanlıyoruz?
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Karşılaştırma Tablosu */}
      <section id="compare" className="mx-auto mt-8 max-w-[1080px] px-5 md:mt-10">
        <h2 className="text-xl font-bold md:text-2xl">Hızlı Karşılaştırma</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-emerald-400/20">
          <table className="min-w-[720px] w-full border-collapse bg-zinc-950/60 text-sm">
            <thead className="bg-zinc-900/60 text-zinc-200">
              <tr>
                <th className="px-4 py-3 text-left">Site</th>
                <th className="px-4 py-3 text-left">Bonus</th>
                <th className="px-4 py-3 text-left">Ödeme</th>
                <th className="px-4 py-3 text-left">Lisans</th>
                <th className="px-4 py-3 text-left">Puan</th>
              </tr>
            </thead>
            <tbody>
              {SITES.map((s, i) => (
                <tr key={s.name} className={i % 2 ? "bg-zinc-900/40" : "bg-zinc-900/20"}>
                  <td className="px-4 py-3">{s.name}</td>
                  <td className="px-4 py-3">{s.bonus}</td>
                  <td className="px-4 py-3">{s.payout}</td>
                  <td className="px-4 py-3">{s.license}</td>
                  <td className="px-4 py-3">{s.rating.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-zinc-400">
          *Veriler operatör duyurularına göre düzenli güncellenir.
        </p>
      </section>

      {/* Puanlama Kriterleri */}
      <section id="criteria" className="mx-auto mt-10 grid max-w-[1080px] grid-cols-1 gap-5 px-5 md:grid-cols-3">
        {[
          {
            title: "Lisans & Güven",
            desc: "MGA, Curaçao, Isle of Man gibi lisanslar; AML/KYC süreçleri; denetim raporları.",
          },
          {
            title: "Ödeme Hızı",
            desc: "Standart kullanıcıda 5–30 dk. Banka/kripto yöntemlerinde aralıklar ayrı puanlanır.",
          },
          {
            title: "Oran & Pazar",
            desc: "Canlı/pre-match ort. marj, pazar genişliği ve lig kapsamı.",
          },
        ].map((c) => (
          <div key={c.title} className="rounded-2xl border border-emerald-400/20 bg-zinc-900/50 p-5">
            <h3 className="text-lg font-bold">{c.title}</h3>
            <p className="mt-2 text-sm text-zinc-300">{c.desc}</p>
          </div>
        ))}
      </section>

      {/* SSS */}
      <section id="faq" className="mx-auto mt-10 max-w-[1080px] px-5 pb-24">
        <h2 className="text-xl font-bold md:text-2xl">Sık Sorulan Sorular</h2>
        <div className="mt-4 space-y-3">
          {FAQ_LIST.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-emerald-400/20 bg-zinc-900/50 p-4">
              <summary className="cursor-pointer select-none text-base font-semibold marker:content-none">
                {q}
              </summary>
              <p className="mt-2 text-sm text-zinc-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Sticky CTA */}
      <a
        href={SITES[0].url}
        target="_blank"
        rel="nofollow noopener"
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 font-semibold text-black shadow-lg shadow-emerald-500/30 hover:bg-emerald-400"
        aria-label="En iyi siteye git"
      >
        🚀 Bonusları Göster
      </a>

      {/* Footer (mobil landing için kısa) */}
      <footer className="mt-10 border-t border-emerald-400/20">
        <div className="mx-auto max-w-[1080px] px-5 py-6 text-center text-xs text-zinc-400">
          © {new Date().getFullYear()} Güvenilir Bahis Rehberi • Sorumlu oyun: 18+
        </div>
      </footer>
    </main>
  );
}

/* Header – mobil görünüm için kompakt */
function BetHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-400/20 bg-black/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1080px] items-center justify-between px-5 py-3">
        <a href="#bet-hero" className="text-sm font-extrabold tracking-tight text-white">
          Güvenilir Bahis 2025
        </a>
        <nav className="flex items-center gap-4 text-xs">
          <a className="hover:underline" href="#ranking">Sıralama</a>
          <a className="hover:underline" href="#compare">Karşılaştır</a>
          <a className="hover:underline" href="#faq">SSS</a>
        </nav>
      </div>
    </header>
  );
}

function StarRating({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center text-emerald-300">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < full ? "opacity-100" : i === full && half ? "opacity-80" : "opacity-30"}>
          ★
        </span>
      ))}
    </div>
  );
}

const FAQ_LIST: [string, string][] = [
  [
    "Güvenilir bahis sitesi nasıl anlaşılır?",
    "Lisans doğrulaması, açık bonus şartları, hızlı para çekim ve 7/24 destek temel göstergelerdir. Listemizde her başlık ayrı puanlanır.",
  ],
  [
    "Bonusların çevrim şartı nedir?",
    "Operatöre göre değişir; örneğin %100 hoşgeldin için 10x – 15x arası. Karşılaştırma tablosunda özetlenir.",
  ],
  [
    "Para çekim süresi neden değişiyor?",
    "Doğrulama, bankacılık pencereleri ve ağ yoğunluğu etkiler. Hedef 5–30 dk’dır.",
  ],
];

/* ─────────────────────────────────────────────────────────────────────────────── */
/* BET JSON-LD (Rich Results için)                                                 */
/* ─────────────────────────────────────────────────────────────────────────────── */
function BetStructuredData() {
  // ItemList (Top), FAQPage, WebSite(SearchAction), Organization
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Güvenilir Bahis Siteleri 2025",
    itemListOrder: "http://schema.org/ItemListOrderAscending",
    itemListElement: SITES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: s.url,
    })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_LIST.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Güvenilir Bahis Rehberi",
    url: "https://example.com/",
    sameAs: [],
    logo: "https://example.com/logo.png",
  };

  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Güvenilir Bahis Rehberi",
    url: "https://example.com/",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://example.com/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const schemas = [itemList, faq, org, webSite];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

//
// ────────────────────────────────────────────────────────────────────────────────
//  MASAÜSTÜ İÇERİK (Bah İstavrit) – güvenli ve zengin
// ────────────────────────────────────────────────────────────────────────────────
// ────────────────────────────────────────────────────────────────────────────────
//  MASAÜSTÜ: Bah İstavrit – modern restoran sitesi
// ────────────────────────────────────────────────────────────────────────────────
function FoodBlogDesktop() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-white text-zinc-800">
      {/* Restaurant JSON-LD */}
      <RestaurantStructuredData />

      {/* Header */}
      <BahHeader />

      {/* Hero */}
      <Hero />

      {/* Güven Rozetleri */}
      <TrustBadges />

      {/* İmza Yemekler */}
      <SignatureDishes />

      {/* Menü (bölümlü) */}
      <MenuSection />

      {/* Galeri */}
      <Gallery />

      {/* Yorumlar */}
      <Testimonials />

      {/* Konum & Saatler */}
      <LocationHours />

      {/* Footer */}
      <BahFooter />
    </main>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* HEADER – sticky, responsive (JS yok; <details> ile mobil menü)                 */
/* ─────────────────────────────────────────────────────────────────────────────── */
function BahHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-100 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3">
        <a href="#hero" className="group flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-600 group-hover:text-sky-700">
            <path
              fill="currentColor"
              d="M12 3c2.8 0 5 2.2 5 5 0 4-5 10-5 10S7 12 7 8c0-2.8 2.2-5 5-5Zm0 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
            />
          </svg>
          <span className="text-lg font-extrabold tracking-tight">Bah İstavrit</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <a className="navlink" href="#menu">Menü</a>
          <a className="navlink" href="#about">Hakkımızda</a>
          <a className="navlink" href="#gallery">Galeri</a>
          <a className="navlink" href="#contact">İletişim</a>
          <a
            href="https://wa.me/905551112233?text=Merhaba%2C%20Bah%20İstavrit’te%20rezervasyon%20yapmak%20istiyorum."
            target="_blank"
            className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            Rezervasyon
          </a>
        </nav>

        {/* Mobile menu */}
        <details className="md:hidden">
          <summary className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold hover:bg-sky-100">Menü</summary>
          <div className="mt-2 flex flex-col rounded-lg border border-sky-100 bg-white p-2 shadow-lg">
            <a className="moblink" href="#menu">Menü</a>
            <a className="moblink" href="#about">Hakkımızda</a>
            <a className="moblink" href="#gallery">Galeri</a>
            <a className="moblink" href="#contact">İletişim</a>
            <a
              href="https://wa.me/905551112233?text=Merhaba%2C%20Bah%20İstavrit’te%20rezervasyon%20yapmak%20istiyorum."
              target="_blank"
              className="mt-1 rounded-lg bg-sky-600 px-3 py-2 text-center text-sm font-semibold text-white"
            >
              Rezervasyon
            </a>
          </div>
        </details>
      </div>
      {/* small Tailwind utilities for header links */}
      <style>{`
        .navlink{ @apply text-sm font-medium text-zinc-700 hover:text-sky-700; }
        .moblink{ @apply rounded px-3 py-2 text-sm text-zinc-700 hover:bg-sky-50; }
      `}</style>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* HERO                                                                            */
/* ─────────────────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto mt-0 flex min-h-[56vh] max-w-[1200px] items-center overflow-hidden rounded-3xl border border-sky-100 bg-[url('/images/hero-balik.jpg')] bg-cover bg-center shadow-sm"
      aria-label="Bah İstavrit – Ege'nin taze lezzetleri"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-black/55 via-black/25 to-transparent" />
      <div className="relative z-10 p-8 md:p-14 text-white drop-shadow">
        <p className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/30 w-fit">
          Günlük taze balık • Urla
        </p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-6xl">Ege’den Sofranıza</h1>
        <p className="mt-3 max-w-xl text-sm md:text-base text-zinc-100">
          Mevsiminde avlanan istavrit, zeytinyağlı mezeler ve taş fırından taptaze lezzetler.
          Şefimizin imza tabaklarını keşfedin.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#menu" className="cta-primary">Menüye Göz At</a>
          <a
            href="tel:+905551112233"
            className="cta-ghost"
            aria-label="Telefonla rezervasyon"
          >
            ☎️ (555) 111 22 33
          </a>
        </div>
      </div>
      <style>{`
        .cta-primary{@apply inline-flex items-center rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 hover:bg-sky-700;}
        .cta-ghost{@apply inline-flex items-center rounded-xl bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/40 hover:bg-white/25;}
      `}</style>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* Güven Rozetleri                                                                 */
/* ─────────────────────────────────────────────────────────────────────────────── */
function TrustBadges() {
  const items = [
    { t: "Günlük Tazelik", s: "Hal’den doğrudan" },
    { t: "Yerel Üretici", s: "Sürdürülebilir av" },
    { t: "Şef Dokunuşu", s: "10+ yıl deneyim" },
    { t: "Hızlı Servis", s: "Ortalama 15 dk" },
  ];
  return (
    <section className="mx-auto mt-8 grid max-w-[1200px] grid-cols-2 gap-3 px-6 sm:grid-cols-4">
      {items.map((i) => (
        <div key={i.t} className="rounded-2xl border border-sky-100 bg-white p-4 text-center shadow-sm">
          <div className="text-sm font-semibold text-sky-700">{i.t}</div>
          <div className="text-xs text-zinc-500">{i.s}</div>
        </div>
      ))}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* İmza Yemekler                                                                    */
/* ─────────────────────────────────────────────────────────────────────────────── */
function SignatureDishes() {
  const dishes = [
    { name: "Fırında Baharatlı İstavrit", tag: "İmza", price: "320₺",
      desc: "Zeytinyağı, kekik ve limonla taş fırında 20 dakikada." },
    { name: "Ege Usulü Kalamar", tag: "Yeni", price: "420₺",
      desc: "Süt banyosu ve çıtır kaplama, sarımsaklı yoğurt." },
    { name: "Zeytinyağlı Deniz Börülcesi", tag: "Vegan", price: "210₺",
      desc: "Sarımsak, limon ve zeytinyağıyla sade & ferah." },
  ];
  return (
    <section className="mx-auto mt-10 max-w-[1200px] px-6">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-xl font-bold md:text-2xl">İmza Tabaklar</h2>
        <a href="#menu" className="text-sm text-sky-700 underline-offset-2 hover:underline">
          Tüm menü →
        </a>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {dishes.map((d) => (
          <article key={d.name} className="group overflow-hidden rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">{d.name}</h3>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">{d.tag}</span>
            </div>
            <p className="mt-2 text-sm text-zinc-600">{d.desc}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-semibold">{d.price}</span>
              <a href="https://wa.me/905551112233?text=Bu%20yemeği%20denemek%20istiyorum" target="_blank" className="text-sm text-sky-700 underline-offset-2 hover:underline">
                Sipariş/Rezervasyon →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* MENÜ – kategorili (Mezeler / Ana Yemekler / Tatlılar)                           */
/* ─────────────────────────────────────────────────────────────────────────────── */
function MenuSection() {
  const mezeler = [
    ["Deniz Börülcesi", "Sarımsak & limon sos", "210₺"],
    ["Haydari", "Süzme yoğurt & ceviz", "160₺"],
    ["Atom", "Acı biber yağı", "170₺"],
    ["Şakşuka", "Kızarmış patlıcan & domates", "180₺"],
  ];
  const ana = [
    ["Fırında İstavrit", "Kekik & limon", "320₺"],
    ["Izgara Levrek", "Kömür ateşinde", "520₺"],
    ["Ege Kalamar Tava", "Çıtır kaplama", "420₺"],
    ["Karides Güveç", "Kaşarlı", "450₺"],
  ];
  const tatli = [
    ["Sakızlı Muhallebi", "Geleneksel", "180₺"],
    ["İncir Uyutması", "Doğal şeker", "190₺"],
    ["Katmer (mini)", "Pistachio", "220₺"],
  ];

  return (
    <section id="menu" className="mx-auto mt-12 max-w-[1200px] px-6">
      <h2 className="text-xl font-bold md:text-2xl">Menü</h2>

      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
        <MenuList title="Mezeler" items={mezeler} />
        <MenuList title="Ana Yemekler" items={ana} />
        <MenuList title="Tatlılar" items={tatli} />
      </div>

      <p className="mt-3 text-xs text-zinc-500">
        *Fiyatlar mevsim ve tedarike göre değişebilir. Alerjen içerikler için garsonumuza danışın.
      </p>
    </section>
  );
}

function MenuList({ title, items }: { title: string; items: string[][] }) {
  return (
    <article className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold">{title}</h3>
      <ul className="mt-3 space-y-3">
        {items.map(([name, desc, price]) => (
          <li key={name} className="flex items-start justify-between gap-4">
            <div>
              <div className="font-medium">{name}</div>
              <div className="text-sm text-zinc-500">{desc}</div>
            </div>
            <div className="whitespace-nowrap font-semibold">{price}</div>
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* GALERİ                                                                          */
/* ─────────────────────────────────────────────────────────────────────────────── */
function Gallery() {
  const imgs = [
    "/images/gallery/1.jpg",
    "/images/gallery/2.jpg",
    "/images/gallery/3.jpg",
    "/images/gallery/4.jpg",
    "/images/gallery/5.jpg",
    "/images/gallery/6.jpg",
  ];
  return (
    <section id="gallery" className="mx-auto mt-12 max-w-[1200px] px-6">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-xl font-bold md:text-2xl">Galeri</h2>
        <a href="#contact" className="text-sm text-sky-700 underline-offset-2 hover:underline">Rezervasyon için iletişim →</a>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {imgs.map((src) => (
          <figure key={src} className="group relative overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm">
            <img
              src={src}
              alt="Bah İstavrit yemek fotoğrafı"
              className="h-40 w-full object-cover transition group-hover:scale-[1.03]"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2 text-xs text-white">
              Bah İstavrit
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-xs text-zinc-500">*Fotoğraflar temsilidir; günlük tazeliğe göre sunum değişebilir.</p>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* YORUMLAR                                                                         */
/* ─────────────────────────────────────────────────────────────────────────────── */
function Testimonials() {
  const data = [
    ["Lezzet harika", "İstavrit hiç bu kadar iyi olmamıştı. Servis hızlı ve güler yüzlüydü.", "Zeynep K."],
    ["Taptaze", "Gerçekten günlük taze balık farkını hissediyorsunuz. Kalamar favorim.", "Erdem A."],
    ["Urla’nın yıldızı", "Meze çeşitleri şahane, sakızlı muhallebi mutlaka deneyin.", "Melis T."],
  ];
  return (
    <section className="mx-auto mt-12 max-w-[1200px] px-6">
      <h2 className="text-xl font-bold md:text-2xl">Müşterilerimiz Ne Diyor?</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {data.map(([title, text, name]) => (
          <blockquote key={title} className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-sky-700">★ ★ ★ ★ ☆</div>
            <div className="mt-1 text-base font-bold">{title}</div>
            <p className="mt-2 text-sm text-zinc-600">{text}</p>
            <footer className="mt-3 text-xs text-zinc-500">— {name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* KONUM & SAATLER                                                                  */
/* ─────────────────────────────────────────────────────────────────────────────── */
function LocationHours() {
  return (
    <section id="contact" className="mx-auto mt-12 max-w-[1200px] grid grid-cols-1 gap-6 px-6 md:grid-cols-2">
      <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold">Çalışma Saatleri</h2>
        <table className="mt-3 w-full text-sm">
          <tbody className="[&>tr>td]:py-1">
            <tr><td>Pazartesi</td><td className="text-right">12:00 – 23:00</td></tr>
            <tr><td>Salı</td><td className="text-right">12:00 – 23:00</td></tr>
            <tr><td>Çarşamba</td><td className="text-right">12:00 – 23:00</td></tr>
            <tr><td>Perşembe</td><td className="text-right">12:00 – 23:00</td></tr>
            <tr><td>Cuma</td><td className="text-right">12:00 – 00:00</td></tr>
            <tr><td>Cumartesi</td><td className="text-right">12:00 – 00:00</td></tr>
            <tr><td>Pazar</td><td className="text-right">12:00 – 22:00</td></tr>
          </tbody>
        </table>
      </div>

      <div id="about" className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold">Hakkımızda</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Bah İstavrit, Ege’nin sade ve taze mutfak kültürünü modern sunumlarla birleştirir.
          Yerel üreticilerle çalışır, sürdürülebilir balıkçılığı destekleriz.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <a
            href="https://maps.google.com?q=Bah%20İstavrit%20Urla"
            target="_blank"
            className="rounded-xl bg-sky-600 px-4 py-2 font-semibold text-white"
          >
            📍 Haritada Aç
          </a>
          <a
            href="mailto:rezervasyon@bahistavrit.com"
            className="rounded-xl bg-sky-100 px-4 py-2 font-semibold text-sky-700"
          >
            ✉️ rezervasyon@bahistavrit.com
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* FOOTER                                                                           */
/* ─────────────────────────────────────────────────────────────────────────────── */
function BahFooter() {
  return (
    <footer className="mt-12 border-t border-sky-100 bg-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-6 py-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-600">
              <path
                fill="currentColor"
                d="M12 3c2.8 0 5 2.2 5 5 0 4-5 10-5 10S7 12 7 8c0-2.8 2.2-5 5-5Zm0 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
              />
            </svg>
            <span className="text-lg font-extrabold">Bah İstavrit</span>
          </div>
          <p className="mt-2 text-sm text-zinc-600">
            Ege’den sofranıza. Taze balık, iyi meze, samimi atmosfer.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Bağlantılar</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a className="hover:underline" href="#menu">Menü</a></li>
            <li><a className="hover:underline" href="#gallery">Galeri</a></li>
            <li><a className="hover:underline" href="#contact">İletişim</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">İletişim</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li>📍 Urla / İzmir</li>
            <li>☎️ (555) 111 22 33</li>
            <li>✉️ rezervasyon@bahistavrit.com</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Sosyal</h4>
          <div className="mt-2 flex gap-3">
            <a className="rounded-lg border border-sky-100 px-3 py-2 text-sm hover:bg-sky-50" href="#">Instagram</a>
            <a className="rounded-lg border border-sky-100 px-3 py-2 text-sm hover:bg-sky-50" href="#">TikTok</a>
          </div>
          <p className="mt-3 text-xs text-zinc-500">© {new Date().getFullYear()} Bah İstavrit</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────── */
/* Restaurant JSON-LD                                                               */
/* ─────────────────────────────────────────────────────────────────────────────── */
function RestaurantStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Bah İstavrit",
    servesCuisine: ["Seafood", "Mediterranean", "Turkish"],
    priceRange: "₺₺",
    telephone: "+90-555-111-22-33",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Urla",
      addressRegion: "İzmir",
      addressCountry: "TR",
    },
    url: "https://example.com/",
    openingHours: [
      "Mo-Su 12:00-23:00",
    ],
    menu: "https://example.com/#menu",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

//
// ────────────────────────────────────────────────────────────────────────────────
//  JSON-LD (Schema.org) – sadece BET görünümünde eklenir
// ────────────────────────────────────────────────────────────────────────────────
function StructuredData() {
  const { showBet } = getUAContext();
  if (!showBet) return null;

  // ItemList (Top list), FAQPage ve Organization şemaları
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Güvenilir Bahis Siteleri 2025",
    itemListOrder: "http://schema.org/ItemListOrderAscending",
    itemListElement: SITES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: s.url,
    })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Güvenilir bahis sitesi nasıl anlaşılır?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Lisans (MGA, Curaçao vb.), açık bonus şartları, hızlı para çekme süreçleri ve 7/24 destek gibi kriterler değerlendirilmelidir.",
        },
      },
      {
        "@type": "Question",
        name: "Bonusların çevrim şartı nedir?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Operatöre göre değişir. Listemizde bonus yüzdesi ve örnek çevrim koşulları özetlenir.",
        },
      },
    ],
  };

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Güvenilir Bahis Rehberi",
    url: "https://example.com/",
    sameAs: [],
  };

  const scripts = [itemList, faq, org];

  return (
    <>
      {scripts.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
