import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { thumbnailVariantSets } from "./thumbnail-variants-data";

function VariantCard({ set }: { set: (typeof thumbnailVariantSets)[number] }) {
  const [active, setActive] = useState(0);
  const [advancing, setAdvancing] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAdvancing(!motion.matches);
    const onChange = () => setAdvancing(!motion.matches);
    motion.addEventListener("change", onChange);
    return () => motion.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!advancing) return;
    const timer = setInterval(() => setActive((index) => (index + 1) % set.images.length), 3500);
    return () => clearInterval(timer);
  }, [advancing, set.images.length]);

  return (
    <article aria-label={`${set.title} thumbnail variants`} className="min-w-0">
      <div className="relative overflow-hidden rounded-xl border border-border bg-card">
        <img src={set.images[active]} alt={`${set.title} variant ${active + 1}`} width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-background/80 to-transparent px-1 pb-1 pt-6">
          <div role="group" aria-label={`${set.title} variants`} className="flex">
            {set.images.map((src, index) => (
              <button key={src} type="button" aria-label={`${set.title} variant ${index + 1}`} aria-pressed={active === index} onClick={() => { setActive(index); setAdvancing(false); }} className="grid h-9 w-9 place-items-center focus-visible:outline-2 focus-visible:outline-primary">
                <span className={`grid h-6 w-6 place-items-center rounded border text-[11px] font-semibold ${active === index ? "border-primary bg-primary text-primary-foreground" : "border-foreground/60 bg-background/65 text-foreground"}`}>{index + 1}</span>
              </button>
            ))}
          </div>
          <button type="button" aria-label={`${advancing ? "Pause" : "Play"} ${set.title} thumbnails`} onClick={() => setAdvancing((value) => !value)} className="grid h-9 w-9 shrink-0 place-items-center rounded bg-background/65 text-foreground focus-visible:outline-2 focus-visible:outline-primary">
            {advancing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </div>
      <h3 className="mt-2 text-sm font-medium text-muted-foreground">{set.title}</h3>
    </article>
  );
}

export function ThumbnailVariantsSection() {
  return (
    <section id="thumbnail-variants" className="scroll-mt-40 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-sm uppercase tracking-[0.2em] text-primary">Thumbnail Variants</p>
        <div className="mb-8 mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">Made to stop <span className="font-serif font-normal italic text-primary">the scroll.</span></h2>
            <p className="mt-3 text-sm text-muted-foreground">Thumbnails change automatically. Pick a number to hold a version, or pause any set.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-x-4 gap-y-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {thumbnailVariantSets.map((set) => <VariantCard key={set.title} set={set} />)}
        </div>
      </div>
    </section>
  );
}
