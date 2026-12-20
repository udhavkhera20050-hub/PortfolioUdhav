import { useEffect, useRef, useState, useCallback } from "react";
import { galleries } from "./gallery-data";
import { nextImageIndex, swipeDirection } from "@/lib/gallery-navigation";

const IMG = "https://portfolio-udhav.vercel.app/asset/images/";
const work = [
  { t: "Education Thumbnails", c: "Education", d: "Eye-catching thumbnails for educational YouTube channels.", img: "EDUCATION.png" },
  { t: "Finance Thumbnails", c: "Finance", d: "High-impact thumbnails for finance and investment channels.", img: "FINANCE%20THUMBNAILS.png" },
  { t: "Website Banners", c: "Web", d: "Banners that carry your brand message clearly.", img: "website.png" },
  { t: "Social Media Posts", c: "Social", d: "Scroll-stopping creatives for brands and creators.", img: "SOCIAL%20MEDIA%20POST.png" },
];

const warmedImages = new Map<string, HTMLImageElement>();
function warmGallery(category: string) {
  for (const src of (galleries[category] ?? []).slice(0, 6)) {
    if (warmedImages.has(src)) continue;
    const image = new Image();
    image.decoding = "async";
    image.src = src;
    warmedImages.set(src, image);
  }
}

function ScrollCard({ w, i, onOpen }: { w: (typeof work)[number]; i: number; onOpen: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      setSeen(true);
      warmGallery(w.c);
      io.disconnect();
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [w.c]);

  return (
    <div
      ref={ref}
      onPointerEnter={() => warmGallery(w.c)}
      onPointerDown={() => warmGallery(w.c)}
      onFocusCapture={() => warmGallery(w.c)}
      className={`group flex h-full flex-col text-left transition duration-700 ${seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      style={{ transitionDelay: `${i * 120}ms` }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card transition duration-500 group-hover:-translate-y-2 group-hover:border-primary group-hover:shadow-glow">
        <button onClick={onOpen} aria-label={`Open ${w.t} gallery`} className="block w-full cursor-pointer">
          <img
            src={IMG + w.img}
            alt={w.t}
            loading="lazy"
            className="animate-fade-in aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-110 group-hover:brightness-75"
          />
          <span className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition duration-500 group-hover:opacity-100">
            <span className="translate-y-4 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition duration-500 group-hover:translate-y-0">Open gallery ↗</span>
          </span>
        </button>
      </div>
      <span className="mt-4 text-xs uppercase tracking-[0.2em] text-accent">0{i + 1} / {w.c}</span>
      <h3 className="mt-1 font-display text-2xl font-semibold leading-tight transition group-hover:text-primary">{w.t}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{w.d}</p>
    </div>
  );
}

function Gallery({ cat, title, onClose }: { cat: string; title: string; onClose: () => void }) {
  const imgs = galleries[cat] ?? [];
  const [idx, setIdx] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const nav = useCallback((d: number) => setIdx((i) => (i === null ? i : nextImageIndex(i, d, imgs.length))), [imgs.length]);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") (idx !== null ? setIdx(null) : onClose());
      if (idx !== null && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault();
        nav(e.key === "ArrowRight" ? 1 : -1);
      }
    };
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [idx, nav, onClose]);
  return (
    <div className="animate-gallery-open fixed inset-0 z-[100] overflow-y-auto bg-background/95 backdrop-blur-xl" role="dialog" aria-label={title}>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-background/80 px-5 py-4 backdrop-blur md:px-10">
        <h2 className="min-w-0 truncate font-display text-2xl font-semibold md:text-4xl">{title}</h2>
        <button onClick={onClose} aria-label="Close gallery" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-xl transition hover:rotate-90 hover:bg-primary hover:text-primary-foreground">✕</button>
      </div>
      <div className="columns-1 gap-5 p-5 sm:columns-2 md:p-10 lg:columns-3">
        {imgs.map((src, i) => (
          <button key={src} onClick={() => setIdx(i)} className="mb-5 block w-full overflow-hidden rounded-2xl border border-border bg-card break-inside-avoid">
            <img src={src} alt={`${title} ${i + 1}`} loading="eager" fetchPriority={i < 6 ? "high" : "auto"} decoding="async" className="w-full transition duration-500 hover:scale-105" />
          </button>
        ))}
      </div>
      {idx !== null && (
        <div className="animate-fade-in fixed inset-0 z-[110] flex touch-pan-y items-center justify-center bg-background p-4"
          onTouchStart={(e) => {
            const touch = e.touches[0];
            suppressClick.current = false;
            touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchEnd={(e) => {
            const start = touchStart.current;
            const touch = e.changedTouches[0];
            touchStart.current = null;
            if (!start || !touch) return;
            const direction = swipeDirection(touch.clientX - start.x, touch.clientY - start.y);
            if (direction) {
              suppressClick.current = true;
              nav(direction);
            }
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onClick={() => {
            if (suppressClick.current) { suppressClick.current = false; return; }
            setIdx(null);
          }}>
          <img key={idx} src={imgs[idx]} alt={`${title} ${idx + 1}`} draggable={false} className="animate-pop max-h-[85vh] max-w-full select-none rounded-xl shadow-glow" onClick={(e) => e.stopPropagation()} />
          <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); nav(-1); }} className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-card text-2xl transition hover:bg-primary hover:text-primary-foreground md:left-8">‹</button>
          <button aria-label="Next" onClick={(e) => { e.stopPropagation(); nav(1); }} className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-card text-2xl transition hover:bg-primary hover:text-primary-foreground md:right-8">›</button>
        </div>
      )}
    </div>
  );
}

export function WorkSection() {
  const [open, setOpen] = useState<number | null>(null);
  const selected = open === null ? undefined : work[open];
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-16 flex items-end justify-between gap-6">
        <h2 className="font-display text-6xl font-semibold leading-none md:text-8xl">Selected <span className="font-serif normal-case italic text-primary">work</span></h2>
        <p className="hidden max-w-xs text-muted-foreground md:block">Tap any project to open the full collection.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {work.map((w, i) => <ScrollCard key={w.t} w={w} i={i} onOpen={() => setOpen(i)} />)}
      </div>
      {selected && <Gallery cat={selected.c} title={selected.t} onClose={() => setOpen(null)} />}
    </section>
  );
}
