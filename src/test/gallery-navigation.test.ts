import { describe, expect, it } from "vitest";
import { nextImageIndex, swipeDirection } from "@/lib/gallery-navigation";

describe("Gallery navigation", () => {
  it("moves forward on a left swipe and backward on a right swipe", () => {
    expect(swipeDirection(-100, 10)).toBe(1);
    expect(swipeDirection(100, 10)).toBe(-1);
  });
  it("ignores taps, short movements and vertical gestures", () => {
    expect(swipeDirection(0, 0)).toBe(0);
    expect(swipeDirection(20, 0)).toBe(0);
    expect(swipeDirection(60, 100)).toBe(0);
  });
  it("wraps forward and backward at the ends of a collection", () => {
    expect(nextImageIndex(35, 1, 36)).toBe(0);
    expect(nextImageIndex(0, -1, 36)).toBe(35);
    expect(nextImageIndex(0, 1, 0)).toBe(0);
  });
});