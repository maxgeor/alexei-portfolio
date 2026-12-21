export type Lang = "en" | "fr";

export type LocalizedString = {
  en: string;
  fr: string;
};

export type WorkImageSource = {
  image: string;
  width: number;
  height: number;
};

export type Work = {
  image: string;
  width: number;
  height: number;
  /** Higher-resolution asset loaded only in the fullscreen lightbox. */
  lightbox?: WorkImageSource;
  alt: string;
  title: string;
  year: string;
  material: LocalizedString;
  size: LocalizedString;
};

export const ui = {
  works: { en: "Recent Works", fr: "Œuvres récentes" },
  exhibitionViews: { en: "Exhibition Views", fr: "Vues d'exposition" },
  press: { en: "Press", fr: "Presse" },
  about: { en: "About", fr: "À propos" },
  contact: { en: "Contact", fr: "Contact" },
  close: { en: "Close", fr: "Fermer" },
  openMenu: { en: "Open menu", fr: "Ouvrir le menu" },
  closeMenu: { en: "Close menu", fr: "Fermer le menu" },
  previousImage: { en: "Previous image", fr: "Image précédente" },
  nextImage: { en: "Next image", fr: "Image suivante" },
} as const;

export const homeImage = {
  mobile: {
    image: "/home/hero.jpg",
    width: 1400,
    height: 1867,
  },
  desktop: {
    image: "/works/IMG_2321.jpg",
    width: 3024,
    height: 4032,
  },
  alt: {
    en: "Studio view with chair — Alexei Kolakis-Landon, Montreal painter",
    fr: "Vue d'atelier avec chaise — Alexei Kolakis-Landon, peintre montréalais",
  },
} as const;

const materialCanvasInkGraphite = {
  en: "Acrylic, ink, and graphite on canvas",
  fr: "Acrylique, encre et graphite sur toile",
} as const;

const materialCanvasGraphite = {
  en: "Acrylic and graphite on canvas",
  fr: "Acrylique et graphite sur toile",
} as const;

const materialCopper = {
  en: "Acrylic on copper",
  fr: "Acrylique sur cuivre",
} as const;

const materialAcrylicCanvas = {
  en: "Acrylic on canvas",
  fr: "Acrylique sur toile",
} as const;

const materialAcrylicPaper = {
  en: "Acrylic on paper",
  fr: "Acrylique sur papier",
} as const;

const materialAcrylicGridPaper = {
  en: "Acrylic on grid paper",
  fr: "Acrylique sur papier quadrillé",
} as const;

export const recentWorks: Work[] = [
  {
    image: "/works/01.AKL.png",
    width: 1024,
    height: 678,
    alt: "Ceremony, 2026 — acrylic, ink, and graphite on canvas by Alexei Kolakis-Landon",
    title: "Ceremony",
    year: "2026",
    material: materialCanvasInkGraphite,
    size: { en: "180 × 66 inches", fr: "180 × 66 pouces" },
  },
  {
    image: "/works/04.AKL.png",
    width: 1024,
    height: 682,
    alt: "Angels, 2026 — acrylic on copper by Alexei Kolakis-Landon",
    title: "Angels",
    year: "2026",
    material: materialCopper,
    size: { en: "6 × 4 inches", fr: "6 × 4 pouces" },
  },
  {
    image: "/works/untitled-magenta-2026.jpg",
    width: 1024,
    height: 772,
    lightbox: {
      image: "/works/untitled-magenta-2026-full.jpg",
      width: 1800,
      height: 1357,
    },
    alt: "And finally the wind takes him, 2026 — acrylic, ink, and graphite on canvas by Alexei Kolakis-Landon",
    title: "And finally the wind takes him",
    year: "2026",
    material: materialCanvasInkGraphite,
    size: { en: "108 × 66 inches", fr: "108 × 66 pouces" },
  },
  {
    image: "/works/untitled-umber-paper-2026.jpg",
    width: 1024,
    height: 822,
    lightbox: {
      image: "/works/untitled-umber-paper-2026-full.jpg",
      width: 1800,
      height: 1445,
    },
    alt: "Untitled, 2026 — acrylic on paper by Alexei Kolakis-Landon",
    title: "Untitled",
    year: "2026",
    material: materialAcrylicPaper,
    size: { en: "11 × 9 inches", fr: "11 × 9 pouces" },
  },
  {
    image: "/works/untitled-plum-grid-2026.jpg",
    width: 1024,
    height: 814,
    lightbox: {
      image: "/works/untitled-plum-grid-2026-full.jpg",
      width: 1800,
      height: 1431,
    },
    alt: "Bathers, 2026 — acrylic on paper by Alexei Kolakis-Landon",
    title: "Bathers",
    year: "2026",
    material: materialAcrylicPaper,
    size: { en: "11 × 9 inches", fr: "11 × 9 pouces" },
  },
  {
    image: "/works/untitled-canvas-2026.jpg",
    width: 1024,
    height: 768,
    lightbox: {
      image: "/works/untitled-canvas-2026-full.jpg",
      width: 1800,
      height: 1350,
    },
    alt: "Untitled, 2026 — acrylic on canvas by Alexei Kolakis-Landon",
    title: "Untitled",
    year: "2026",
    material: materialAcrylicCanvas,
    size: { en: "13 × 9 inches", fr: "13 × 9 pouces" },
  },
  {
    image: "/works/IMG_2083.png",
    width: 807,
    height: 1024,
    alt: "Heel, 2026 — acrylic, ink, and graphite on canvas by Alexei Kolakis-Landon",
    title: "Heel",
    year: "2026",
    material: materialCanvasInkGraphite,
    size: { en: "66 × 84 inches", fr: "66 × 84 pouces" },
  },
  {
    image: "/works/02.AKL.png",
    width: 1024,
    height: 710,
    alt: "Bruised, 2025 — acrylic, ink, and graphite on canvas by Alexei Kolakis-Landon",
    title: "Bruised",
    year: "2025",
    material: materialCanvasInkGraphite,
    size: { en: "108 × 66 inches", fr: "108 × 66 pouces" },
  },
  {
    image: "/works/IMG_9265.png",
    width: 1024,
    height: 794,
    alt: "Wild Is The Wind, 2025 — acrylic, ink, and graphite on canvas by Alexei Kolakis-Landon",
    title: "Wild Is The Wind",
    year: "2025",
    material: materialCanvasInkGraphite,
    size: { en: "108 × 66 inches", fr: "108 × 66 pouces" },
  },
  {
    image: "/works/copper.png",
    width: 805,
    height: 1024,
    alt: "In Between, 2026 — acrylic on copper diptych by Alexei Kolakis-Landon",
    title: "In Between",
    year: "2026",
    material: materialCopper,
    size: {
      en: "Diptych, each panel 12 × 24 inches",
      fr: "Diptyque, chaque panneau 12 × 24 pouces",
    },
  },
  {
    image: "/works/untitled-2026.png",
    width: 1024,
    height: 774,
    alt: "Untitled, 2026 — acrylic on paper by Alexei Kolakis-Landon",
    title: "Untitled",
    year: "2026",
    material: { en: "Acrylic on paper", fr: "Acrylique sur papier" },
    size: { en: "12 × 9 inches", fr: "12 × 9 pouces" },
  },
  {
    image: "/works/untitled-grid-2026.png",
    width: 1024,
    height: 768,
    alt: "Untitled, 2026 — acrylic on grid paper by Alexei Kolakis-Landon",
    title: "Untitled",
    year: "2026",
    material: materialAcrylicGridPaper,
    size: { en: "11 × 8.5 inches", fr: "11 × 8.5 pouces" },
  },
  {
    image: "/works/03.AKL.png",
    width: 1024,
    height: 700,
    alt: "Tangles, 2026 — acrylic and graphite on canvas by Alexei Kolakis-Landon",
    title: "Tangles",
    year: "2026",
    material: materialCanvasGraphite,
    size: { en: "108 × 66 inches", fr: "108 × 66 pouces" },
  },
  {
    image: "/works/DSCF3867.png",
    width: 1024,
    height: 682,
    alt: "Big Red, 2025 — acrylic and graphite on canvas by Alexei Kolakis-Landon",
    title: "Big Red",
    year: "2025",
    material: materialCanvasGraphite,
    size: { en: "108 × 60 inches", fr: "108 × 60 pouces" },
  },
  {
    image: "/works/IMG_7396.jpg",
    width: 4025,
    height: 2881,
    alt: "Cantus in Memoriam, 2025 — acrylic, ink, and graphite on canvas by Alexei Kolakis-Landon",
    title: "Cantus in Memoriam",
    year: "2025",
    material: materialCanvasInkGraphite,
    size: { en: "156 × 66 inches", fr: "156 × 66 pouces" },
  },
];

export const aboutImage = {
  image: "/works/about-studio.jpg",
  width: 1024,
  height: 841,
  alt: {
    en: "Alexei Kolakis-Landon in the studio",
    fr: "Alexei Kolakis-Landon dans l'atelier",
  },
  credit: {
    en: "Photo by Andrew Willis",
    fr: "Photographie : Andrew Willis",
  },
} as const;

export const aboutCopy = {
  paragraphs: {
    en: [
      "Alexei Kolakis-Landon is an emerging Montreal-based painter, interested in painting as both a physical act and an intimate record of change. His practice is an exploration of the material qualities of paint as a means of reflecting on the body and its states of vulnerability, fragility and transformation. Working intuitively and without predetermined compositions, he embraces chance, accident, and the agency of the material itself, allowing the process of painting to guide each work as it unfolds.",
      "His paintings operate as a diaristic process through which memories, emotions, and lived experiences are translated into gesture and surface. Built through thin layers of acrylic, the works develop through bleeding, staining, dripping, and erasure, emphasizing paint's capacity to shift between control and surrender. These material transformations parallel the body's own instability and continual negotiation between presence and absence, resilience and vulnerability.",
      "Rather than arriving at fixed images, his paintings remain open and responsive. Forms emerge and dissolve, reflecting the fluid nature of memory and emotional experience. Through this ongoing process, painting becomes both a material investigation and a space where bodily and psychological experience are held in tension.",
    ],
    fr: [
      "Alexei Kolakis-Landon est un peintre émergent basé à Montréal, intéressé par la peinture comme acte physique et comme trace intime du changement. Sa pratique explore les qualités matérielles de la peinture comme moyen de réfléchir au corps et à ses états de vulnérabilité, de fragilité et de transformation. Travaillant de manière intuitive et sans compositions prédéterminées, il accueille le hasard, l'accident et l'agence de la matière elle-même, laissant le processus de peindre guider chaque œuvre au fur et à mesure qu'elle se déploie.",
      "Ses peintures fonctionnent comme un processus diaristique à travers lequel souvenirs, émotions et expériences vécues se traduisent en geste et en surface. Construites par de minces couches d'acrylique, les œuvres se développent par coulures, taches, gouttes et effacements, soulignant la capacité de la peinture à passer du contrôle à l'abandon. Ces transformations matérielles font écho à l'instabilité du corps et à sa négociation continue entre présence et absence, résilience et vulnérabilité.",
      "Plutôt que d'aboutir à des images figées, ses peintures restent ouvertes et réactives. Les formes émergent et se dissolvent, reflétant la nature fluide de la mémoire et de l'expérience émotionnelle. À travers ce processus continu, la peinture devient à la fois une investigation matérielle et un espace où l'expérience corporelle et psychologique se tient en tension.",
    ],
  },
} as const;

export const contactCopy = {
  email: "alexei.kolakis@icloud.com",
  instagram: {
    url: "https://www.instagram.com/alexeikolakislandon/",
    handle: "alexeikolakislandon",
  },
} as const;

export const exhibitionSections = [
  {
    title: {
      en: "TRUXX",
      fr: "TRUXX",
    },
    introduction: {
      en: "Group exhibition at Espace Transmission, Montréal, 2026.",
      fr: "Exposition de groupe à Espace Transmission, Montréal, 2026.",
    },
    curator: {
      en: "Curated by Dustin Ariel Segura Suarez.",
      fr: "Commissariat : Dustin Ariel Segura Suarez.",
    },
    images: [
      {
        image: "/works/exhibition-installation.jpeg",
        width: 1280,
        height: 853,
        alt: {
          en: "Installation view, TRUXX, Espace Transmission, Montréal, 2026",
          fr: "Vue d'installation, TRUXX, Espace Transmission, Montréal, 2026",
        },
        caption: {
          en: {
            before: "Installation view, ",
            emphasis: "Ceremony",
            middle: ", 2026 (top), ",
            emphasis2: "And finally the wind takes him",
            after: ", 2026 (bottom). Photo by Antoine Vogler.",
          },
          fr: {
            before: "Vue d'installation, ",
            emphasis: "Ceremony",
            middle: ", 2026 (haut), ",
            emphasis2: "Et finalement le vent l'emporte",
            after: ", 2026 (bas). Photo : Antoine Vogler.",
          },
        },
      },
      {
        image: "/works/exhibition-img-2901.jpg",
        width: 4023,
        height: 5379,
        alt: {
          en: "Installation view, TRUXX, Espace Transmission, Montréal, 2026",
          fr: "Vue d'installation, TRUXX, Espace Transmission, Montréal, 2026",
        },
        caption: {
          en: {
            before: "Installation view, ",
            emphasis: "Ceremony",
            middle: ", 2026 (top), ",
            emphasis2: "And finally the wind takes him",
            after: ", 2026 (bottom). Photo by Antoine Vogler.",
          },
          fr: {
            before: "Vue d'installation, ",
            emphasis: "Ceremony",
            middle: ", 2026 (haut), ",
            emphasis2: "Et finalement le vent l'emporte",
            after: ", 2026 (bas). Photo : Antoine Vogler.",
          },
        },
      },
    ],
  },
  {
    title: {
      en: "Ceremony",
      fr: "Ceremony",
    },
    introduction: {
      en: "Duo exhibition with Tomas Dessureault. Montreal, 2026.",
      fr: "Exposition duo avec Tomas Dessureault. Montréal, 2026.",
    },
    images: [
      {
        image: "/works/exhibition.jpg",
        width: 1024,
        height: 682,
        alt: {
          en: "Partial exhibition view of Ceremony, 2026 — duo exhibition with Tomas Dessureault, Montreal",
          fr: "Vue partielle de l'exposition Ceremony, 2026 — exposition duo avec Tomas Dessureault, Montréal",
        },
        caption: {
          en: {
            before: "Partial exhibition view, ",
            emphasis: "Bruised",
            after: ", 2025.",
          },
          fr: {
            before: "Vue partielle de l'exposition ",
            emphasis: "Bruised",
            after: ", 2025.",
          },
        },
      },
    ],
  },
] as const;

export type PressQuoteItem = {
  type: "quote";
  intro: {
    en: { before: string; emphasis: string; after: string };
    fr: { before: string; emphasis: string; after: string };
  };
  quoteEn: string;
  quoteFr: string;
  quoteSwitcher?: boolean;
  url?: string;
  title?: string;
  publication?: string;
  author?: string;
  datePublished?: string;
};

export type PressLinkItem = {
  type: "link";
  image: string;
  width: number;
  height: number;
  alt: LocalizedString;
  publication: string;
  author: string;
  title: LocalizedString;
  url: string;
  datePublished: string;
};

export type PressItem = PressQuoteItem | PressLinkItem;

export const pressItems: PressItem[] = [
  {
    type: "quote",
    intro: {
      en: {
        before: "",
        emphasis: "State of the Art: Montreal’s creative scenes in review",
        after: "",
      },
      fr: {
        before: "",
        emphasis: "State of the Art: Montreal’s creative scenes in review",
        after: "",
      },
    },
    quoteEn:
      "Scrappy to a fault, the visual artists Tomas Dessureault and Alexei Kolakis-Landon, independent of any gallery support, mounted bar none the most exciting and of-the-moment vernissage of 2026. Held at a disused and labyrinthine loft space at 6595 St. Urbain on 4 June, this pair managed to manifest a kind of living Backrooms vibe in which paintings played the title roles. The complimentary visceral subject matter of these young artists’ works, and their tandem non-stop work ethic, make Dessureault and Kolakis-Landon the artists to watch in 2027.",
    quoteFr:
      "Sans compromis jusqu’à l’excès, les artistes visuels Tomas Dessureault et Alexei Kolakis-Landon, sans le soutien d’aucune galerie, ont monté sans conteste le vernissage le plus excitant et le plus actuel de 2026. Présenté dans un loft désaffecté et labyrinthique au 6595, rue Saint-Urbain le 4 juin, ce duo a réussi à manifester une sorte d’ambiance Backrooms vivante dans laquelle les peintures jouaient les rôles principaux. Les sujets viscéraux complémentaires des œuvres de ces jeunes artistes, et leur éthique de travail tandem sans relâche, font de Dessureault et Kolakis-Landon les artistes à suivre en 2027.",
    quoteSwitcher: false,
    url: "https://nichemtl.com/2026/12/20/state-of-the-art-montreals-creative-scenes-in-review/",
    publication: "NicheMTL",
    author: "Ryan Alexander Diduck",
    datePublished: "2026-12-20",
  },
  {
    type: "link",
    image: "/press/niche-there-will-be-blood.jpg",
    width: 1200,
    height: 1200,
    alt: {
      en: "Studio view — Alexei Kolakis-Landon, photographed for Niche MTL",
      fr: "Vue d'atelier — Alexei Kolakis-Landon, photographié pour Niche MTL",
    },
    publication: "NicheMTL",
    author: "Ryan Alexander Diduck",
    title: {
      en: "There Will Be Blood: in conversation with Alexei Kolakis-Landon",
      fr: "There Will Be Blood : entretien avec Alexei Kolakis-Landon",
    },
    url: "https://nichemtl.com/2026/10/11/there-will-be-blood-in-conversation-with-alexei-kolakis-landon/",
    datePublished: "2026-10-11",
  },
  {
    type: "quote",
    title: "Ceremony",
    intro: {
      en: {
        before: "From the accompanying text for ",
        emphasis: "Ceremony",
        after:
          ", a duo exhibition with Tomas Dessureault, by Thomas Antoine-Girard:",
      },
      fr: {
        before: "Texte d'accompagnement de ",
        emphasis: "Ceremony",
        after:
          ", une exposition duo avec Tomas Dessureault, par Thomas Antoine-Girard:",
      },
    },
    quoteEn: `Ceremony presents recent work by the Montreal painters Alexei Kolakis-Landon and Tomas Dessureault, who have chosen abstraction as a means of expression, inquiry, and sensory experience. Despite the singularity of their respective practices, both artists view painting as a deeply physical and existential space, where gesture, matter, and colour become vectors of an intensity that cannot be reduced to the image alone—one that carries a lived aesthetic experience.

In Alexei Kolakis-Landon’s work, painting is built around a material and process-based understanding of the medium. The subject of the work is not representation, but painting itself: its drips, its density, its erasures, its direct relationship to the body and to time. Nourished by an intuitive and almost ceremonial approach to the act of painting, his practice moves between the spontaneity of gesture, visual suspension, and psychological tension. Surfaces become traces of a process in which matter acts as an extension of human experience, while organic tones close to flesh or blood take part in a tension between the body and pictorial matter.

Tomas Dessureault’s practice, for its part, takes shape in an existential relationship to creation, understood as a vital necessity as much as a territory of freedom. Through large abstract fields, visceral colours, and compositions crossed by a constant tension between control and abandon, he seeks to translate psychic, emotional, and symbolic states linked to the contemporary human condition. A conscious heir to the Quebec automatists and certain traditions of Canadian modernist landscape, his work reactivates these influences in a sensibility marked by inner crises, perceptual fragmentation, and the search for a radical authenticity.

Brought together under the title Ceremony, the body of work approaches painting as a contemporary form of ritual—a space where gesture, matter, and consciousness still participate in an embodied aesthetic experience. The exhibition is concerned with what painting makes possible today: slowing the gaze, producing a presence, and reintroducing a physical and sensory relationship to the image in a world saturated with visual flows. If artistic modernity displaced the traditional forms of the sacred, it never entirely abandoned ceremony; it transformed it into aesthetic experience, performative gesture, and a site of collective projection. Between interiority, sensitive consciousness, and the materiality of gesture, Ceremony thus offers a reflection on the persistence of ritual in contemporary art and on painting’s capacity to remain a site of direct human experience.`,
    quoteFr: `Ceremony présente les œuvres récentes des peintres montréalais Alexei Kolakis-Landon et Tomas Dessureault, qui ont choisi l’abstraction comme moyen d’expression, de recherche et d’expérience sensible. Malgré la singularité de leurs pratiques respectives, les deux artistes envisagent la peinture comme un espace profondément physique et existentiel, où le geste, la matière et la couleur deviennent les vecteurs d’une intensité irréductible à l’image seule, porteuse d’une expérience esthétique vécue.

Chez Alexei Kolakis-Landon, la peinture se construit autour d’une compréhension matérielle et processuelle du médium. Le sujet de l’œuvre n’est pas la représentation, mais la peinture elle-même : ses coulures, sa densité, ses effacements, son rapport direct au corps et au temps. Nourrie par une approche intuitive et presque cérémonielle de l’acte de peindre, sa pratique oscille entre spontanéité du geste, suspension visuelle et tension psychologique. Les surfaces deviennent ainsi les traces d’un processus dans lequel la matière agit comme prolongement de l’expérience humaine, tandis que des tonalités organiques proches de la chair ou du sang participent à une mise en tension du corps et de la matière picturale.

La pratique de Tomas Dessureault prend quant à elle forme dans une relation existentielle à la création, envisagée comme nécessité vitale autant que comme territoire de liberté. À travers de grands champs abstraits, des couleurs viscérales et des compositions traversées par une tension constante entre contrôle et abandon, il cherche à traduire des états psychiques, émotionnels et symboliques liés à la condition humaine contemporaine. Héritier conscient des automatistes québécois et de certaines traditions du paysage moderniste canadien, son travail réactive ces influences dans une sensibilité marquée par les crises intérieures, la fragmentation perceptive et la recherche d’une authenticité radicale.

Réunies sous le titre Ceremony, le corpus d’œuvres aborde la peinture comme une forme contemporaine de rituel — un espace où geste, matière et conscience participent encore d’une expérience esthétique incarnée. L’exposition s’intéresse à ce que la peinture permet aujourd’hui : ralentir le regard, produire une présence et réintroduire une relation physique et sensible à l’image dans un monde saturé de flux visuels. Si la modernité artistique a déplacé les formes traditionnelles du sacré, elle n’a jamais entièrement abandonné la cérémonie ; elle l’a transformée en expérience esthétique, en geste performatif et en lieu de projection collective. Entre intériorité, conscience sensible et matérialité du geste, Ceremony propose ainsi une réflexion sur la persistance du rituel dans l’art contemporain et sur la capacité de la peinture à demeurer un lieu d’expérience humaine directe.`,
  },
];

export function t(copy: LocalizedString, lang: Lang) {
  return copy[lang];
}
