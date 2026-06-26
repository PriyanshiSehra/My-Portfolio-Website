/*
  HERO IMAGE SHOWCASE SLIDES
  The large circle on each hero cycles through these slots.

  Fill in for each slide:
    image   — path under /public, e.g. "/images/hero/pro-1.jpg"
              (leave "" to show a clean placeholder until you add a photo)
    title   — bold caption line near the lower edge of the circle  (leave "" to hide)
    caption — small secondary line under the title                  (leave "" to hide)

  `gradient` is just the soft fallback shown until an image is added.
  Tip: use simple filenames — no spaces or parentheses (e.g. pro-1.jpg, me-singing.jpg).
*/
export interface HeroSlide {
  id: string;
  image: string;
  title: string;
  caption: string;
  gradient: string;
}

export const proHeroSlides: HeroSlide[] = [
  {
    id: "pro-1",
    image: "/images/gallery/WhatsApp Image 2026-06-25 at 3.47.47 AM.jpeg",
    title: "",
    caption: "click",
    gradient: "from-blue-500/30 via-indigo-500/20 to-violet-500/30",
  },
  {
    id: "pro-2",
    image: "/images/gallery/download (13).jpg",
    title: "",
    caption: "",
    gradient: "from-cyan-500/30 via-blue-500/20 to-indigo-500/30",
  },
];

export const personalHeroSlides: HeroSlide[] = [
  {
    id: "per-1",
    image: "/images/gallery/WhatsApp Image 2026-06-25 at 2.35.39 AM.jpeg",
    title: "",
    caption: "click",
    gradient: "from-pink-500/30 via-rose-500/20 to-violet-500/30",
  },
  {
    id: "per-2",
    image: "/images/gallery/download (14).jpg",
    title: "",
    caption: "",
    gradient: "from-rose-500/30 via-pink-500/20 to-fuchsia-500/30",
  },
];
