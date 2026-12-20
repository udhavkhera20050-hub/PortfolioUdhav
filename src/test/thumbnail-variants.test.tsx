import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThumbnailVariantsSection } from "@/components/ThumbnailVariantsSection";
import { thumbnailVariantSets } from "@/components/thumbnail-variants-data";

describe("Thumbnail variant selection", () => {
  afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

  it("automatically cycles and wraps through numbered images", () => {
    vi.useFakeTimers();
    render(<ThumbnailVariantsSection />);
    act(() => { vi.advanceTimersByTime(3500); });
    expect(screen.getByRole("img", { name: "Education variant 2" })).toHaveAttribute("src", thumbnailVariantSets[0]!.images[1]);
    act(() => { vi.advanceTimersByTime(7000); });
    expect(screen.getByRole("img", { name: "Education variant 1" })).toHaveAttribute("src", thumbnailVariantSets[0]!.images[0]);
  });

  it("pauses and resumes one card without stopping others", () => {
    vi.useFakeTimers();
    render(<ThumbnailVariantsSection />);
    fireEvent.click(screen.getByRole("button", { name: "Pause Education thumbnails" }));
    act(() => { vi.advanceTimersByTime(3500); });
    expect(screen.getByRole("img", { name: "Education variant 1" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Finance variant 2" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play Education thumbnails" }));
    act(() => { vi.advanceTimersByTime(3500); });
    expect(screen.getByRole("img", { name: "Education variant 2" })).toBeInTheDocument();
  });

  it("excludes images from the website-banner collection", async () => {
    const { galleries } = await import("@/components/gallery-data");
    const banners = new Set(galleries["Web"]);
    expect(thumbnailVariantSets.flatMap((set) => set.images).some((src) => banners.has(src))).toBe(false);
  });

  it("starts paused for visitors who prefer reduced motion", () => {
    vi.useFakeTimers();
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({ ...original(query), matches: true }));
    render(<ThumbnailVariantsSection />);
    expect(screen.getByRole("button", { name: "Play Education thumbnails" })).toBeEnabled();
    act(() => { vi.advanceTimersByTime(7000); });
    expect(screen.getByRole("img", { name: "Education variant 1" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play Education thumbnails" }));
    act(() => { vi.advanceTimersByTime(3500); });
    expect(screen.getByRole("img", { name: "Education variant 2" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Finance variant 1" })).toBeInTheDocument();
  });
  it("shows the numbered selection and leaves other thumbnail sets unchanged", () => {
    vi.useFakeTimers();
    render(<ThumbnailVariantsSection />);
    const education = screen.getByRole("article", { name: "Education thumbnail variants" });
    const button = within(education).getByRole("button", { name: "Education variant 3" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(within(education).getByRole("img", { name: "Education variant 3" })).toHaveAttribute("src", thumbnailVariantSets[0]!.images[2]);
    expect(screen.getByRole("button", { name: "Finance variant 1" })).toHaveAttribute("aria-pressed", "true");
    act(() => { vi.advanceTimersByTime(3500); });
    expect(within(education).getByRole("img", { name: "Education variant 3" })).toHaveAttribute("src", thumbnailVariantSets[0]!.images[2]);
    fireEvent.click(within(education).getByRole("button", { name: "Education variant 1" }));
    expect(within(education).getByRole("img", { name: "Education variant 1" })).toHaveAttribute("src", thumbnailVariantSets[0]!.images[0]);
  });
});