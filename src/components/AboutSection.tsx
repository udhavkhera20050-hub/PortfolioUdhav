import { useEffect, useRef, useState } from "react";
import cutout from "@/assets/udhav-cutout.png";

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setSeen(true), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="border-t border-border">
      <div className={`mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 transition duration-700 md:grid-cols-[2fr_3fr] md:gap-16 ${seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="grain overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-glow">
            <img src={cutout} alt="Udhav Khera" className="mx-auto w-full max-w-[280px]" />
          </div>
          <span className="animate-float absolute -right-3 top-6 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow">Based in Delhi</span>
          <span className="animate-float absolute -left-3 bottom-8 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium" style={{ animationDelay: "1.2s" }}>Designing since 2024</span>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary">About me</p>
          <h2 className="mt-3 font-display text-5xl font-semibold leading-none md:text-7xl">Hi, I'm <span className="font-serif font-normal normal-case italic text-primary">Udhav Khera.</span></h2>
          <p className="mt-6 text-lg text-muted-foreground">
            I'm a graphic designer from Delhi, India with 2+ years of experience. I design YouTube thumbnails, social media posts, website banners and Fiverr gig images — and I also handle social media and LinkedIn profile optimization.
          </p>
          <a href="#contact" className="mt-8 inline-block rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground shadow-glow transition hover:scale-105">Work with me →</a>
        </div>
      </div>
    </section>
  );
}
