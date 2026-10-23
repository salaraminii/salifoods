export type Lang = 'en' | 'sv';
export const brand = 'Sali Foods';
export {origin, preview} from './site-config';
export const contact = {email:'info@salifoods.com',phone:'+46 70 747 85 62',phoneHref:'+46707478562',whatsappHref:'https://wa.me/46707478562'};
export const t = (lang: Lang, en: string, sv: string) => lang === 'sv' ? sv : en;
export const isLang = (value: string): value is Lang => value === 'en' || value === 'sv';
export const local = (lang: Lang, pair: readonly [string,string]) => pair[lang === 'en' ? 0 : 1];
export type CategoryId = 'signature-range' | 'orchard-fruit' | 'orchard-citrus' | 'strawberry-selection' | 'stone-fruit-coconut' | 'fig-patterns' | 'dates';
export const categories: {id:CategoryId; name:[string,string]; desc:[string,string]; detail:[string,string]; image:string; uses:[string,string]}[] = [
 {
  "id": "signature-range",
  "name": [
   "The signature range",
   "Signatursortimentet"
  ],
  "desc": [
   "Mango, fig, banana and peach.",
   "Mango, fikon, banan och persika."
  ],
  "detail": [
   "Mango, fig, banana and peach. Explore the formats from our wholesale catalogue. Enquire about availability, samples, quantities and packaging.",
   "Mango, fikon, banan och persika. Utforska formerna i vår grossistkatalog. Fråga om tillgänglighet, prov, mängder och förpackning."
  ],
  "image": "dried-banana",
  "uses": [
   "Wholesale selection · Samples · Packaging on request",
   "Grossistsortiment · Prov · Förpackning på begäran"
  ]
 },
 {
  "id": "orchard-fruit",
  "name": [
   "Orchard fruit",
   "Frukt från fruktträd"
  ],
  "desc": [
   "Pear and apple selections, including beetroot-colored apple.",
   "Ett urval av päron och äpplen, inklusive rödbetsfärgat äpple."
  ],
  "detail": [
   "Pear and apple selections, including beetroot-colored apple. Explore the formats from our wholesale catalogue. Enquire about availability, samples, quantities and packaging.",
   "Ett urval av päron och äpplen, inklusive rödbetsfärgat äpple. Utforska formerna i vår grossistkatalog. Fråga om tillgänglighet, prov, mängder och förpackning."
  ],
  "image": "dried-pear-brown-rim",
  "uses": [
   "Wholesale selection · Samples · Packaging on request",
   "Grossistsortiment · Prov · Förpackning på begäran"
  ]
 },
 {
  "id": "orchard-citrus",
  "name": [
   "Orchard & citrus",
   "Frukt & citrus"
  ],
  "desc": [
   "Persimmon, orange and mandarin.",
   "Persimon, apelsin och mandarin."
  ],
  "detail": [
   "Persimmon, orange and mandarin. Explore the formats from our wholesale catalogue. Enquire about availability, samples, quantities and packaging.",
   "Persimon, apelsin och mandarin. Utforska formerna i vår grossistkatalog. Fråga om tillgänglighet, prov, mängder och förpackning."
  ],
  "image": "dried-orange",
  "uses": [
   "Wholesale selection · Samples · Packaging on request",
   "Grossistsortiment · Prov · Förpackning på begäran"
  ]
 },
 {
  "id": "strawberry-selection",
  "name": [
   "Strawberry selection",
   "Jordgubbssortimentet"
  ],
  "desc": [
   "Three distinct strawberry formats.",
   "Tre olika former av jordgubbar."
  ],
  "detail": [
   "Three distinct strawberry formats. Explore the formats from our wholesale catalogue. Enquire about availability, samples, quantities and packaging.",
   "Tre olika former av jordgubbar. Utforska formerna i vår grossistkatalog. Fråga om tillgänglighet, prov, mängder och förpackning."
  ],
  "image": "freeze-dried-strawberry",
  "uses": [
   "Wholesale selection · Samples · Packaging on request",
   "Grossistsortiment · Prov · Förpackning på begäran"
  ]
 },
 {
  "id": "stone-fruit-coconut",
  "name": [
   "Stone fruit & coconut",
   "Stenfrukt & kokos"
  ],
  "desc": [
   "Nectarine, plum and coconut rings.",
   "Nektarin, plommon och kokosringar."
  ],
  "detail": [
   "Nectarine, plum and coconut rings. Explore the formats from our wholesale catalogue. Enquire about availability, samples, quantities and packaging.",
   "Nektarin, plommon och kokosringar. Utforska formerna i vår grossistkatalog. Fråga om tillgänglighet, prov, mängder och förpackning."
  ],
  "image": "dried-coconut-rings",
  "uses": [
   "Wholesale selection · Samples · Packaging on request",
   "Grossistsortiment · Prov · Förpackning på begäran"
  ]
 },
 {
  "id": "fig-patterns",
  "name": [
   "Fig patterns",
   "Fikonformer"
  ],
  "desc": [
   "Three distinctive open-cut presentations.",
   "Tre olika öppna skärningar."
  ],
  "detail": [
   "Three distinctive open-cut presentations. Explore the formats from our wholesale catalogue. Enquire about availability, samples, quantities and packaging.",
   "Tre olika öppna skärningar. Utforska formerna i vår grossistkatalog. Fråga om tillgänglighet, prov, mängder och förpackning."
  ],
  "image": "dried-fig-flower-cut",
  "uses": [
   "Wholesale selection · Samples · Packaging on request",
   "Grossistsortiment · Prov · Förpackning på begäran"
  ]
 },
 {
  "id": "dates",
  "name": [
   "Iranian dates",
   "Iranska dadlar"
  ],
  "desc": [
   "Piarom and Mazafati Bam — two Iranian date varieties.",
   "Piarom och Mazafati Bam — två iranska dadelsorter."
  ],
  "detail": [
   "Explore our Piarom and Mazafati Bam dates from Iran. Discuss your preferred variety, grade, quantity and packaging with us.",
   "Utforska våra Piarom- och Mazafati Bam-dadlar från Iran. Diskutera önskad sort, kvalitet, mängd och förpackning med oss."
  ],
  "image": "piarom-dates",
  "uses": [
   "Retail · Snacking · Food production",
   "Detaljhandel · Snacks · Livsmedelsproduktion"
  ]
 }
];
export type Product = {id:string;category:CategoryId;number:number;name:[string,string];description:[string,string];form:[string,string];use:[string,string];imageKind:'catalogue'|'illustrative'|'reference'|'generated';photoWidth?:number;photoHeight?:number;checks:[string,string][]};
export const products:Product[] = [
 {
  "id": "dried-banana",
  "category": "signature-range",
  "number": 1,
  "name": [
   "Dried banana",
   "Torkad banan"
  ],
  "description": [
   "Dried banana, presented in our wholesale catalogue as pakistan | dried halves. Contact us for availability, a product sample and packaging options.",
   "Torkad banan, presenterat i vår grossistkatalog som pakistan | torkade halvor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Pakistan | Dried halves",
   "Pakistan | Torkade halvor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-mango",
  "category": "signature-range",
  "number": 2,
  "name": [
   "Dried mango",
   "Torkad mango"
  ],
  "description": [
   "Dried mango, presented in our wholesale catalogue as ghalam cut | slices. Contact us for availability, a product sample and packaging options.",
   "Torkad mango, presenterat i vår grossistkatalog som ghalam-skärning | skivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Ghalam cut | Slices",
   "Ghalam-skärning | Skivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "illustrative",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "sliced-figs",
  "category": "signature-range",
  "number": 3,
  "name": [
   "Sliced dried fig",
   "Skivade torkade fikon"
  ],
  "description": [
   "Sliced dried fig, presented in our wholesale catalogue as cross-cut slices. Contact us for availability, a product sample and packaging options.",
   "Skivade torkade fikon, presenterat i vår grossistkatalog som tvärskurna skivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-peach",
  "category": "signature-range",
  "number": 4,
  "name": [
   "Dried peach",
   "Torkad persika"
  ],
  "description": [
   "Dried peach, presented in our wholesale catalogue as ring slices. Contact us for availability, a product sample and packaging options.",
   "Torkad persika, presenterat i vår grossistkatalog som ringskivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-pear",
  "category": "orchard-fruit",
  "number": 5,
  "name": [
   "Dried pear — golden rim",
   "Torkat päron — gyllene kant"
  ],
  "description": [
   "Dried pear — golden rim, presented in our wholesale catalogue as golden-rim slices. Contact us for availability, a product sample and packaging options.",
   "Torkat päron — gyllene kant, presenterat i vår grossistkatalog som skivor med gyllene kant. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Golden-rim slices",
   "Skivor med gyllene kant"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-pear-brown-rim",
  "category": "orchard-fruit",
  "number": 6,
  "name": [
   "Dried pear — brown rim",
   "Torkat päron — brun kant"
  ],
  "description": [
   "Dried pear — brown rim, presented in our wholesale catalogue as brown-rim slices. Contact us for availability, a product sample and packaging options.",
   "Torkat päron — brun kant, presenterat i vår grossistkatalog som skivor med brun kant. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Brown-rim slices",
   "Skivor med brun kant"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "peeled-dried-apple",
  "category": "orchard-fruit",
  "number": 7,
  "name": [
   "Peeled dried apple",
   "Skalat torkat äpple"
  ],
  "description": [
   "Peeled dried apple, presented in our wholesale catalogue as ring slices. Contact us for availability, a product sample and packaging options.",
   "Skalat torkat äpple, presenterat i vår grossistkatalog som ringskivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-apple-with-peel",
  "category": "orchard-fruit",
  "number": 8,
  "name": [
   "Dried apple with peel",
   "Torkat äpple med skal"
  ],
  "description": [
   "Dried apple with peel, presented in our wholesale catalogue as ring slices. Contact us for availability, a product sample and packaging options.",
   "Torkat äpple med skal, presenterat i vår grossistkatalog som ringskivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "beetroot-colored-apple",
  "category": "orchard-fruit",
  "number": 9,
  "name": [
   "Beetroot-colored apple",
   "Rödbetsfärgat äpple"
  ],
  "description": [
   "Beetroot-colored apple, presented in our wholesale catalogue as unpeeled ring slices. Contact us for availability, a product sample and packaging options.",
   "Rödbetsfärgat äpple, presenterat i vår grossistkatalog som ringskivor med skal. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Unpeeled ring slices",
   "Ringskivor med skal"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-persimmon",
  "category": "orchard-citrus",
  "number": 10,
  "name": [
   "Dried persimmon",
   "Torkad persimon"
  ],
  "description": [
   "Dried persimmon, presented in our wholesale catalogue as cross-cut slices. Contact us for availability, a product sample and packaging options.",
   "Torkad persimon, presenterat i vår grossistkatalog som tvärskurna skivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-orange",
  "category": "orchard-citrus",
  "number": 11,
  "name": [
   "Dried orange",
   "Torkad apelsin"
  ],
  "description": [
   "Dried orange, presented in our wholesale catalogue as cross-cut slices. Contact us for availability, a product sample and packaging options.",
   "Torkad apelsin, presenterat i vår grossistkatalog som tvärskurna skivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-mandarin",
  "category": "orchard-citrus",
  "number": 12,
  "name": [
   "Dried mandarin",
   "Torkad mandarin"
  ],
  "description": [
   "Dried mandarin, presented in our wholesale catalogue as cross-cut slices. Contact us for availability, a product sample and packaging options.",
   "Torkad mandarin, presenterat i vår grossistkatalog som tvärskurna skivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-strawberry",
  "category": "strawberry-selection",
  "number": 13,
  "name": [
   "Dried strawberry",
   "Torkade jordgubbar"
  ],
  "description": [
   "Dried strawberry, presented in our wholesale catalogue as sliced. Contact us for availability, a product sample and packaging options.",
   "Torkade jordgubbar, presenterat i vår grossistkatalog som skivade. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Sliced",
   "Skivade"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "gummy-strawberry",
  "category": "strawberry-selection",
  "number": 14,
  "name": [
   "Gummy strawberry",
   "Jordgubbar — gummy"
  ],
  "description": [
   "Gummy strawberry, presented in our wholesale catalogue as small-cut pieces. Contact us for availability, a product sample and packaging options.",
   "Jordgubbar — gummy, presenterat i vår grossistkatalog som små bitar. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Small-cut pieces",
   "Små bitar"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "freeze-dried-strawberry",
  "category": "strawberry-selection",
  "number": 15,
  "name": [
   "Freeze-dried strawberry",
   "Frystorkade jordgubbar"
  ],
  "description": [
   "Freeze-dried strawberry, presented in our wholesale catalogue as whole fruit. Contact us for availability, a product sample and packaging options.",
   "Frystorkade jordgubbar, presenterat i vår grossistkatalog som hela bär. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Whole fruit",
   "Hela bär"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-nectarine",
  "category": "stone-fruit-coconut",
  "number": 16,
  "name": [
   "Dried nectarine",
   "Torkad nektarin"
  ],
  "description": [
   "Dried nectarine, presented in our wholesale catalogue as ring slices. Contact us for availability, a product sample and packaging options.",
   "Torkad nektarin, presenterat i vår grossistkatalog som ringskivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-plum",
  "category": "stone-fruit-coconut",
  "number": 17,
  "name": [
   "Dried plum",
   "Torkat plommon"
  ],
  "description": [
   "Dried plum, presented in our wholesale catalogue as ring slices. Contact us for availability, a product sample and packaging options.",
   "Torkat plommon, presenterat i vår grossistkatalog som ringskivor. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-coconut-rings",
  "category": "stone-fruit-coconut",
  "number": 18,
  "name": [
   "Dried coconut rings",
   "Torkade kokosringar"
  ],
  "description": [
   "Dried coconut rings, presented in our wholesale catalogue as skin-on slices. Contact us for availability, a product sample and packaging options.",
   "Torkade kokosringar, presenterat i vår grossistkatalog som skivor med brunt skal. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Skin-on slices",
   "Skivor med brunt skal"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-fig-flower-cut",
  "category": "fig-patterns",
  "number": 19,
  "name": [
   "Dried fig — flower cut",
   "Torkade fikon — blomform"
  ],
  "description": [
   "Dried fig — flower cut, presented in our wholesale catalogue as open flower pattern. Contact us for availability, a product sample and packaging options.",
   "Torkade fikon — blomform, presenterat i vår grossistkatalog som öppet blommönster. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Open flower pattern",
   "Öppet blommönster"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-fig-star-cut",
  "category": "fig-patterns",
  "number": 20,
  "name": [
   "Dried fig — star cut",
   "Torkade fikon — stjärnform"
  ],
  "description": [
   "Dried fig — star cut, presented in our wholesale catalogue as multi-point star pattern. Contact us for availability, a product sample and packaging options.",
   "Torkade fikon — stjärnform, presenterat i vår grossistkatalog som fleruddigt stjärnmönster. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Multi-point star pattern",
   "Fleruddigt stjärnmönster"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "dried-fig-blossom-cut",
  "category": "fig-patterns",
  "number": 21,
  "name": [
   "Dried fig — blossom cut",
   "Torkade fikon — utslagen blomma"
  ],
  "description": [
   "Dried fig — blossom cut, presented in our wholesale catalogue as open blossom pattern. Contact us for availability, a product sample and packaging options.",
   "Torkade fikon — utslagen blomma, presenterat i vår grossistkatalog som öppet utslaget blommönster. Kontakta oss om tillgänglighet, produktprov och förpackning."
  ],
  "form": [
   "Open blossom pattern",
   "Öppet utslaget blommönster"
  ],
  "use": [
   "Discuss your intended use with us",
   "Diskutera ditt användningsområde med oss"
  ],
  "imageKind": "catalogue",
  "checks": [
   [
    "Format, cut and sample appearance",
    "Form, skärning och utseende på prov"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ]
 },
 {
  "id": "piarom-dates",
  "photoWidth": 1254,
  "photoHeight": 1254,
  "category": "dates",
  "number": 34,
  "name": [
   "Piarom dates",
   "Piarom-dadlar"
  ],
  "description": [
   "Whole Piarom dates from Iran for retail, snacking and food production. Contact us to discuss your preferred grade, quantity and packaging.",
   "Hela Piarom-dadlar från Iran för detaljhandel, snacks och livsmedelsproduktion. Kontakta oss för att diskutera önskad kvalitet, mängd och förpackning."
  ],
  "form": [
   "Whole dates — grade and pack size to confirm",
   "Hela dadlar — kvalitet och förpackningsstorlek bekräftas"
  ],
  "use": [
   "Retail packs, snack selections, bakery and food production",
   "Konsumentförpackningar, snacks, bageri och livsmedelsproduktion"
  ],
  "imageKind": "generated",
  "checks": [
   [
    "Variety, grade, size and current availability",
    "Sort, kvalitet, storlek och aktuell tillgänglighet"
   ],
   [
    "Ingredients, moisture, storage and shelf life for the supplied batch",
    "Ingredienser, fukthalt, lagring och hållbarhet för det levererade partiet"
   ],
   [
    "Packaging, order quantity, samples and delivery",
    "Förpackning, beställningsmängd, prov och leverans"
   ]
  ]
 },
 {
  "id": "mazafati-bam-dates",
  "photoWidth": 1254,
  "photoHeight": 1254,
  "category": "dates",
  "number": 35,
  "name": [
   "Mazafati Bam dates",
   "Mazafati Bam-dadlar"
  ],
  "description": [
   "Whole Mazafati Bam dates from Iran for retail, snacking and food production. Contact us to discuss your preferred grade, quantity and packaging.",
   "Hela Mazafati Bam-dadlar från Iran för detaljhandel, snacks och livsmedelsproduktion. Kontakta oss för att diskutera önskad kvalitet, mängd och förpackning."
  ],
  "form": [
   "Whole dates — grade and pack size to confirm",
   "Hela dadlar — kvalitet och förpackningsstorlek bekräftas"
  ],
  "use": [
   "Retail packs, snack selections, bakery and food production",
   "Konsumentförpackningar, snacks, bageri och livsmedelsproduktion"
  ],
  "imageKind": "generated",
  "checks": [
   [
    "Variety, grade, size and current availability",
    "Sort, kvalitet, storlek och aktuell tillgänglighet"
   ],
   [
    "Ingredients, moisture, storage and shelf life for the supplied batch",
    "Ingredienser, fukthalt, lagring och hållbarhet för det levererade partiet"
   ],
   [
    "Packaging, order quantity, samples and delivery",
    "Förpackning, beställningsmängd, prov och leverans"
   ]
  ]
 }
];
export const cat=(id:CategoryId)=>categories.find(c=>c.id===id)!;
export const productImagePath=(p:Product,width:number)=>p.category==='dates'?`/assets/dates/${p.id}-${width}.webp`:`/assets/bowls/${p.id}-${width}.webp`;
export const productDetailImagePath=(p:Product)=>p.category==='dates'?`/assets/dates/${p.id}-detail.webp`:`/assets/bowls/${p.id}-detail.webp`;
export const productOriginalImagePath=(p:Product,width:number)=>p.category==='dates'?productImagePath(p,width):`/assets/catalogue/${p.id}-${width}.webp`;
export const productPhotoNote=(lang:Lang,p:Product)=>p.imageKind==='generated'?t(lang,'Illustrative product presentation. Request a sample to confirm the supplied grade and appearance.','Illustrativ produktpresentation. Begär ett prov för att bekräfta levererad kvalitet och utseende.'):p.imageKind==='reference'?t(lang,'Real reference photograph of this date variety. Request a sample to confirm the supplied grade and appearance.','Verkligt referensfoto av denna dadelsort. Begär ett prov för att bekräfta levererad kvalitet och utseende.'):p.imageKind==='illustrative'?t(lang,'Illustrative mango image, as marked in the catalogue. Request a sample to confirm the supplied product.','Illustrativ mangobild, enligt märkningen i katalogen. Begär ett prov för att bekräfta den levererade produkten.'):t(lang,'Illustrative presentation based on our catalogue product image. Request a sample to confirm appearance and specifications.','Illustrativ presentation baserad på produktbilden från vår katalog. Begär ett prov för att bekräfta utseende och specifikationer.');
