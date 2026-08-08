import heroImg from "@/assets/hero.jpg";
import aboutImg from "@/assets/about.jpg";
import abstractImg from "@/assets/abstract.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";

export const IMAGES = {
  hero: heroImg,
  about: aboutImg,
  abstract: abstractImg,
  "work-1": work1,
  "work-2": work2,
  "work-3": work3,
};

export function projectImage(key: string): string {
  return (IMAGES as Record<string, string>)[key] ?? abstractImg;
}

export { heroImg, aboutImg, abstractImg, work1, work2, work3 };
