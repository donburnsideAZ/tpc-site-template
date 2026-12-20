// One place to rename and re-word the whole site.
// Start here: change these values to your product's.
export const site = {
  name: "Product",                     // short name, shown top left
  longName: "Your Product Name",       // shown in the home page banner
  tagline: "One sentence that says what your product does and who it's for.",
  url: "https://example.com",          // your live address
  status: "Coming soon",               // shown on the home and download pages
  nav: [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs/" },
    { label: "Download", href: "/download/" },
  ],
  footer: "Your name or company",
  // Home page features: three short cards under the screenshots.
  features: [
    { title: "Feature one", text: "A sentence about the first thing your product does well." },
    { title: "Feature two", text: "A sentence about the second thing your product does well." },
    { title: "Feature three", text: "A sentence about the third thing your product does well." },
  ],
  // Home page screenshots (click to enlarge). Put each file in public/images/
  // and it shows up; a missing file is simply skipped. Add or remove entries freely.
  screenshots: [
    { file: "/images/screenshot-1.png", caption: "First screen", alt: "Describe what the first screenshot shows" },
    { file: "/images/screenshot-2.png", caption: "Second screen", alt: "Describe what the second screenshot shows" },
    { file: "/images/screenshot-3.png", caption: "Third screen", alt: "Describe what the third screenshot shows" },
  ],
};
