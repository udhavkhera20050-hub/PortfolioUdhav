import { ArrowUpRight, Eye, Play } from "lucide-react";
import { results } from "@/components/results-data";

const viewFormatter = new Intl.NumberFormat("en-US");

export function ResultsSection() {
  return (
    <section id="results" className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-primary">Results / YouTube</p>
            <h2 className="mt-3 font-display text-6xl font-semibold leading-none md:text-8xl">
              Work that <span className="font-serif font-normal italic text-primary">performed.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-muted-foreground">Thumbnails I designed, and the views those videos and Shorts earned. Explore the results on YouTube.</p>
          </div>
        </div>

        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((result) => (
            <a
              key={result.url}
              href={result.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background transition duration-500 hover:-translate-y-2 hover:border-primary hover:shadow-glow"
            >
              <div className="relative aspect-video shrink-0 overflow-hidden bg-muted">
                <img
                  src={result.thumbnail}
                  alt={result.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">{result.type}</span>
                <span className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-background/90 text-foreground backdrop-blur transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 font-display text-2xl font-semibold text-primary">
                  <Eye className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{viewFormatter.format(result.views)} <span className="text-base font-normal text-muted-foreground">views</span></span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-snug">{result.title}</h3>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">{result.description}</p>
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4 text-sm">
                  <span className="text-muted-foreground">{result.channel}</span>
                  <span className="flex shrink-0 items-center gap-1 font-medium text-foreground">Watch <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" /></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
