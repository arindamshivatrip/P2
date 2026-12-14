export type NavItem = {
  href: string;
  label: string;
};

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/experiments", label: "Experiments" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/messages", label: "Messages" },
  { href: "/contact", label: "Contact" },
  { href: "/cv", label: "CV" }
];

const jobTitle = "Creative Technologist, XR & Spatial Computing";

export const siteMeta = {
  url: "https://arindamtripathi.com",
  name: "Arindam Tripathi",
  formalName: "Arindam Shiva Tripathi",
  title: `Arindam Tripathi — ${jobTitle}`,
  jobTitle,
  description:
    "Portfolio of Arindam Tripathi, a creative technologist working in XR and spatial computing, using HCI research to test what works for people.",
  // Sitewide social-preview image, cropped to 1200x630.
  ogImage: "/images/about/capitol-og.jpg",
  ogImageAlt: "Arindam Tripathi",
  portrait: "/images/about/capitol-main-portrait.jpg",
  sameAs: [
    "https://www.linkedin.com/in/arindamtrip/",
    "https://github.com/arindamshivatrip"
  ],
  owner: "Ari"
};
