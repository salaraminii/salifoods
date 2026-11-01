/**
 * Articles for buyers. Body text follows ASD-STE100 (short sentences, active voice).
 * Every text is a pair: [English, Swedish]. `image` and `products` are product ids.
 * Do not add health or nutrition claims (EU Regulation 1924/2006).
 */
export type Pair=readonly [string,string];
export type Article={slug:string;seoTitle:Pair;date:string;image:string;products:readonly string[];title:Pair;description:Pair;lead:Pair;sections:readonly {heading:Pair;paragraphs:readonly Pair[]}[]};

export const articles:readonly Article[]=[
 {
  slug:'sun-dried-heat-dried-freeze-dried',
  seoTitle:['Sun-dried vs heat-dried vs freeze-dried fruit','Soltorkad, värmetorkad eller frystorkad frukt'],
  date:'2026-11-01',
  image:'freeze-dried-strawberry',
  products:['freeze-dried-strawberry','dried-strawberry','dried-mango','dried-apple-with-peel'],
  title:['Sun-dried, heat-dried or freeze-dried: how to choose dried fruit','Soltorkad, värmetorkad eller frystorkad: så väljer du torkad frukt'],
  description:['The three drying methods give different flavour, texture, colour and shelf life. Learn which method is correct for snacks, bakery, muesli and drinks.','De tre torkmetoderna ger olika smak, konsistens, färg och hållbarhet. Läs vilken metod som passar för snacks, bageri, müsli och drycker.'],
  lead:['The drying method changes the product. Two dried strawberries can look similar on a photo but behave very differently in a muesli, a cake or a drink. This article explains the three methods that we supply and when to use each one.','Torkmetoden förändrar produkten. Två torkade jordgubbar kan se lika ut på bild men fungera helt olika i en müsli, en kaka eller en dryck. Här förklarar vi de tre metoder vi levererar och när du ska välja vilken.'],
  sections:[
   {heading:['Sun-dried fruit','Soltorkad frukt'],paragraphs:[
    ['The fruit dries slowly in the sun and the open air. This is the oldest drying method. The slow process gives a rich, intense flavour, a deeper colour and a soft, chewy texture.','Frukten torkar långsamt i solen och i fri luft. Det är den äldsta torkmetoden. Den långsamma processen ger en fyllig, intensiv smak, en djupare färg och en mjuk, seg konsistens.'],
    ['Sun-dried fruit is good for snacking, trail mixes and bakery products where you want a chewy bite. Because the process depends on the weather, the colour and size can change a little from batch to batch. Ask for a sample of the current batch before you order.','Soltorkad frukt passar för snacks, nötmixar och bageriprodukter där du vill ha en seg tuggkänsla. Eftersom processen beror på vädret kan färg och storlek variera något mellan batcher. Be om ett prov från aktuell batch innan du beställer.']]},
   {heading:['Heat-dried fruit','Värmetorkad frukt'],paragraphs:[
    ['Warm air dries the fruit in a closed drying chamber. The producer controls the temperature and the time. This gives consistent moisture and colour from batch to batch.','Varm luft torkar frukten i en sluten torkkammare. Producenten styr temperatur och tid. Det ger jämn fukthalt och färg från batch till batch.'],
    ['Heat-drying is good for slices and rings, for example apple rings, pear slices, citrus slices and peach. If you pack fruit for retail or you need the same appearance in each delivery, heat-dried fruit is often the safest choice.','Värmetorkning passar bra för skivor och ringar, till exempel äppelringar, päronskivor, citrusskivor och persika. Om du packar frukt för butik eller behöver samma utseende i varje leverans är värmetorkad frukt ofta det säkraste valet.']]},
   {heading:['Freeze-dried fruit','Frystorkad frukt'],paragraphs:[
    ['The fruit is frozen first. Then the ice is removed under vacuum. The ice does not melt. The fruit keeps its shape, its colour and a fresh flavour. It becomes very light and crisp.','Frukten fryses först. Sedan avlägsnas isen under vakuum, utan att den smälter. Frukten behåller sin form, sin färg och en fräsch smak. Den blir mycket lätt och krispig.'],
    ['Freeze-dried fruit is good for breakfast cereals, chocolate, desserts and decoration. It absorbs moisture quickly, so keep the packs closed and store them in a dry place. In a wet product, such as yoghurt, it becomes soft in a short time.','Frystorkad frukt passar för frukostflingor, choklad, desserter och dekoration. Den tar snabbt upp fukt, så håll förpackningarna stängda och förvara dem torrt. I en blöt produkt, till exempel yoghurt, blir den mjuk på kort tid.']]},
   {heading:['How to select the correct method','Så väljer du rätt metod'],paragraphs:[
    ['Start with your application. Do you need a chewy bite, a consistent look or a light crunch? Then think about the other ingredients. A crisp fruit in a wet mix does not stay crisp.','Börja med användningen. Behöver du en seg tuggkänsla, ett jämnt utseende eller en lätt krispighet? Tänk sedan på de andra ingredienserna. En krispig frukt i en blöt blandning förblir inte krispig.'],
    ['All our drying methods are 100% natural. We do not add sugar, preservatives or other additives. Tell us your application in the enquiry, and we help you to select the correct product and method.','Alla våra torkmetoder är 100 % naturliga. Vi tillsätter inget socker, inga konserveringsmedel och inga andra tillsatser. Berätta om ditt användningsområde i förfrågan, så hjälper vi dig att välja rätt produkt och metod.']]},
  ],
 },
 {
  slug:'piarom-vs-mazafati-dates',
  seoTitle:['Piarom vs Mazafati dates: which to choose?','Piarom eller Mazafati: vilken dadel passar?'],
  date:'2026-11-01',
  image:'piarom-dates',
  products:['piarom-dates','mazafati-dates'],
  title:['Piarom or Mazafati dates: which variety is correct for you?','Piarom eller Mazafati: vilken dadelsort passar dig?'],
  description:['Piarom dates are semi-dry with firm, caramel-like flesh. Mazafati dates are soft and moist. Compare texture, storage and use for retail and food production.','Piarom-dadlar är halvtorra och fasta. Mazafati-dadlar är mjuka och saftiga. Jämför konsistens, lagring och användning för butik och produktion.'],
  lead:['Piarom and Mazafati are two well-known premium date varieties. They look similar in a photo, but they have a different texture, a different shelf life and different storage needs. This short comparison helps you to select the correct variety.','Piarom och Mazafati är två välkända förstklassiga dadelsorter. På bild ser de lika ut, men de har olika konsistens, olika hållbarhet och olika krav på lagring. Den här korta jämförelsen hjälper dig att välja rätt sort.'],
  sections:[
   {heading:['Piarom: semi-dry and firm','Piarom: halvtorr och fast'],paragraphs:[
    ['Piarom dates have a thin, dark skin and firm flesh with a flavour similar to caramel. They are semi-dry, so they are less sticky than soft dates.','Piarom-dadlar har ett tunt, mörkt skal och fast fruktkött med en smak som påminner om kola. De är halvtorra och därför mindre kladdiga än mjuka dadlar.'],
    ['Because of the lower moisture, Piarom dates keep well. They are a good choice for retail packs, gift boxes, cheese boards and products that must stay on the shelf for a longer time.','Tack vare den lägre fukthalten håller Piarom-dadlar bra. De är ett bra val för butiksförpackningar, presentaskar, ostbrickor och produkter som ska stå länge på hyllan.']]},
   {heading:['Mazafati: soft and moist','Mazafati: mjuk och saftig'],paragraphs:[
    ['Mazafati dates have a dark skin and soft, moist flesh. The taste is very sweet, similar to syrup. Many people like them for fresh eating.','Mazafati-dadlar har ett mörkt skal och mjukt, saftigt fruktkött. Smaken är mycket söt och påminner om sirap. Många uppskattar dem att äta som de är.'],
    ['Mazafati dates contain more moisture, so keep them cold. Make sure that your shop, warehouse or café has cold storage before you order larger quantities.','Mazafati-dadlar innehåller mer fukt och ska därför förvaras kallt. Kontrollera att din butik, ditt lager eller ditt kafé har kylförvaring innan du beställer större mängder.']]},
   {heading:['Quick comparison','Snabb jämförelse'],paragraphs:[
    ['Texture: Piarom is firm and semi-dry. Mazafati is soft and moist.','Konsistens: Piarom är fast och halvtorr. Mazafati är mjuk och saftig.'],
    ['Storage: Piarom keeps well in a cool, dry place. Mazafati must be kept cold.','Lagring: Piarom håller bra på en sval, torr plats. Mazafati ska förvaras kallt.'],
    ['Typical use: Piarom for retail packs, gift boxes and cheese boards. Mazafati for fresh eating, cafés and shops with cold storage.','Typisk användning: Piarom för butiksförpackningar, presentaskar och ostbrickor. Mazafati för att äta som de är, kaféer och butiker med kylförvaring.']]},
   {heading:['Before you order','Innan du beställer'],paragraphs:[
    ['Ask for a sample of both varieties. Ask about the grade, the size, the moisture and the shelf life of the current batch. Then agree on the packaging. Tell us your application, and we help you to compare.','Be om prov på båda sorterna. Fråga om kvalitet, storlek, fukthalt och hållbarhet för aktuell batch. Kom sedan överens om förpackningen. Berätta om ditt användningsområde, så hjälper vi dig att jämföra.']]},
  ],
 },
 {
  slug:'how-to-store-dried-fruit-and-dates',
  seoTitle:['How to store dried fruit and dates','Så förvarar du torkad frukt och dadlar'],
  date:'2026-11-01',
  image:'dried-apple-with-peel',
  products:['peeled-dried-apple','dried-mango','mazafati-dates','freeze-dried-strawberry'],
  title:['How to store dried fruit and dates in a shop, café or warehouse','Så förvarar du torkad frukt och dadlar i butik, kafé eller lager'],
  description:['Practical storage rules for dried fruit and dates: temperature, moisture, light, odours, stock rotation and what to check when a delivery arrives.','Praktiska regler för att förvara torkad frukt och dadlar: temperatur, fukt, ljus, lukter, lagerrotation och vad du ska kontrollera vid leverans.'],
  lead:['Dried fruit keeps for a long time, but only when you store it correctly. Moisture, heat, light and strong odours are the main risks. These simple rules help you to keep the quality from delivery to the last pack.','Torkad frukt håller länge, men bara om den förvaras rätt. Fukt, värme, ljus och starka lukter är de största riskerna. De här enkla reglerna hjälper dig att behålla kvaliteten från leverans till sista förpackningen.'],
  sections:[
   {heading:['Keep it cool and dry','Håll det svalt och torrt'],paragraphs:[
    ['Store dried fruit in a cool, dry place. A stable temperature is better than a temperature that goes up and down. Changes in temperature can cause condensation inside the pack.','Förvara torkad frukt på en sval, torr plats. En stabil temperatur är bättre än en temperatur som går upp och ner. Temperaturväxlingar kan ge kondens inne i förpackningen.'],
    ['Always follow the storage conditions in the product specification. Some products have special needs. For example, soft Mazafati dates must be kept cold.','Följ alltid lagringsvillkoren i produktspecifikationen. Vissa produkter har särskilda krav. Mjuka Mazafati-dadlar ska till exempel förvaras kallt.']]},
   {heading:['Protect it from air, light and odours','Skydda mot luft, ljus och lukter'],paragraphs:[
    ['Keep opened packs closed. Use airtight containers for loose fruit in a shop or café. Freeze-dried fruit absorbs moisture very quickly, so close it immediately after use.','Håll öppnade förpackningar stängda. Använd lufttäta behållare för lösviktsfrukt i butik eller kafé. Frystorkad frukt tar upp fukt mycket snabbt, så stäng förpackningen direkt efter användning.'],
    ['Direct light can change the colour of the fruit. Dried fruit also absorbs strong odours. Do not store it near spices, coffee, onions or products for cleaning.','Direkt ljus kan förändra fruktens färg. Torkad frukt tar också upp starka lukter. Förvara den inte nära kryddor, kaffe, rengöringsmedel eller lök.']]},
   {heading:['Use the oldest stock first','Använd den äldsta varan först'],paragraphs:[
    ['Use the "first in, first out" rule. Put new deliveries behind the older stock. Write the date of delivery on each box if the date is not easy to see.','Använd principen ”först in, först ut”. Ställ nya leveranser bakom den äldre varan. Skriv leveransdatum på varje kartong om datumet inte syns tydligt.']]},
   {heading:['What to check when a delivery arrives','Vad du ska kontrollera vid leverans'],paragraphs:[
    ['Make sure that the packs are closed and not damaged. Compare the product, the quantity and the batch number with the delivery note. Look at the colour and the smell of the fruit. If something is not correct, take photos and contact the supplier on the same day.','Kontrollera att förpackningarna är stängda och oskadade. Jämför produkt, mängd och batchnummer med följesedeln. Titta på fruktens färg och lukt. Om något inte stämmer, ta bilder och kontakta leverantören samma dag.'],
    ['Small white spots on dates or figs are often natural sugar on the surface. They are different from mould. If you are not sure, ask us and send a photo.','Små vita prickar på dadlar eller fikon är ofta naturligt socker på ytan. Det är något annat än mögel. Om du är osäker, fråga oss och skicka en bild.']]},
  ],
 },
 {
  slug:'buying-dried-fruit-wholesale-checklist',
  seoTitle:['Buying dried fruit wholesale: a checklist','Köpa torkad frukt i grossist: checklista'],
  date:'2026-11-01',
  image:'dried-mango',
  products:['dried-mango','sliced-figs','dried-banana','piarom-dates'],
  title:['Buying dried fruit wholesale: a checklist for cafés, bakeries and shops','Köpa torkad frukt i grossist: checklista för kaféer, bagerier och butiker'],
  description:['A practical checklist for food businesses in Sweden that buy dried fruit and dates wholesale: specification, samples, allergens, packaging, labelling and delivery.','Checklista för livsmedelsföretag i Sverige som köper torkad frukt och dadlar i grossist: specifikation, prov, allergener, förpackning, märkning och leverans.'],
  lead:['A good purchase starts with clear questions. This checklist helps you to compare suppliers and to avoid surprises after the first delivery.','Ett bra inköp börjar med tydliga frågor. Den här checklistan hjälper dig att jämföra leverantörer och undvika överraskningar efter första leveransen.'],
  sections:[
   {heading:['1. Describe your application','1. Beskriv användningen'],paragraphs:[
    ['Tell the supplier how you will use the fruit: as a snack, in muesli, in bakery products, in drinks or in retail packs. The application tells you which cut, size and texture you need.','Berätta för leverantören hur du ska använda frukten: som snacks, i müsli, i bageriprodukter, i drycker eller i butiksförpackningar. Användningen avgör vilken skärning, storlek och konsistens du behöver.']]},
   {heading:['2. Ask for the specification','2. Be om specifikationen'],paragraphs:[
    ['The specification must give the ingredients, the allergen information, the moisture, the shelf life and the storage conditions. Ask if the product contains added sugar, oil or preservatives. Our products are 100% natural, with no added sugar and no preservatives.','Specifikationen ska ange ingredienser, allergeninformation, fukthalt, hållbarhet och lagringsvillkor. Fråga om produkten innehåller tillsatt socker, olja eller konserveringsmedel. Våra produkter är 100 % naturliga, utan tillsatt socker och utan konserveringsmedel.']]},
   {heading:['3. Test a sample','3. Testa ett prov'],paragraphs:[
    ['A photo does not show the texture or the flavour. Test a sample in your real product: in the dough, in the mix or in the pack. Keep the sample as a reference for later deliveries.','En bild visar inte konsistens eller smak. Testa ett prov i din riktiga produkt: i degen, i blandningen eller i förpackningen. Spara provet som referens för senare leveranser.']]},
   {heading:['4. Agree on packaging and labelling','4. Kom överens om förpackning och märkning'],paragraphs:[
    ['Agree on the pack size, for example 250 g, 500 g, 1 kg or bulk cartons. If you sell the packs to consumers in Sweden, the label must be in Swedish. Ask who is responsible for the label.','Kom överens om förpackningsstorlek, till exempel 250 g, 500 g, 1 kg eller bulkkartonger. Om du säljer förpackningarna till konsumenter i Sverige ska märkningen vara på svenska. Fråga vem som ansvarar för etiketten.']]},
   {heading:['5. Confirm the commercial terms','5. Bekräfta de kommersiella villkoren'],paragraphs:[
    ['Before you order, make sure that you know the price, the currency, the minimum order quantity, the delivery time and the delivery terms. Also ask which transport costs are included. A quote request is not an order, so you can ask questions first.','Innan du beställer, kontrollera att du vet pris, valuta, minsta ordermängd, leveranstid och leveransvillkor. Fråga också vilka transportkostnader som ingår. En offertförfrågan är ingen beställning, så du kan ställa frågor först.']]},
  ],
 },
 {
  slug:'dried-white-mulberries',
  seoTitle:['Dried white mulberries: taste and uses','Torkade vita mullbär: smak och användning'],
  date:'2026-11-01',
  image:'dried-mulberry',
  products:['dried-mulberry','dried-strawberry','sliced-figs'],
  title:['Dried white mulberries: taste, texture and how to use them','Torkade vita mullbär: smak, konsistens och användning'],
  description:['Dried white mulberries are small, naturally sweet berries with a flavour similar to honey and fig. Learn how cafés, bakeries and shops use them.','Torkade vita mullbär är små, naturligt söta bär med en smak som påminner om honung och fikon. Läs hur kaféer, bagerier och butiker använder dem.'],
  lead:['Dried white mulberries are less known in Sweden than raisins or dried cranberries. But they are easy to use and they have a special, naturally sweet taste. This article explains what they are and how to use them.','Torkade vita mullbär är mindre kända i Sverige än russin eller torkade tranbär. Men de är lätta att använda och har en speciell, naturligt söt smak. Här förklarar vi vad de är och hur du kan använda dem.'],
  sections:[
   {heading:['What are dried white mulberries?','Vad är torkade vita mullbär?'],paragraphs:[
    ['White mulberries grow on the mulberry tree. The fresh berries are soft and they do not travel well. For this reason, most white mulberries are sold dried.','Vita mullbär växer på mullbärsträdet. De färska bären är mjuka och tål inte transport. Därför säljs de flesta vita mullbär torkade.'],
    ['The dried berries are light brown to cream in colour. They are soft and chewy, and the taste is sweet, similar to honey and fig. Our dried white mulberries are 100% natural, with no added sugar.','De torkade bären är ljusbruna till krämfärgade. De är mjuka och sega, och smaken är söt och påminner om honung och fikon. Våra torkade vita mullbär är 100 % naturliga, utan tillsatt socker.']]},
   {heading:['How to use them','Så kan du använda dem'],paragraphs:[
    ['Snacks: eat them as they are, or mix them with nuts in a trail mix.','Snacks: ät dem som de är, eller blanda dem med nötter i en nötmix.'],
    ['Breakfast: add them to muesli, granola, porridge or yoghurt.','Frukost: tillsätt dem i müsli, granola, gröt eller yoghurt.'],
    ['Bakery: use them in bread, buns, cookies and energy bars, like raisins.','Bageri: använd dem i bröd, bullar, kakor och energibars, på samma sätt som russin.'],
    ['Retail: they are a good addition to a dried fruit shelf, because many customers look for new products.','Butik: de är ett bra komplement på hyllan för torkad frukt, eftersom många kunder letar efter nya produkter.']]},
   {heading:['Storage and buying','Lagring och inköp'],paragraphs:[
    ['Store dried mulberries in a cool, dry place in a closed pack. Ask for a sample and the full specification before you order. Tell us the quantity and the packaging that you need.','Förvara torkade mullbär på en sval, torr plats i en stängd förpackning. Be om prov och fullständig specifikation innan du beställer. Berätta vilken mängd och förpackning du behöver.']]},
  ],
 },
];
export const articlePath=(lang:string,slug:string)=>`/${lang}/articles/${slug}`;
