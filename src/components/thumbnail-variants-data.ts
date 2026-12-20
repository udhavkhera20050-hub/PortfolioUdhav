import { galleries } from "./gallery-data";

// Sample sets from existing work. Replace each images list with the actual
// versions of one thumbnail when the owner supplies their grouped variants.
export const thumbnailVariantSets = [
  { title: "Education", images: galleries["Education"]!.slice(0, 3) },
  { title: "Finance", images: galleries["Finance"]!.slice(3, 6) },
  { title: "English Learning", images: galleries["Education"]!.slice(21, 24) },
  { title: "Computer Courses", images: galleries["Education"]!.slice(12, 15) },
  { title: "Stock Market", images: galleries["Finance"]!.slice(0, 3) },
  { title: "English Stories", images: galleries["Education"]!.slice(4, 7) },
  { title: "Office Tutorials", images: [galleries["Education"]![8]!, galleries["Education"]![28]!, galleries["Education"]![29]!] },
  { title: "Finance Lessons", images: galleries["Finance"]!.slice(6, 9) },
  { title: "English Cinema", images: galleries["Education"]!.slice(24, 27) },
  { title: "Learning Series", images: galleries["Education"]!.slice(30, 33) },
];