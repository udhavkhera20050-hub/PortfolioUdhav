import { createFileRoute } from "@tanstack/react-router";
import cutout from "@/assets/udhav-cutout.png";
import avatar from "@/assets/udhav-avatar.jpg";
import { WorkSection } from "@/components/WorkSection";
import { AboutSection } from "@/components/AboutSection";
import { ResultsSection } from "@/components/ResultsSection";
import { ThumbnailVariantsSection } from "@/components/ThumbnailVariantsSection";

const IMG = "https://portfolio-udhav.vercel.app/asset/images/";
const SITE = "https://portfolio-udhav.vercel.app/";
const CONTACT = SITE + "contact.html";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Udhav Khera — Thumbnail & Social Media Designer" },
      { name: "description", content: "Delhi-based graphic designer crafting click-worthy YouTube thumbnails, social posts, banners and Fiverr gig images." },
      { property: "og:title", content: "Udhav Khera — Thumbnail & Social Media Designer" },
      { property: "og:description", content: "Click-worthy thumbnails, social posts and banners from Delhi, India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: IMG + "EDUCATION.png" },
      { name: "twitter:image", content: IMG + "EDUCATION.png" },
    ],
  }),
  component: Index,
});

const services = [
  ["YouTube Thumbnails", "Designed to win the click and grow channels."],
  ["Social Media Design", "Posts for Instagram, Facebook and beyond."],
  ["Website Banners", "Clear, on-brand hero visuals."],
  ["Fiverr Gig Images", "Gig visuals that sell your service."],
  ["Social Media Handling", "Consistent content, managed for you."],
  ["LinkedIn Optimization", "A profile that presents you professionally."],
];
const steps = [["Brief", "Share your topic, platform and any references."], ["Design", "I create the visual in Photoshop or Canva."], ["Refine", "We adjust it together based on your feedback."], ["Deliver", "You get the final file, ready to upload or post."]];

function Index() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <nav className="sticky top-0 z-50 bg-background/70 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-5">
          <a href="#top" className="h-11 w-11 overflow-hidden rounded-full bg-primary ring-2 ring-primary"><img src={avatar} alt="Udhav Khera" className="h-full w-full object-cover object-top" /></a>
          <div className="hidden justify-self-center rounded-full border border-border bg-card/60 px-6 py-3 text-sm text-muted-foreground md:flex md:gap-8">
            <a href="#work" className="hover:text-foreground">Work</a>
            <a href="#thumbnail-variants" className="hover:text-foreground">Thumbnail Variants</a>
            <a href="#results" className="hover:text-foreground">Results</a>
            <a href="#services" className="hover:text-foreground">Services</a>
            <a href="#process" className="hover:text-foreground">Process</a>
          </div>
          <div className="col-start-3 flex items-center gap-4">
            <a href="https://www.linkedin.com/in/udhav-khera-a5574b271/" target="_blank" rel="noreferrer" className="hidden text-sm text-muted-foreground hover:text-foreground sm:block">LinkedIn</a>
            <a href="#contact" className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition hover:border-primary">Let's talk</a>
          </div>
        </div>
        <div className="flex justify-center border-t border-border px-6 py-2 md:hidden">
          <a href="#thumbnail-variants" className="rounded-full border border-primary/40 bg-card px-5 py-3 text-sm font-medium text-primary">Thumbnail Variants · 1 / 2 / 3</a>
        </div>
      </nav>

      <section id="top" className="relative pt-12 md:pt-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <div className="animate-rise flex items-center gap-4 rounded-full border border-border bg-card/60 py-2 pl-2 pr-6">
            <div className="h-14 w-14 overflow-hidden rounded-full bg-primary"><img src={avatar} alt="" className="h-full w-full object-cover object-top" /></div>
            <div className="text-left">
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">Available for freelance work</span>
              <div className="mt-1 font-medium">Udhav Khera <span className="text-sm text-muted-foreground">· Delhi, India</span></div>
            </div>
          </div>
          <h1 className="animate-rise text-gradient-hero mt-10 pb-[0.2em] font-display text-4xl font-semibold leading-[1.15] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]" style={{ animationDelay: ".1s" }}>
            Professional<br />Graphic Designer
          </h1>
          <p className="animate-rise mt-6 max-w-xl text-lg text-muted-foreground" style={{ animationDelay: ".2s" }}>
            I'm a Graphic Designer based in Delhi, India, with 2+ years of experience specializing in YouTube thumbnails, social media posts, website banners, Fiverr gig images, social media handling, and LinkedIn profile optimization.
          </p>
          <div className="animate-rise mt-8 flex gap-10" style={{ animationDelay: ".25s" }}>
            {[["2+", "Years Exp"], ["50+", "Projects"], ["100%", "Client Satisfaction"]].map(([n, l]) => (
              <div key={l}><div className="font-display text-3xl font-semibold">{n}</div><div className="text-xs text-muted-foreground">{l}</div></div>
            ))}
          </div>
          <div className="animate-rise mt-10 flex flex-wrap justify-center gap-4" style={{ animationDelay: ".3s" }}>
            <a href="#work" className="rounded-full border border-border bg-card px-9 py-4 text-lg transition hover:border-foreground">View My Work</a>
            <a href="#contact" className="rounded-full bg-primary px-9 py-4 text-lg font-medium text-primary-foreground transition hover:scale-105 shadow-glow">Hire Me</a>
          </div>
        </div>
        <div className="mt-20 border-y border-border bg-primary py-4 text-primary-foreground">
          <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl font-semibold tracking-wide">
            {[...services, ...services].map(([s], i) => <span key={i}>{s} ✦</span>)}
          </div>
        </div>
      </section>

      <AboutSection />

      <WorkSection />

      <ThumbnailVariantsSection />

      <ResultsSection />

      <section id="services" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="mb-12 font-display text-6xl font-semibold leading-none md:text-8xl">What I <span className="font-serif font-normal normal-case italic text-primary">do</span></h2>
          <div className="divide-y divide-border border-y border-border">
            {services.map(([s, d], i) => (
              <div key={s} className="group grid grid-cols-[3rem_1fr] items-center gap-4 py-6 transition hover:bg-card md:grid-cols-[4rem_1fr_1fr] md:px-4">
                <span className="font-display text-muted-foreground">0{i + 1}</span>
                <h3 className="font-display text-3xl font-semibold transition group-hover:translate-x-2 group-hover:text-primary md:text-5xl">{s}</h3>
                <p className="col-start-2 text-muted-foreground md:col-start-3">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {["Adobe Photoshop", "Canva", "Thumbnail Design", "Social Media Design", "Social Media Handling", "LinkedIn Optimization", "Typography"].map((t) => (
              <span key={t} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="mb-12 font-display text-6xl font-semibold leading-none md:text-8xl">How it <span className="font-serif font-normal normal-case italic text-primary">works</span></h2>
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <div key={t} className="rounded-2xl border border-border bg-background p-6">
                <div className="font-display text-6xl text-primary">{i + 1}</div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="grain border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm uppercase tracking-[0.2em] text-primary">Get in touch</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-[1]">Let's build something <span className="font-serif font-normal italic text-primary">great.</span></h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Available for freelance projects, collaborations & full-time roles. I usually respond within 24 hours.</p>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[["Email", "udhavkhera8@gmail.com", "mailto:udhavkhera8@gmail.com"], ["Phone", "+91 9312081960", "tel:+919312081960"], ["Location", "Delhi, India · Working worldwide remotely", ""]].map(([k, v, h]) => {
              const inner = (<><span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{k}</span><span className="mt-2 block break-words font-display text-xl font-semibold transition group-hover:text-primary">{v}</span></>);
              return h ? <a key={k} href={h} className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary">{inner}</a> : <div key={k} className="rounded-2xl border border-border bg-card p-6">{inner}</div>;
            })}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Quick Turnaround", "Revisions Included", "Direct Hire"].map((t) => <span key={t} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">{t}</span>)}
          </div>
          <a href="mailto:udhavkhera8@gmail.com" className="mt-10 inline-block rounded-full bg-primary px-10 py-5 text-lg font-semibold text-primary-foreground shadow-glow transition hover:scale-105">Email me →</a>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
          <span>© 2026 Udhav Khera · Delhi, India</span>
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/in/udhav-khera-a5574b271/" className="hover:text-primary">LinkedIn</a>
            <a href="https://github.com/udhavkhera20050-hub" className="hover:text-primary">GitHub</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
