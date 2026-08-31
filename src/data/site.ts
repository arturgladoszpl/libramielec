export const site = {
  name: "Libra",
  fullName: "Centrum Libra",
  address: "ul. Korczaka 1A, 39-300 Mielec",
  addressNote: "wjazd od ul. Czecha",
  mapsUrl: "https://maps.app.goo.gl/y4xX9JtbimWQ763F7",
  mapsEmbedUrl: "https://www.google.com/maps?q=50.2853561,21.4431405&z=17&output=embed",
} as const;

export type Tenant = {
  name: string;
  description: string;
  floor?: string;
  phone?: string;
  phoneTel?: string;
  href?: string;
  logo?: string;
};

export const tenants: Tenant[] = [
  {
    name: "Medi3",
    description: "Położne - opieka okołoporodowa, szkoła rodzenia.",
    floor: "I piętro, gabinet nr 5",
    phone: "881 489 851",
    phoneTel: "+48881489851",
    href: "https://medi3.pl",
    logo: "/logos/medi3.png",
  },
  {
    name: "Wellbi Medical Center",
    description: "🦷 Stomatologia • 💆 Fizjoterapia • 🥗 Dietetyka • ⚕️ Leczenie otyłości • ✨ Medycyna estetyczna",
    phone: "510 823 806",
    phoneTel: "+48510823806",
  },
  {
    name: "FizjoCare - Marta Madej",
    description: "Fizjoterapia.",
    phone: "690 012 615",
    phoneTel: "+48690012615",
  },
  {
    name: "Salon Fryzjerski Marzena Pęcak",
    description: "Fryzjerstwo.",
    phone: "504 223 296",
    phoneTel: "+48504223296",
  },
  {
    name: "Univest",
    description: "Hurtownia instalacyjna.",
    phone: "17 250 61 00",
    phoneTel: "+48172506100",
  },
];
