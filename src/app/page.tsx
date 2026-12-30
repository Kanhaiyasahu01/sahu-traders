import { HeroGallery, Catalogue } from "@/components/Storefront";
import { groups } from "@/lib/catalogue";
import { BottomDock } from "@/components/BottomDock";
import {
  business,
  features,
} from "@/lib/business";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  "@id": `${siteUrl}/#business`,
  name: business.fullName,
  alternateName: business.nameHi,
  description: business.taglineEn,
  url: siteUrl,
  telephone: business.phoneTel,
  email: business.email,
  image:
    `${siteUrl}/traders.png`,
  priceRange: "₹",
  knowsAbout: groups.map(group => group.en),
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.line1,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.geo.lat,
    longitude: business.geo.lng,
  },
  openingHoursSpecification: business.hours.days.map((day) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: day,
    opens: business.hours.opens,
    closes: business.hours.closes,
  })),
  areaServed: business.serviceAreas.map((area) => ({
    "@type": "Place",
    name: area,
  })),
  hasMap: business.mapsUrl,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="app-frame">
        <div className="app-topbar safe-top">
          <div className="app-shell flex h-8 items-center justify-between gap-3 text-[11px] font-medium">
            <p className="truncate font-[family-name:var(--font-hindi)]">
              खुला · सुबह 6 – रात 10
            </p>
            <a
              href={`tel:${business.phoneTel}`}
              className="shrink-0 font-semibold text-white/95 underline-offset-2 hover:underline"
            >
              +91 {business.phoneDisplay}
            </a>
          </div>
        </div>

        <header className="app-header text-[var(--ink)]">
          <div className="app-shell flex h-14 items-center justify-between gap-4 lg:h-16">
            <a href="#top" className="flex min-w-0 items-center gap-2.5">
              <span className="brand-mark" aria-hidden>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M2 8h20l-2 13H4ZM7 7a5 5 0 0 1 10 0h-2a3 3 0 0 0-6 0Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block truncate font-[family-name:var(--font-syne)] text-[15px] font-bold leading-tight lg:text-lg">
                  <span className="text-brand-red">Sahu</span> Traders
                </span>
                <span className="block truncate font-[family-name:var(--font-hindi)] text-[11px] text-[var(--ink)]/55 lg:text-xs">
                  जोगीपुर · कोटा · बिलासपुर
                </span>
              </span>
            </a>

            <nav className="hidden items-center gap-5 text-sm text-[var(--ink)]/70 lg:flex">
              <a href="#services" className="transition hover:text-[var(--leaf)]">
                सामान
              </a>
              <a href="#why-us" className="transition hover:text-[var(--leaf)]">
                क्यों हम
              </a>
              <a href="#visit" className="transition hover:text-[var(--leaf)]">
                पता
              </a>
              <a
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--amber)] px-4 py-2 text-xs font-bold text-white transition hover:brightness-110"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${business.phoneTel}`}
                className="rounded-full bg-brand-red px-4 py-2 text-xs font-bold text-white transition hover:bg-[var(--ink)]"
              >
                कॉल · {business.phoneDisplay}
              </a>
            </nav>

            <a
              href={`tel:${business.phoneTel}`}
              className="shrink-0 rounded-full bg-brand-red px-3.5 py-2 text-xs font-bold text-white active:scale-95 lg:hidden"
            >
              कॉल
            </a>
          </div>
        </header>

        <main className="app-main">
          <section
            id="top"
            className="store-banner relative overflow-hidden"
          >

            <div className="app-shell relative z-10 py-5 md:py-10 lg:grid lg:min-h-[34rem] lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12 lg:py-10">
              <div>
                <div className="departments animate-rise">
                  {business.categoryHi.split(" · ").map(label => <span key={label}>{label}</span>)}
                </div>
                <h1 className="banner-title animate-rise-delay-1"><span>साहू</span> ट्रेडर्स</h1>
                <p className="text-lg font-bold text-[var(--leaf)]">{business.fullName}</p>
                <p className="banner-motto animate-rise-delay-2">घर की हर जरूरत, एक ही जगह</p>
                <p className="animate-rise-delay-2 mt-2 hidden max-w-xl text-sm text-[var(--leaf)] md:block">
                  {business.taglineEn}
                </p>

                <div className="animate-rise-delay-3 mt-5 hidden flex-wrap gap-3 md:flex">
                  <a
                    href={`tel:${business.phoneTel}`}
                    className="inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
                  >
                    कॉल करें · {business.phoneDisplay}
                  </a>
                  <a
                    href={business.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--amber)] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
                  >
                    WhatsApp ऑर्डर
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center px-2 py-3 font-[family-name:var(--font-hindi)] text-sm font-semibold text-[var(--leaf)] underline-offset-4 transition hover:text-brand-red hover:underline"
                  >
                    रेंज देखें
                  </a>
                </div>
              </div>

              <div className="mt-4 text-white grid grid-cols-1 gap-2 lg:mt-0">
                <HeroGallery />
                <a
                  href={`tel:${business.phoneTel}`}
                  className="touch-row flex items-center justify-between rounded-2xl border border-white/15 bg-brand-red px-4 py-3 backdrop-blur-sm md:rounded-3xl md:px-5 md:py-4"
                >
                  <div>
                    <p className="font-[family-name:var(--font-hindi)] text-[11px] text-white/85">
                      भाव और उपलब्धता
                    </p>
                    <p className="text-base font-bold md:text-lg">
                      +91 {business.phoneDisplay}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[var(--leaf)]">
                    <span className="md:hidden">कॉल</span>
                    <span className="hidden md:inline">अभी कॉल</span>
                  </span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-2xl border border-white/10 bg-[var(--leaf)] px-3.5 py-3 md:rounded-3xl md:px-4 md:py-4">
                    <p className="font-[family-name:var(--font-hindi)] text-[11px] text-white/85">
                      समय
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-hindi)] text-sm font-bold leading-snug md:text-base">
                      6 AM – 10 PM
                    </p>
                  </div>
                  <a
                    href={business.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-row rounded-2xl border border-white/10 bg-[var(--leaf)] px-3.5 py-3 md:rounded-3xl md:px-4 md:py-4"
                  >
                    <p className="font-[family-name:var(--font-hindi)] text-[11px] text-white/85">
                      लोकेशन
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-hindi)] text-sm font-bold leading-snug md:text-base">
                      जोगीपुर चौक
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <Catalogue />

          <section id="why-us" className="app-shell pt-8 md:pt-14">
            <h2 className="font-[family-name:var(--font-hindi)] text-xl font-bold text-[var(--ink)] md:text-4xl">
              हमारे भरोसे के कारण
            </h2>
            <p className="mt-1 font-[family-name:var(--font-hindi)] text-sm text-[var(--ink)]/60 md:mt-2 md:text-base">
              अपनी ज़रूरत के हिसाब से सामान चुनें
            </p>

            <div className="h-scroll mt-4 md:mt-6">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-3xl bg-[var(--ink-soft)] p-4 text-white md:p-5"
                >
                  <h3 className="font-[family-name:var(--font-hindi)] text-base font-bold">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-white/40">{feature.titleEn}</p>
                  <p className="mt-3 font-[family-name:var(--font-hindi)] text-sm leading-relaxed text-white/70">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-4 rounded-3xl border border-[var(--line)] bg-white px-4 py-4 md:mt-6 md:flex md:items-center md:justify-between md:px-6 md:py-5">
              <div>
                <p className="font-[family-name:var(--font-hindi)] text-sm font-bold text-[var(--ink)] md:text-base">
                  सेवा क्षेत्र
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]/60 md:text-sm">
                  {business.serviceAreas.join(" · ")}
                </p>
                <p className="mt-2 font-[family-name:var(--font-hindi)] text-xs text-[var(--ink)]/50 md:text-sm">
                  भुगतान: {business.payment}
                </p>
              </div>
              <a
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex rounded-full bg-[var(--amber)] px-4 py-2 text-sm font-bold text-white md:mt-0"
              >
                WhatsApp ऑर्डर
              </a>
            </div>
          </section>

          <section id="visit" className="app-shell pt-8 md:pt-14">
            <h2 className="font-[family-name:var(--font-hindi)] text-xl font-bold text-[var(--ink)] md:text-4xl">
              स्टोर पता व संपर्क
            </h2>
            <p className="mt-1 font-[family-name:var(--font-hindi)] text-sm text-[var(--ink)]/60 md:mt-2 md:text-base">
              रतनपुर रोड, जोगीपुर चौक के पास — कोटा, बिलासपुर
            </p>

            <div className="mt-4 grid gap-3 md:mt-6 md:grid-cols-2 md:gap-5">
              <div className="overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_-24px_rgba(8,29,64,0.45)]">
                <a
                  href={`tel:${business.phoneTel}`}
                  className="touch-row flex items-center justify-between border-b border-[var(--line)] px-4 py-4 md:px-5"
                >
                  <div>
                    <p className="font-[family-name:var(--font-hindi)] text-[11px] text-[var(--ink)]/45">
                      फोन
                    </p>
                    <p className="text-base font-bold text-[var(--ink)]">
                      +91 {business.phoneDisplay}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[var(--leaf)]">कॉल →</span>
                </a>

                <a
                  href={`mailto:${business.email}`}
                  className="touch-row block border-b border-[var(--line)] px-4 py-4 md:px-5"
                >
                  <p className="font-[family-name:var(--font-hindi)] text-[11px] text-[var(--ink)]/45">
                    ईमेल
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {business.email}
                  </p>
                </a>

                <div className="border-b border-[var(--line)] px-4 py-4 md:px-5">
                  <p className="font-[family-name:var(--font-hindi)] text-[11px] text-[var(--ink)]/45">
                    समय
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-hindi)] text-sm font-bold text-[var(--ink)]">
                    {business.hours.labelHi}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-hindi)] text-xs text-[var(--leaf)]">
                    {business.hours.note}
                  </p>
                </div>

                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-row block border-b border-[var(--line)] px-4 py-4 md:px-5"
                >
                  <p className="font-[family-name:var(--font-hindi)] text-[11px] text-[var(--ink)]/45">
                    पता
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-hindi)] text-sm font-semibold leading-relaxed text-[var(--ink)]">
                    {business.address.line1}
                    <br />
                    {business.address.line2}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink)]/50">
                    {business.address.landmark}
                  </p>
                  <p className="mt-2 text-xs font-bold text-[var(--leaf)]">
                    Maps में खोलें →
                  </p>
                </a>

                <div className="px-4 py-4 md:px-5">
                  <p className="font-[family-name:var(--font-hindi)] text-[11px] text-[var(--ink)]/45">
                    प्रोप्राइटर
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {business.proprietor}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
                <iframe
                  title="Sahu Traders Jogipur map"
                  src={business.mapsEmbed}
                  className="h-56 w-full border-0 md:h-full md:min-h-[22rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          <footer className="app-shell pb-4 pt-8 md:pb-10 md:pt-14">
            <div className="rounded-3xl bg-[var(--ink)] px-4 py-5 text-white md:flex md:items-end md:justify-between md:gap-8 md:px-6 md:py-7">
              <div>
                <p className="font-[family-name:var(--font-syne)] text-sm font-bold md:text-lg">
                  {business.fullName}
                </p>
                <p className="mt-1 font-[family-name:var(--font-hindi)] text-xs text-white/65 md:text-sm">
                  {business.address.line1}, {business.address.line2}
                </p>
                <p className="mt-3 max-w-xl text-[11px] leading-relaxed text-white/45 md:text-xs">
                  साहू ट्रेडर्स जोगीपुर · प्रो: {business.proprietor} · Timing:{" "}
                  {business.hours.label} · {business.hours.note}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 md:mt-0">
                <a
                  href={`tel:${business.phoneTel}`}
                  className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold text-[var(--leaf)]"
                >
                  +91 {business.phoneDisplay}
                </a>
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-[var(--amber)] px-4 py-2 text-xs font-bold text-white"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </footer>
        </main>

        <div className="lg:hidden">
          <BottomDock />
        </div>
      </div>
    </>
  );
}
