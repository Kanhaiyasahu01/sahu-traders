"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { departments, groups } from "@/lib/catalogue";
import { business } from "@/lib/business";

const slides = [
  ["/hero0.webp", "बर्तन और घरेलू सामान"],
  ["/cookware.webp", "किचन वर्ल्ड"],
  ["/hero1.webp", "घरेलू सामग्री"],
  ["/hero2.webp", "जनरल स्टोर"],
  ["/hero3.webp", "टिफिन और स्टोरेज"],
];

export function HeroGallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      if (!document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setIndex(i => (i + 1) % slides.length);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-3xl" role="region" aria-label="सामान की झलक">
      {slides.map(([src, title], i) => (
        (i === 0 || i === index || i === (index + 1) % slides.length) &&
        <Image key={src} src={src} alt={title} fill preload={i === 0}
          aria-hidden={index !== i}
          sizes="(min-width: 1152px) 416px, (min-width: 1024px) 38vw, 100vw"
          className={`object-cover transition-all duration-1000 motion-reduce:transition-none ${index === i ? "opacity-100 scale-100" : "opacity-0 scale-105"}`} />
      ))}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/90 to-transparent px-4 pt-8 pb-2">
        <strong className="text-sm">{slides[index][1]}</strong>
        <div className="flex items-center">
          {slides.map(([, title], i) => (
            <button key={title} aria-label={title} aria-pressed={index === i}
              onClick={() => { setIndex(i); setPaused(true); }}
              className="grid h-10 w-6 cursor-pointer place-items-center">
              <span className={`rounded-full h-2 ${index === i ? "w-5 bg-yellow-400" : "w-2 bg-white/70"}`} />
            </button>
          ))}
          <button className="ml-1 size-9 cursor-pointer rounded-full bg-black/50 motion-reduce:hidden"
            aria-label={paused ? "चलाएँ" : "रोकें"} onClick={() => setPaused(!paused)}>
            {paused ? "▶" : "Ⅱ"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Catalogue() {
  const [department, setDepartment] = useState(-1);
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase().normalize();
  const results = groups.filter(g => department === -1 || g.department === department)
    .map(g => ({ ...g, items: g.items.filter(pair =>
      [g.hi, g.en, departments[g.department], ...pair].join(" ").toLowerCase().normalize().includes(term)
    ) })).filter(g => g.items.length);
  const count = results.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section id="services" className="app-shell pt-8 md:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">हमारे उत्पाद</h2>
          <p className="mt-2 text-sm">तस्वीरें और सूची उदाहरण हैं। भाव और उपलब्धता WhatsApp पर पूछें।</p>
        </div>
        <input type="search" value={query} onChange={e => setQuery(e.target.value)}
          className="w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 md:w-80"
          placeholder="सामान खोजें • कुकर, bucket, pen…" aria-label="सामान खोजें" />
      </div>
      <div className="my-5 flex flex-wrap items-center gap-2">
        {["सभी", ...departments].map((name, i) =>
          <button key={name} aria-pressed={department === i - 1}
            className="cursor-pointer rounded-full border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-bold aria-pressed:bg-[var(--leaf)] aria-pressed:text-white"
            onClick={() => setDepartment(i - 1)}>{name}</button>)}
        <span role="status" className="ml-auto text-sm">{count} उत्पाद</span>
      </div>
      {!count && <button className="cursor-pointer underline" onClick={() => {setQuery(""); setDepartment(-1);}}>
        कोई सामान नहीं मिला। सभी उत्पाद देखें
      </button>}
      <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
        {results.map(g => (
          <details key={g.en + term + department} open={!!term || department !== -1}
            className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
            <summary className="flex cursor-pointer items-center gap-3 p-3">
              <Image src={g.image} width={76} height={76} unoptimized alt="" className="rounded-xl"/>
              <span className="font-bold">{g.hi}<small className="block font-medium text-[var(--leaf)]">{g.en} · {g.items.length}</small></span>
              <span className="ml-auto px-2 text-xl" aria-hidden>⌄</span>
            </summary>
            {g.items.map(([hi,en]) => (
              <a key={en} target="_blank" rel="noopener noreferrer"
                href={business.whatsapp + "?text=" + encodeURIComponent(`नमस्ते साहू ट्रेडर्स, क्या ${hi} (${en}) उपलब्ध है? कृपया भाव बताएं।`)}
                className="flex items-center justify-between border-t border-[var(--line)] px-4 py-3 text-sm hover:bg-[var(--fog)]">
                <span>{hi}<small className="block text-slate-600">{en}</small></span>
                <span className="font-bold text-[var(--amber)]">पूछें ↗</span>
              </a>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}
