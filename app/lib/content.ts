export type Lang = 'en' | 'sv';
export const brand = 'Sali Foods';
export {origin, preview} from './site-config';
export const siteUpdated = '2026-11-01';
export const social = {linkedin:'https://www.linkedin.com/company/salifoods'};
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
   "Dried mango, banana, peach and sliced figs. These popular fruits have many uses: snacks, retail packs and bakery. Ask for samples and wholesale prices.",
   "Torkad mango, banan, persika och skivade fikon: populära, mångsidiga frukter för snacks, detaljhandel och bageri. Begär prov och grossistpriser."
  ],
  "image": "dried-banana",
  "uses": [
   "Snacks · Retail packs · Bakery",
   "Snacks · Detaljhandel · Bageri"
  ]
 },
 {
  "id": "orchard-fruit",
  "name": [
   "Apples & pears",
   "Äpplen & päron"
  ],
  "desc": [
   "Pear and apple selections, with a beetroot-coloured apple.",
   "Ett urval av päron och äpplen, inklusive rödbetsfärgat äpple."
  ],
  "detail": [
   "Dried pear and apple: golden- and brown-rim pear slices, peeled and unpeeled apple rings and a beetroot-red apple. Classics for muesli, snacks and tea blends.",
   "Torkade päron och äpplen: päronskivor med gyllene och brun kant, skalade och oskalade äppelringar och ett rödbetsrött äpple. Klassiker för müsli, snacks och te."
  ],
  "image": "dried-pear-brown-rim",
  "uses": [
   "Muesli · Snacks · Tea blends",
   "Müsli · Snacks · Teblandningar"
  ]
 },
 {
  "id": "orchard-citrus",
  "name": [
   "Citrus & persimmon",
   "Citrus & persimon"
  ],
  "desc": [
   "Orange, mandarin and persimmon.",
   "Apelsin, mandarin och persimon."
  ],
  "detail": [
   "Dried persimmon, orange and mandarin slices with bright colours and aromatic flavours. Popular for drinks, tea blends, bakery products, chocolate and decoration.",
   "Torkade skivor av persimon, apelsin och mandarin med klara färger och aromatiska smaker. Populära i drycker, teblandningar, bakning, choklad och dekoration."
  ],
  "image": "dried-orange",
  "uses": [
   "Drinks · Tea blends · Decoration",
   "Drycker · Teblandningar · Dekoration"
  ]
 },
 {
  "id": "strawberry-selection",
  "name": [
   "Berries",
   "Bär"
  ],
  "desc": [
   "Three strawberry formats and white mulberries.",
   "Tre jordgubbsformat och vita mullbär."
  ],
  "detail": [
   "Three strawberry formats (dried slices, soft gummy pieces and whole freeze-dried berries) and naturally sweet dried white mulberries.",
   "Tre jordgubbsformat (torkade skivor, mjuka gummiaktiga bitar och hela frystorkade bär) samt naturligt söta torkade vita mullbär."
  ],
  "image": "freeze-dried-strawberry",
  "uses": [
   "Muesli · Confectionery · Desserts",
   "Müsli · Konfektyr · Desserter"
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
   "Dried nectarine and plum rings with rich, sweet and tart flavours. Also crisp coconut slices with the skin. Colourful ingredients for snack mixes and granola.",
   "Torkade nektarin- och plommonringar med fyllig, sötsyrlig smak, samt kokosskivor med skal och krispig tugga. Färgglada ingredienser för snacksmixar och granola."
  ],
  "image": "dried-coconut-rings",
  "uses": [
   "Snack mixes · Granola · Toppings",
   "Snacksmixar · Granola · Toppings"
  ]
 },
 {
  "id": "fig-patterns",
  "name": [
   "Fig cuts",
   "Fikonformer"
  ],
  "desc": [
   "Flower, star and blossom cuts.",
   "Blom-, stjärn- och blomsterform."
  ],
  "detail": [
   "Dried figs in decorative flower, star and blossom cuts. The cuts show the seeds inside the fig. Premium formats for gift boxes, cheese boards and desserts.",
   "Torkade fikon skurna i dekorativa blom-, stjärn- och blomsterformer som visar den fröfyllda insidan. Premiumformat för presentaskar, ostbrickor och desserter."
  ],
  "image": "dried-fig-flower-cut",
  "uses": [
   "Gift boxes · Cheese boards · Desserts",
   "Presentaskar · Ostbrickor · Desserter"
  ]
 },
 {
  "id": "dates",
  "name": [
   "Dates",
   "Dadlar"
  ],
  "desc": [
   "Piarom and Mazafati — two premium date varieties.",
   "Piarom och Mazafati — två förstklassiga dadelsorter."
  ],
  "detail": [
   "Piarom and Mazafati dates, two well-known premium varieties. For retail packs, snacks and food production. Ask about grades and prices.",
   "Piarom- och Mazafati-dadlar, två välkända förstklassiga sorter, för detaljhandel, snacks och livsmedelsproduktion. Fråga om kvaliteter och priser."
  ],
  "image": "piarom-dates",
  "uses": [
   "Retail · Snacks · Food production",
   "Detaljhandel · Snacks · Livsmedelsproduktion"
  ]
 }
];
export type Product = {id:string;category:CategoryId;number:number;name:[string,string];description:[string,string];form:[string,string];use:[string,string];imageKind:'catalogue'|'illustrative'|'reference'|'generated';photoWidth?:number;photoHeight?:number;checks:[string,string][];traits:[string,string][]};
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
   "Dried banana halves with a dense, chewy texture. They have a natural, sweet and rich banana flavour. A popular choice for snack mixes, muesli and retail packs.",
   "Torkade bananhalvor med fast, seg konsistens och naturligt söt, fyllig bananarom. Ett populärt val för snacksmixar, müsli och detaljhandelsförpackningar."
  ],
  "form": [
   "Dried halves",
   "Torkade halvor"
  ],
  "use": [
   "Snack mixes, muesli and granola, bakery, retail packs",
   "Snacksmixar, müsli och granola, bageri, detaljhandelsförpackningar"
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
  ],
  "traits": [
   [
    "naturally sweet + dense",
    "naturligt söt + fyllig"
   ],
   [
    "great for muesli & snacks",
    "perfekt i müsli & snacks"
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
   "Long slices of dried mango with a pen cut (ghalam). They are soft and chewy, with a bright tropical sweetness. Good as a snack, in trail mixes or as a colourful topping.",
   "Långa, pennformade skivor av torkad mango med mjuk, seg tugga och frisk tropisk sötma. Perfekt som snacks, i nötmixar eller som färgstark topping."
  ],
  "form": [
   "Long slices (ghalam cut)",
   "Långa skivor (ghalam-skärning)"
  ],
  "use": [
   "Snacks, trail mixes, toppings, bakery, retail packs",
   "Snacks, nötmixar, toppings, bageri, detaljhandelsförpackningar"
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
  ],
  "traits": [
   [
    "sweet + chewy",
    "söt + seg"
   ],
   [
    "a classic snack",
    "en klassisk snacks"
   ]
  ]
 },
 {
  "id": "sliced-figs",
  "category": "signature-range",
  "number": 3,
  "name": [
   "Sliced dried figs",
   "Skivade torkade fikon"
  ],
  "description": [
   "Cross-cut slices of dried fig that show the natural seed pattern of the fig. They are sweet like honey and have a pleasant crunch. Good for cheese boards, desserts and premium snacks.",
   "Tvärskurna skivor av torkat fikon som visar fikonets naturliga frömönster. Söta och honungsaktiga med behaglig krispighet, perfekta till ostbrickor, desserter och exklusiva snacks."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Cheese boards, desserts, bakery, premium snacks",
   "Ostbrickor, desserter, bageri, exklusiva snacks"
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
  ],
  "traits": [
   [
    "honey-sweet + seedy crunch",
    "honungssöt + krispiga frön"
   ],
   [
    "made for cheese boards",
    "gjord för ostbrickan"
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
   "Dried peach in ring slices, with a soft, juicy texture. It has a fruity, sweet and tart flavour. It adds colour and a summer taste to snack mixes, breakfast products and bakery products.",
   "Ringskivad torkad persika med mjuk, saftig konsistens och fruktig, sötsyrlig smak. Ger färg och sommarsmak åt snacksmixar, frukostprodukter och bakning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Snack mixes, breakfast cereals, bakery, retail packs",
   "Snacksmixar, frukostflingor, bageri, detaljhandelsförpackningar"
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
  ],
  "traits": [
   [
    "sweet-tart + juicy",
    "sötsyrlig + saftig"
   ],
   [
    "great in breakfast mixes",
    "perfekt i frukostblandningar"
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
   "Thin slices of dried pear with a golden edge and a light, delicate sweetness. Their elegant shape is good for gift packs, cheese boards and decoration on desserts and cakes.",
   "Tunna skivor torkat päron med gyllene kant och lätt, delikat sötma. Den eleganta formen passar i presentförpackningar, på ostbrickor och som dekoration på desserter och tårtor."
  ],
  "form": [
   "Golden-rim slices",
   "Skivor med gyllene kant"
  ],
  "use": [
   "Gift packs, cheese boards, cake decoration, snacks",
   "Presentförpackningar, ostbrickor, tårtdekoration, snacks"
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
  ],
  "traits": [
   [
    "light + delicate",
    "lätt + delikat"
   ],
   [
    "elegant in gift packs",
    "elegant i presentförpackningar"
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
   "Dried pear slices with a natural brown rim. They have a deeper pear flavour, similar to caramel. Their rustic look is good for muesli, snack mixes and artisan bakery.",
   "Skivor torkat päron med naturligt brun kant och en djupare, kolaliknande päronsmak. Ett rustikt utseende som passar müsli, snacksmixar och hantverksbageri."
  ],
  "form": [
   "Brown-rim slices",
   "Skivor med brun kant"
  ],
  "use": [
   "Muesli, snack mixes, artisan bakery, retail packs",
   "Müsli, snacksmixar, hantverksbageri, detaljhandelsförpackningar"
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
  ],
  "traits": [
   [
    "caramel-like + rustic",
    "kolalik + rustik"
   ],
   [
    "great for artisan baking",
    "perfekt för hantverksbageri"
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
   "Peeled apple rings with a light colour and a mild, clean apple taste. A classic ingredient with many uses: snacks, muesli, bakery products and snack packs for children.",
   "Skalade äppelringar torkade till ljus färg med mild, ren äppelsmak. En klassisk, mångsidig ingrediens för snacks, müsli, bakning och mellanmål för barn."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Snacks, muesli, bakery, snack packs for children",
   "Snacks, müsli, bageri, mellanmål för barn"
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
  ],
  "traits": [
   [
    "mild + clean",
    "mild + ren"
   ],
   [
    "an everyday favourite",
    "en vardagsfavorit"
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
   "Dried apple rings with the peel. The peel gives a natural red edge and a fuller, fruity flavour. Good for snack packs, tea blends and decoration.",
   "Äppelringar torkade med skalet kvar, vilket ger ett naturligt utseende med röd kant och en fylligare, fruktig smak. Passar väl i snackspåsar, teblandningar och som dekoration."
  ],
  "form": [
   "Ring slices with peel",
   "Ringskivor med skal"
  ],
  "use": [
   "Snack packs, tea blends, decoration, bakery",
   "Snackspåsar, teblandningar, dekoration, bageri"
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
  ],
  "traits": [
   [
    "fruity + red-edged",
    "fruktig + med röd kant"
   ],
   [
    "lovely in tea blends",
    "fin i teblandningar"
   ]
  ]
 },
 {
  "id": "beetroot-colored-apple",
  "category": "orchard-fruit",
  "number": 9,
  "name": [
   "Beetroot-coloured apple",
   "Rödbetsfärgat äpple"
  ],
  "description": [
   "Unpeeled apple rings with a strong beetroot-red colour. A special ingredient for attractive snack mixes, gift packs and decoration on desserts.",
   "Oskalade äppelringar med slående rödbetsröd färg. En särpräglad ingrediens för iögonfallande snacksmixar, presentförpackningar och dessertdekoration."
  ],
  "form": [
   "Unpeeled ring slices",
   "Oskalade ringskivor"
  ],
  "use": [
   "Snack mixes, gift packs, dessert decoration",
   "Snacksmixar, presentförpackningar, dessertdekoration"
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
  ],
  "traits": [
   [
    "striking red colour",
    "slående röd färg"
   ],
   [
    "eye-catching in mixes",
    "iögonfallande i mixar"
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
   "Cross-cut slices of dried persimmon with a soft texture, similar to dates. They have a mild sweetness, like honey. This less common fruit adds interest to premium snacks, cheese boards and desserts.",
   "Tvärskurna skivor av torkad persimon (kaki) med mjuk, dadelliknande konsistens och mild, honungslik sötma. En mindre vanlig frukt som lyfter exklusiva snacks, ostbrickor och desserter."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Premium snacks, cheese boards, desserts",
   "Exklusiva snacks, ostbrickor, desserter"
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
  ],
  "traits": [
   [
    "soft + honeyed",
    "mjuk + honungslik"
   ],
   [
    "a less common favourite",
    "en ovanlig favorit"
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
   "Whole slices of dried orange with a bright colour and an intense citrus aroma. The peel gives a pleasant bittersweet taste. Popular for drinks, tea blends, bakery products and decoration.",
   "Hela torkade apelsinskivor med klar färg, intensiv citrusarom och en behaglig bittersöt ton från skalet. Populära i drycker, teblandningar, bakning och dekoration."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Drinks and cocktails, tea blends, bakery, decoration",
   "Drycker och cocktails, teblandningar, bageri, dekoration"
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
  ],
  "traits": [
   [
    "citrusy + bright",
    "citrusfrisk + klar"
   ],
   [
    "perfect drink garnish",
    "perfekt garnering till drycker"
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
   "Dried mandarin slices. They are sweeter and softer than orange. Their small size is good for drink garnish, tea blends, chocolate and seasonal gift packs.",
   "Torkade mandarinskivor med sötare och mildare citruskaraktär än apelsin. Den mindre storleken är perfekt för garnering av drycker, teblandningar, choklad och säsongens presentförpackningar."
  ],
  "form": [
   "Cross-cut slices",
   "Tvärskurna skivor"
  ],
  "use": [
   "Drink garnish, tea blends, chocolate, gift packs",
   "Garnering av drycker, teblandningar, choklad, presentförpackningar"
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
  ],
  "traits": [
   [
    "sweet + aromatic",
    "söt + aromatisk"
   ],
   [
    "ideal for tea & chocolate",
    "perfekt till te & choklad"
   ]
  ]
 },
 {
  "id": "dried-strawberry",
  "category": "strawberry-selection",
  "number": 13,
  "name": [
   "Dried strawberries",
   "Torkade jordgubbar"
  ],
  "description": [
   "Sliced dried strawberries with a deep red colour. They have an intense, sweet and tart berry flavour. A colourful addition to muesli, granola, yoghurt toppings and bakery products.",
   "Skivade torkade jordgubbar med djupröd färg och intensiv, sötsyrlig bärsmak. Ett färgglatt tillskott i müsli, granola, som yoghurttopping och i bakning."
  ],
  "form": [
   "Slices",
   "Skivor"
  ],
  "use": [
   "Muesli and granola, yoghurt toppings, bakery, snack mixes",
   "Müsli och granola, yoghurttopping, bageri, snacksmixar"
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
  ],
  "traits": [
   [
    "sweet + tangy",
    "söt + syrlig"
   ],
   [
    "great in granola",
    "perfekt i granola"
   ]
  ]
 },
 {
  "id": "gummy-strawberry",
  "category": "strawberry-selection",
  "number": 14,
  "name": [
   "Gummy strawberries",
   "Gummy-jordgubbar"
  ],
  "description": [
   "Small, soft strawberry pieces with a chewy texture, like gummy sweets. They have a sweet, fruity taste and are easy to portion. Good for snack mixes, bakery fillings and confectionery.",
   "Små, mjuka jordgubbsbitar med seg, gummiliknande konsistens och söt fruktsmak. Lätta att portionera och passar väl i snacksmixar, bakfyllningar och konfektyr."
  ],
  "form": [
   "Small-cut pieces",
   "Små bitar"
  ],
  "use": [
   "Snack mixes, bakery fillings, confectionery",
   "Snacksmixar, bakfyllningar, konfektyr"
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
  ],
  "traits": [
   [
    "soft + chewy",
    "mjuk + seg"
   ],
   [
    "made for confectionery",
    "gjord för konfektyr"
   ]
  ]
 },
 {
  "id": "freeze-dried-strawberry",
  "category": "strawberry-selection",
  "number": 15,
  "name": [
   "Freeze-dried strawberries",
   "Frystorkade jordgubbar"
  ],
  "description": [
   "Whole freeze-dried strawberries. They are light and crisp, and they keep the shape, colour and fresh flavour of the berry. Good for cereals, desserts, chocolate and premium snacks.",
   "Hela frystorkade jordgubbar: lätta och krispiga, med bärets form, färg och friska smak bevarade. Perfekta i flingor, desserter, choklad och exklusiva snacks."
  ],
  "form": [
   "Whole fruit",
   "Hela bär"
  ],
  "use": [
   "Cereals, desserts, chocolate, premium snacks",
   "Flingor, desserter, choklad, exklusiva snacks"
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
  ],
  "traits": [
   [
    "light + crisp",
    "lätt + krispig"
   ],
   [
    "melts in the mouth",
    "smälter i munnen"
   ]
  ]
 },
 {
  "id": "dried-mulberry",
  "category": "strawberry-selection",
  "number": 36,
  "name": [
   "Dried white mulberries",
   "Torkade vita mullbär"
  ],
  "description": [
   "Whole dried white mulberries with a soft, chewy texture and a natural sweetness, similar to honey and fig. Good as a snack on their own, in trail mixes, muesli and granola, and in bakery products.",
   "Hela torkade vita mullbär med mjuk, seg konsistens och en naturlig sötma som påminner om honung och fikon. Passar som snacks, i nötmixar, müsli och granola och i bageriprodukter."
  ],
  "form": [
   "Whole berries",
   "Hela bär"
  ],
  "use": [
   "Snacks, trail mixes, muesli and granola, bakery, retail packs",
   "Snacks, nötmixar, müsli och granola, bageri, detaljhandelsförpackningar"
  ],
  "imageKind": "reference",
  "checks": [
   [
    "Berry size, colour and moisture",
    "Bärstorlek, färg och fukthalt"
   ],
   [
    "Full ingredient and allergen declaration",
    "Fullständig ingrediens- och allergeninformation"
   ],
   [
    "Packaging, storage and shelf life",
    "Förpackning, lagring och hållbarhet"
   ]
  ],
  "traits": [
   [
    "honey-sweet + chewy",
    "honungssöt + seg"
   ],
   [
    "great in trail mixes",
    "perfekt i nötmixar"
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
   "Dried nectarine in ring slices, with a smooth skin and a vivid colour. It has a juicy, sweet stone-fruit flavour. A colourful choice for snack mixes, breakfast products and bakery products.",
   "Ringskivad torkad nektarin med slätt skal, livfull färg och saftig, söt stenfruktsmak. Ett färgglatt val för snacksmixar, frukostprodukter och bakning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Snack mixes, breakfast products, bakery",
   "Snacksmixar, frukostprodukter, bageri"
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
  ],
  "traits": [
   [
    "juicy + vivid",
    "saftig + färgstark"
   ],
   [
    "great in snack mixes",
    "perfekt i snacksmixar"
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
   "Dried plum rings with a deep colour and a rich, sweet and tart flavour. Good for muesli, bakery products, cheese boards and hot dishes.",
   "Torkade plommonringar med djup färg och fyllig, sötsyrlig smak. Passar bra i müsli, bakning, på ostbrickor och i matlagning."
  ],
  "form": [
   "Ring slices",
   "Ringskivor"
  ],
  "use": [
   "Muesli, bakery, cheese boards, hot dishes",
   "Müsli, bageri, ostbrickor, matlagning"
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
  ],
  "traits": [
   [
    "rich + sweet-tart",
    "fyllig + sötsyrlig"
   ],
   [
    "great for baking",
    "perfekt för bakning"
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
   "Dried coconut slices with the brown skin. The skin gives a natural look with two colours. The slices are crisp and have a rich coconut taste. Good for snack mixes, granola, toppings and decoration.",
   "Torkade kokosskivor med det bruna skalet kvar, för ett naturligt tvåfärgat utseende och en krispig, fyllig kokossmak. Utmärkta i snacksmixar, granola, toppings och dekoration."
  ],
  "form": [
   "Skin-on slices",
   "Skivor med skal"
  ],
  "use": [
   "Snack mixes, granola, toppings, decoration",
   "Snacksmixar, granola, toppings, dekoration"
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
  ],
  "traits": [
   [
    "crisp + rich",
    "krispig + fyllig"
   ],
   [
    "two-tone, skin on",
    "tvåfärgad, med skal"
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
   "Dried figs, cut and opened into a flower shape. The shape shows the seeds inside the fig. A decorative premium format for gift packs, cheese boards and desserts.",
   "Torkade fikon skurna och öppnade i blomform som visar fikonets fröfyllda insida. Ett dekorativt premiumformat för presentförpackningar, ostbrickor och desserter."
  ],
  "form": [
   "Open flower pattern",
   "Öppet blommönster"
  ],
  "use": [
   "Gift packs, cheese boards, dessert presentation",
   "Presentförpackningar, ostbrickor, dessertpresentation"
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
  ],
  "traits": [
   [
    "decorative flower cut",
    "dekorativ blomform"
   ],
   [
    "made for gift boxes",
    "gjord för presentaskar"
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
   "Dried figs, cut into a star with many points. The cut shows the rich red colour inside the fruit. An attractive format for premium snack boxes, gift packs and festive displays.",
   "Torkade fikon skurna i en fleruddig stjärna som öppnar upp fruktens rika, röda insida. Ett iögonfallande format för exklusiva snacksaskar, presentförpackningar och festliga uppläggningar."
  ],
  "form": [
   "Multi-point star pattern",
   "Fleruddigt stjärnmönster"
  ],
  "use": [
   "Premium snack boxes, gift packs, festive displays",
   "Exklusiva snacksaskar, presentförpackningar, festliga uppläggningar"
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
  ],
  "traits": [
   [
    "eye-catching star cut",
    "iögonfallande stjärnform"
   ],
   [
    "perfect for festive boxes",
    "perfekt för festliga askar"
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
   "Dried figs, opened into a full blossom shape with soft layers of petals. A special presentation for luxury gift boxes, cheese boards and plated desserts.",
   "Torkade fikon öppnade i en fullt utslagen blomform med mjuka, skiktade kronblad. En särpräglad presentation för lyxiga presentaskar, ostbrickor och dessertupplägg."
  ],
  "form": [
   "Open blossom pattern",
   "Öppet utslaget blommönster"
  ],
  "use": [
   "Luxury gift boxes, cheese boards, plated desserts",
   "Lyxiga presentaskar, ostbrickor, dessertupplägg"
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
  ],
  "traits": [
   [
    "open blossom cut",
    "öppen blomform"
   ],
   [
    "a luxury presentation",
    "en lyxig presentation"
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
   "Piarom dates. This semi-dry variety has a thin, dark skin and firm flesh, similar to caramel. Buyers like their rich flavour and long shelf life.",
   "Piarom-dadlar: en halvtorr sort med tunt, mörkt skal och fast, kolaliknande fruktkött. Uppskattade för sin fylliga smak och goda hållbarhet."
  ],
  "form": [
   "Whole dates",
   "Hela dadlar"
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
  ],
  "traits": [
   [
    "semi-dry + caramel-like",
    "halvtorr + kolalik"
   ],
   [
    "keeps well",
    "god hållbarhet"
   ]
  ]
 },
 {
  "id": "mazafati-dates",
  "photoWidth": 1254,
  "photoHeight": 1254,
  "category": "dates",
  "number": 35,
  "name": [
   "Mazafati dates",
   "Mazafati-dadlar"
  ],
  "description": [
   "Mazafati dates. This soft, moist variety has a dark skin and sweet flesh, like syrup. A favourite for fresh consumption and retail. Keep these dates cold.",
   "Mazafati-dadlar: en mjuk och saftig sort med mörkt skal och sött, sirapsaktigt fruktkött. En favorit att äta som de är och i detaljhandeln, förvaras helst kylt."
  ],
  "form": [
   "Whole dates",
   "Hela dadlar"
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
  ],
  "traits": [
   [
    "soft + syrupy",
    "mjuk + sirapsaktig"
   ],
   [
    "best kept chilled",
    "förvaras kylt"
   ]
  ]
 }
];
export const cat=(id:CategoryId)=>categories.find(c=>c.id===id)!;
/** Bump a product's image revision when its photo file changes (assets are cached for 30 days). */
const imageRev:Record<string,string>={'beetroot-colored-apple':'2'};
const rev=(id:string)=>imageRev[id]?`?v=${imageRev[id]}`:'';
export const productImagePath=(p:Product,width:number)=>`/assets/cutouts/${p.id}-${width}.webp${rev(p.id)}`;
export const productDetailImagePath=(p:Product)=>`/assets/cutouts/${p.id}-960.webp${rev(p.id)}`;

export const productPhotoNote=(lang:Lang,p:Product)=>p.imageKind==='reference'?t(lang,'Reference photo of this variety.','Referensfoto av sorten.'):p.imageKind==='catalogue'?t(lang,'Image from our product catalogue.','Bild från vår produktkatalog.'):t(lang,'Illustrative image.','Illustrativ bild.');
