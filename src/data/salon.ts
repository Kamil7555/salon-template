import type { SalonData } from "@/types/salon";

export const salon: SalonData = {
  name: "Salon Eliška",
  tagline: "Vaše vlasy, moje vášeň",
  siteUrl: "https://salon.veltio.cz",

  heroImage: {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=2400&q=80",
    alt: "Interiér kadeřnického salonu",
    width: 2400,
    height: 1600,
  },

  about: {
    bio: "Jsem Eliška a kadeřnictví je moje vášeň už přes 5 let. Po absolvování prestižní akademie v Praze jsem se vrátila do Břeclavi, abych zde otevřela salon, kde se každá klientka cítí výjimečně.\n\nSpecializuji se na barvení, balayage a svatební účesy. Pravidelně se vzdělávám na workshopech a sleduji nejnovější trendy, abych vám vždy nabídla to nejlepší.\n\nV mém salonu najdete příjemné prostředí, kvalitní produkty a individuální přístup. Každý účes tvořím s láskou a precizností.",
    image: {
      src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80",
      alt: "Eliška Dvořáková",
      width: 800,
      height: 1000,
    },
    stats: [
      { value: "5+", label: "let zkušeností" },
      { value: "1000+", label: "spokojených klientek" },
    ],
  },

  services: [
    {
      title: "Dámský střih",
      description: "Konzultace, mytí, střih, foukaná a styling. Střih přizpůsobený vašemu typu obličeje a vlasů.",
      price: "od 450 Kč",
      icon: "scissors",
    },
    {
      title: "Barvení vlasů",
      description: "Celoplošné barvení, přeliv nebo odrost. Používám prémiové barvy šetrné k vlasům.",
      price: "od 900 Kč",
      icon: "palette",
    },
    {
      title: "Balayage & Melír",
      description: "Přirozený sun-kissed efekt nebo klasický melír. Individuální návrh podle vašeho přání.",
      price: "od 1 500 Kč",
      icon: "sparkles",
    },
    {
      title: "Svatební účes",
      description: "Zkouška účesu + finální styling ve váš velký den. Možnost dojezdu na místo.",
      price: "od 2 000 Kč",
      icon: "heart",
    },
    {
      title: "Ošetření vlasů",
      description: "Keratinové ošetření, hloubková regenerace, Olaplex. Vrátí vlasům zdraví a lesk.",
      price: "od 600 Kč",
      icon: "droplets",
    },
    {
      title: "Dětský střih",
      description: "Střih pro děti do 12 let v přátelském prostředí. Trpělivý přístup zaručen.",
      price: "od 250 Kč",
      icon: "star",
    },
  ],

  gallery: [
    {
      image: {
        src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
        alt: "Balayage blond",
        width: 800,
        height: 1000,
      },
      caption: "Balayage blond",
    },
    {
      image: {
        src: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&q=80",
        alt: "Svatební účes",
        width: 800,
        height: 1000,
      },
      caption: "Svatební účes",
    },
    {
      image: {
        src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80",
        alt: "Barvení copper",
        width: 800,
        height: 800,
      },
      caption: "Barvení copper",
    },
    {
      image: {
        src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80",
        alt: "Bob střih",
        width: 800,
        height: 1000,
      },
      caption: "Bob střih",
    },
    {
      image: {
        src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80",
        alt: "Melír a střih",
        width: 800,
        height: 800,
      },
      caption: "Melír a střih",
    },
    {
      image: {
        src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&q=80",
        alt: "Interiér salonu",
        width: 800,
        height: 600,
      },
      caption: "Náš salon",
    },
  ],

  reviews: [
    {
      quote: "Eliška je úžasná! Konečně jsem našla kadeřnici, která rozumí mým vlasům. Balayage vypadá naprosto přirozeně a krásně.",
      author: "Martina K.",
      service: "Balayage",
      rating: 5,
    },
    {
      quote: "Svatební účes byl přesně takový, jaký jsem si představovala. Eliška je profesionálka a navíc moc milá. Doporučuji všem nevěstám!",
      author: "Petra N.",
      service: "Svatební účes",
      rating: 5,
    },
    {
      quote: "Chodím k Elišce už přes rok a pokaždé odcházím nadšená. Salon je krásný, příjemná atmosféra a skvělý výsledek.",
      author: "Jana S.",
      service: "Dámský střih + barvení",
      rating: 5,
    },
    {
      quote: "Moje vlasy byly po barvení u jiné kadeřnice zničené. Eliška je zachránila keratinem a teď vypadají lépe než kdy předtím.",
      author: "Lucie V.",
      service: "Ošetření vlasů",
      rating: 5,
    },
  ],

  contact: {
    phone: "+420 604 555 123",
    email: "info@saloneliska.cz",
    address: "Národních hrdinů 15, Břeclav",
    hours: [
      { days: "Po – Pá", time: "9:00 – 18:00" },
      { days: "So", time: "9:00 – 13:00" },
      { days: "Ne", time: "Zavřeno" },
    ],
    instagram: "https://instagram.com/saloneliška",
  },

  seo: {
    title: "Salon Eliška | Kadeřnictví Břeclav — střihy, barvení, balayage",
    description: "Kadeřnický salon v Břeclavi. Dámské střihy, barvení, balayage, svatební účesy. Profesionální péče o vaše vlasy v příjemném prostředí.",
  },
};
