// Indhold til Varmepumpezonen.dk
// -----------------------------------------------------------------------------
// 1 pillar-guide + 10 supportartikler. Body holdes som HTML-strenge, så vi
// undgår ekstra content-collection-opsætning. Al intern linking (pillar ↔
// support) sker via slugs, der resolves til URL'er af helperne nederst.
//
// Priser, tilskud og tekniske tal er tjekket 27/12-2026 hos SparEnergi
// (Energistyrelsen), skat.dk, KEFM og Heatnow.dk.

export interface Faq {
  q: string;
  a: string;
}

export interface Article {
  slug: string;
  /** Ren SERP-titel UDEN brand-suffix. */
  title: string;
  description: string;
  /** Kort emne-label til kort og brødkrummer. */
  category: string;
  hero: { file: string };
  /** ISO-dato (YYYY-MM-DD). */
  updated: string;
  readMinutes: number;
  /** Kort manchet til oversigtskort. */
  excerpt: string;
  /** Brødtekst som HTML. */
  body: string;
  faq: Faq[];
  /** Slugs på relaterede artikler (support ↔ pillar). */
  related: string[];
  pillar?: boolean;
}

import { PHOTOS, photoSrc, creditHtml } from "./photos";

/** In-body figur fra Wikimedia Commons med synlig kreditering. */
function fig(file: string, caption: string): string {
  const alt = PHOTOS[file].alt;
  return `<figure><img src="${photoSrc(file)}" alt="${alt}" width="1200" height="800" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/images/fallback.svg';this.classList.add('photo--fallback')"/><figcaption>${caption} ${creditHtml(file)}</figcaption></figure>`;
}

/** Partner-ads-link (partnerid 22327, uid = sitet) med korrekt rel. */
function pa(bannerid: number, url: string, text: string): string {
  return `<a href="https://www.partner-ads.com/dk/klikbanner.php?partnerid=22327&amp;bannerid=${bannerid}&amp;uid=varmepumpezonen&amp;htmlurl=${encodeURIComponent(url)}" target="_blank" rel="sponsored nofollow noopener">${text}</a>`;
}
const H = (slug: string) => `https://heatnow.dk/produkt/${slug}/`;

/** Officiel kilde (ingen annonce). */
function ext(url: string, text: string): string {
  return `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
}
const SE = "https://sparenergi.dk/privat/";
const PULJE = SE + "soeg-tilskud/varm-op-til-soege-tilskud-til-en-varmepumpe";
const SKAT = "https://skat.dk/borger/fradrag/servicefradrag/haandvaerkerfradrag";
const AFTALE = "https://www.kefm.dk/aktuelt/nyheder/2026/nov/ny-aftale-skal-goere-danmark-groennere-i-stuerne-og-paa-vejene";

/** Produktboks med konkrete luft-til-luft varmepumper hos Heatnow. */
function heatnowBox(items: [string, string, string][]): string {
  return `<aside class="partner-box"><p class="partner-box__title">Luft-til-luft varmepumper du kan købe</p><ul>${items
    .map(([slug, name, note]) => `<li>${pa(114836, H(slug), name)} — ${note}</li>`)
    .join("")}</ul><p class="partner-box__note">Priser set 27. december 2026. Links til Heatnow.dk er annoncelinks; vi får en lille provision, hvis du køber. Prisen er den samme for dig.</p></aside>`;
}

const PILLAR_LINK =
  '<a href="/varmepumpe-guide/">den store varmepumpe-guide</a>';

const UPDATED = "2026-12-27";

// ===========================================================================
// PILLAR
// ===========================================================================
const pillar: Article = {
  slug: "varmepumpe-guide",
  pillar: true,
  title: "Varmepumpe: Komplet guide til typer, pris og tilskud",
  description:
    "Luft-til-luft, luft-til-vand eller jordvarme? Se hvad de koster, hvad du kan spare, reglerne for støj og eftersyn, og hvordan tilskuddet ser ud i 2027.",
  category: "Guide",
  hero: { file: "Air_Source_Heat_Pump_-_Vailliant_aroTherm_Plus_on_a_terraced_house.jpg" },
  updated: UPDATED,
  readMinutes: 7,
  excerpt:
    "Typer, priser, besparelser, tilskud, støj og eftersyn samlet ét sted.",
  faq: [
    {
      q: "Hvad koster en varmepumpe?",
      a: "SparEnergi angiver 15.000–30.000 kr. inkl. installation for en luft-til-luft varmepumpe, typisk 100.000–130.000 kr. for luft-til-vand og typisk 130.000–200.000 kr. for jordvarme.",
    },
    {
      q: "Hvor meget kan jeg spare med en varmepumpe?",
      a: "I forhold til opvarmning med el eller gas angiver SparEnergi op til 70 % for luft-til-vand og jordvarme og op til 40 % for luft-til-luft. Din egen besparelse afhænger af hus, forbrug og priser.",
    },
    {
      q: "Kan man få tilskud til en varmepumpe lige nu?",
      a: "Nej. Varmepumpepuljen er lukket, fordi alle midler er givet ud. Den forventes at åbne igen i 1. kvartal 2027. I 2026 var tilskuddet 27.000 kr.",
    },
    {
      q: "Hvilken varmepumpe passer til mit hus?",
      a: "Har du radiatorer eller gulvvarme med vand, kan du vælge luft-til-vand eller jordvarme. Har du ikke et vandbårent anlæg, eller skal du varme et sommerhus, er luft-til-luft oplagt.",
    },
  ],
  related: [
    "luft-til-luft-vs-luft-til-vand",
    "varmepumpe-pris-montering-2026",
    "varmepumpe-tilskud-fradrag-2026",
    "dimensionering-af-varmepumpe",
    "bedste-varmepumpe-maerker",
    "faa-3-tilbud-tjekliste",
  ],
  body: `
<p class="lead">En varmepumpe flytter varme fra luften eller jorden ind i huset og bruger kun strøm til at flytte den. Her får du de tre typer, priserne, reglerne og status på tilskuddet, så du ved, hvad du skal spørge installatøren om.</p>

<h2 id="hvad-er-en-varmepumpe">Hvorfor en varmepumpe er billig i drift</h2>
<p>En varmepumpe producerer ${ext(SE + "tid-til-skifte-varmekilde/installation-og-placering-af-varmepumpe", "3 til 6 kWh varme med 1 kWh el")}. Den virker også i kolde perioder, fordi der altid er energi i luft og jord. Jo lavere temperatur vandet til radiatorer eller gulvvarme skal have, desto mere effektivt kører den.</p>
${fig("Heat_pump_on_a_wall.jpg", "Indedelen til en luft-til-luft varmepumpe sidder højt på væggen.")}

<h2 id="typer">De tre typer varmepumper</h2>
<h3 id="luft-luft">1. Luft-til-luft varmepumpe</h3>
<p>Henter varme fra udeluften og blæser den ind i rummet. Den kræver ikke radiatorer, men den laver ikke varmt brugsvand, og varmen kommer først og fremmest i det rum, hvor indedelen hænger. God til sommerhuset eller som supplement i helårshuset. Læs mere i sammenligningen af <a href="/artikler/luft-til-luft-vs-luft-til-vand/">luft-til-luft og luft-til-vand</a>.</p>
<h3 id="luft-vand">2. Luft-til-vand varmepumpe</h3>
<p>Henter også varme fra udeluften, men sender den ud i radiatorer eller gulvvarme og laver varmt vand. Den kræver et vandbårent anlæg og plads til en udedel.</p>
<h3 id="jordvarme">3. Jordvarme (væske-til-vand)</h3>
<p>Henter varmen fra slanger i jorden og giver lidt mere varme for pengene end luft-til-vand. Der er ingen støjende udedel. Vandrette slanger kræver mindst 300 m² ubebygget grund. ${ext(SE + "saadan-faar-du-jordvarmepumpe", "Vertikal jordvarme")} bores typisk 100–200 meter ned og kræver kun omkring 1 m², men den er dyrere, og kommunen giver oftere afslag på grund af hensynet til drikkevandet. Al jordvarme skal godkendes af kommunen, før arbejdet går i gang.</p>

<figure><table>
<thead><tr><th>Type</th><th>Typisk pris at etablere</th><th>Spar op til (mod el eller gas)</th><th>Varmt vand</th></tr></thead>
<tbody>
<tr><td>Luft-til-luft</td><td>15.000–40.000 kr.</td><td>40 %</td><td>Nej</td></tr>
<tr><td>Luft-til-vand</td><td>100.000–130.000 kr.</td><td>70 %</td><td>Ja</td></tr>
<tr><td>Jordvarme</td><td>130.000–200.000 kr.</td><td>70 %</td><td>Ja</td></tr>
</tbody>
</table><figcaption>Kilde: ${ext(SE + "tid-til-skifte-varmekilde/hvilken-type-varmepumpe-skal-du-vaelge", "SparEnergis guide til valg af varmepumpe")}. Det nederste af prisspændet for luft-til-luft stammer fra SparEnergis side om den type.</figcaption></figure>

<h2 id="pris">Hvad koster en varmepumpe?</h2>
<p>Priserne i tabellen dækker hele etableringen. Vertikal jordvarme koster typisk 250.000–350.000 kr., mens vandret jordvarme ligger omkring 150.000 kr. Hvad der skal stå i regningen, kan du se i <a href="/artikler/varmepumpe-pris-montering-2026/">prisoversigten for varmepumper inkl. montering</a>.</p>

<h2 id="tilskud">Tilskud og fradrag</h2>
<h3 id="varmepumpepuljen">Varmepumpepuljen</h3>
<p>Puljen er ${ext(PULJE, "lukket for ansøgninger")}, fordi alle midler er givet ud. Den forventes at åbne igen i 1. kvartal 2027, og der er ${ext(AFTALE, "aftalt 267,5 millioner kr. til puljen i 2027")}. I 2026 var tilskuddet 27.000 kr. til både luft-til-vand og jordvarme. Du må ikke indgå en bindende aftale, før du har fået tilsagn.</p>
<h3 id="haandvaerkerfradrag">Håndværkerfradraget</h3>
<p>${ext(SKAT, "Håndværkerfradraget")} er op til 9.200 kr. pr. person i 2027 (9.000 kr. i 2026) og gælder kun arbejdsløn. Værdien i sparet skat er ca. 26 %. Får du tilskud fra puljen, må du ikke også bruge fradraget på samme projekt. Alle detaljer står i guiden til <a href="/artikler/varmepumpe-tilskud-fradrag-2026/">tilskud og fradrag til varmepumpe</a>.</p>

<h2 id="stoerrelse">Hvor stor skal den være?</h2>
<p>Størrelsen skal passe til husets varmebehov, og det bør installatøren vurdere ud fra netop dit hus. Læs, hvad du skal have svar på, i guiden til <a href="/artikler/dimensionering-af-varmepumpe/">dimensionering af varmepumpe</a>.</p>

<h2 id="fjernvarme">Varmepumpe eller fjernvarme?</h2>
<p>Tjek først, om der er eller planlægges fjernvarme på din adresse. I så fald kan du ikke få tilskud fra Varmepumpepuljen til en varmepumpe.</p>

<h2 id="vaelg">Sådan kommer du fra idé til installation</h2>
<ol>
<li><strong>Se på dit varmeanlæg.</strong> Vandbårne radiatorer eller gulvvarme peger på luft-til-vand eller jordvarme.</li>
<li><strong>Tjek grunden.</strong> Der skal være plads til udedel eller jordslanger, og lokalplan eller servitutter kan stille krav.</li>
<li><strong>Vælg model.</strong> Varmepumperne på ${ext("https://sparenergi.dk/varmepumpelisten", "Energistyrelsens varmepumpeliste")} overholder lovkravene og er testet af et uafhængigt laboratorium.</li>
<li><strong>Hent flere tilbud</strong> fra VE-godkendte installatører. Brug <a href="/artikler/faa-3-tilbud-tjekliste/">tjeklisten til varmepumpetilbud</a>.</li>
<li><strong>Søg tilskud</strong>, når puljen åbner, og vent på tilsagn, før du bestiller.</li>
</ol>
<p>Du må ikke selv installere en varmepumpe. Du må gerne selv bygge afskærmning om udedelen og gøre klar til gravearbejdet.</p>

<h2 id="stoej-placering">Støj og placering</h2>
<p>Udedelen må højst støje med 35 dB i skellet mod naboen. Få installatøren til at regne på placeringen, og læs rådene om <a href="/artikler/stoej-fra-varmepumpe/">støj fra varmepumpe</a>.</p>

<h2 id="vedligehold">Vedligehold og eftersyn</h2>
<p>En varmepumpe kræver ikke meget, men filtre skal holdes rene, udedelen skal være fri for blade og sne, og et årligt serviceeftersyn er en god idé. Nogle anlæg har lovpligtigt eftersyn. Se reglerne under <a href="/artikler/varmepumpe-drift-vedligehold/">drift og vedligehold af varmepumpe</a>.</p>
`,
};

// ===========================================================================
// SUPPORT-ARTIKLER
// ===========================================================================
const supports: Article[] = [
  {
    slug: "luft-til-luft-vs-luft-til-vand",
    title: "Luft-til-luft vs. luft-til-vand varmepumpe: Hvad skal du vælge?",
    description:
      "Se forskellen på luft-til-luft og luft-til-vand varmepumpe: pris, besparelse, varmt vand, tilskud og hvilket hus de passer til.",
    category: "Typer",
    hero: { file: "Heat_pump_on_a_wall.jpg" },
    updated: UPDATED,
    readMinutes: 4,
    excerpt:
      "De to typer forveksles ofte. Her er forskellen, og hvem der bør vælge hvad.",
    related: ["varmepumpe-guide", "varmepumpe-pris-montering-2026", "dimensionering-af-varmepumpe"],
    faq: [
      {
        q: "Kan en luft-til-luft varmepumpe lave varmt vand?",
        a: "Nej. Den afgiver kun varm luft til rummet. En luft-til-vand varmepumpe kan lave varmt brugsvand.",
      },
      {
        q: "Er luft-til-luft nok til at opvarme hele huset?",
        a: "Sjældent alene. Den varmer især det rum, hvor den sidder. Varmen breder sig mest til andre rum, hvis der er direkte forbindelse eller åbne døre.",
      },
    ],
    body: `
<p class="lead">Navnene ligner hinanden, men forskellen er stor: luft-til-luft varmer <em>luften</em> i et rum, mens luft-til-vand varmer <em>vandet</em> til radiatorer, gulvvarme og haner.</p>

<h2>Sådan virker de</h2>
<p>Begge typer henter varme fra udeluften og har en udedel. Forskellen er, hvordan varmen afleveres:</p>
<ul>
<li><strong>Luft-til-luft</strong> blæser varm luft ind gennem en indedel, typisk på væggen. Den skal ikke kobles til radiatorer og kan derfor erstatte elpaneler.</li>
<li><strong>Luft-til-vand</strong> kobles på husets vandbårne anlæg og laver også varmt brugsvand.</li>
</ul>
${fig("Air_Source_Heat_Pump_-_Vailliant_aroTherm_Plus_on_a_terraced_house.jpg", "Udedel til en luft-til-vand varmepumpe.")}

<h2>Pris og besparelse</h2>
<p>En luft-til-luft varmepumpe inkl. installation koster ifølge ${ext(SE + "tid-til-skifte-varmekilde/bliv-klogere-paa-luft-til-luft-varmepumpen", "SparEnergi")} 15.000–30.000 kr. og giver 4–6 gange mere varme for pengene end traditionel elvarme. En luft-til-vand varmepumpe koster typisk 100.000–130.000 kr. SparEnergi angiver en besparelse på op til 40 % for luft-til-luft og op til 70 % for luft-til-vand i forhold til el eller gas.</p>

${heatnowBox([['cooper-hunter-arctic-9k-pakkepris','Cooper & Hunter Arctic 9k','8.985 kr. inkl. standardmontering (Jylland, Fyn og Sjælland)'],['cooper-hunter-arctic-12k-pakkepris','Cooper & Hunter Arctic 12k','9.285 kr. inkl. standardmontering (Jylland, Fyn og Sjælland)'],['daikin-perfera-25','Daikin Perfera 25','10.595 kr. uden montering, SCOP 5,2'],['panasonic-nz25yke-1','Panasonic NZ25YKE-1','7.995 kr. uden montering, SCOP 5,0']])}

<h2>Tilskud og fradrag</h2>
<p>Varmepumpepuljen har kun givet tilskud til luft-til-vand og jordvarme, ikke til luft-til-luft. Håndværkerfradraget kan derimod også bruges på arbejdslønnen til en luft-til-luft varmepumpe. Se reglerne for <a href="/artikler/varmepumpe-tilskud-fradrag-2026/">tilskud og fradrag</a>.</p>

<h2>Hvem bør vælge hvad?</h2>
<p><strong>Vælg luft-til-luft,</strong> hvis du ikke har radiatorer eller gulvvarme med vand, vil supplere opvarmningen eller skal holde et <a href="/artikler/varmepumpe-til-sommerhus/">sommerhus</a> lunt. <strong>Vælg luft-til-vand,</strong> hvis du har et vandbårent anlæg og vil af med olie, gas, elvarme eller træpillefyr, så både varme og varmt vand kommer fra samme anlæg.</p>
<p>Jordvarme er det tredje alternativ. Alle tre typer er beskrevet i ${PILLAR_LINK}.</p>
`,
  },
  {
    slug: "varmepumpe-til-sommerhus",
    title: "Varmepumpe til sommerhus: Guide til den rette løsning",
    description:
      "Varmepumpe til sommerhuset: pris, hvor meget den dækker, frostsikring, kystnære huse og støjgrænsen mod naboen.",
    category: "Anvendelse",
    hero: { file: "Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg" },
    updated: UPDATED,
    readMinutes: 4,
    excerpt:
      "Sådan vælger du en varmepumpe, der kan holde sommerhuset frostfrit og lunt.",
    related: ["varmepumpe-guide", "luft-til-luft-vs-luft-til-vand", "stoej-fra-varmepumpe"],
    faq: [
      {
        q: "Hvilken varmepumpe er bedst til et sommerhus?",
        a: "SparEnergi peger på luft-til-luft som den oplagte løsning til sommerhuset. Vælg energimærke A+++ og en model, der duer i dansk vintervejr.",
      },
      {
        q: "Kan en varmepumpe stå tændt i sommerhuset, når det er tomt?",
        a: "Ja. Skal den holde huset frostfrit, skal den kunne indstilles til en fast temperatur på 8–12 °C.",
      },
    ],
    body: `
<p class="lead">Et sommerhus står ofte tomt, skal holdes fri for frost og gerne være lunt, når I kommer. Det kan en varmepumpe klare, hvis du vælger den rigtige model.</p>

<h2>Luft-til-luft er det oplagte valg</h2>
<p>En varmepumpe i sommerhuset kan typisk dække ${ext(SE + "tid-til-skifte-varmekilde/faa-en-luft-til-luft-varmepumpe-i-sommerhuset", "op til 75 % af varmeforbruget")}, og en <a href="/artikler/luft-til-luft-vs-luft-til-vand/">luft-til-luft varmepumpe</a> giver 4–6 gange mere varme for pengene end elvarme. Prisen inkl. installation er 15.000–30.000 kr. Den kræver ingen radiatorer, men den varmer ikke brugsvandet, og varmen kommer i det rum, hvor den er sat op.</p>

<h2>Frostsikring og fjernstyring</h2>
<p>Vil I holde huset frostfrit, så vælg en model, der kan indstilles til en fast temperatur på 8–12 °C. Med fjernstyring kan I tænde for varmen hjemmefra, så huset er lunt ved ankomst.</p>
${fig("Ecodan_outdoor_unit_in_the_snow.jpg", "Udedelen arbejder også i snevejr og skal holdes fri.")}

<h2>Det skal du bede håndværkeren om</h2>
<ul>
<li>Energimærke A+++.</li>
<li>En model, der kan klare lange vinterperioder ved for eksempel -10 °C.</li>
<li>Er huset tæt på kysten: en udedel i rustfrit stål eller med vejrbestandig coating, gerne placeret væk fra havet.</li>
<li>En VE-godkendt installatør.</li>
</ul>

<h2>Støj mod naboen</h2>
<p>Udedelen må højst støje med 35 dB i skellet. Indedelen kan afgive en svag susen, så den skal helst ikke sidde tæt på spisebord eller sofa. Læs mere om <a href="/artikler/stoej-fra-varmepumpe/">støj fra varmepumper</a>.</p>
`,
  },
  {
    slug: "varmepumpe-pris-montering-2026",
    title: "Varmepumpe pris inkl. montering",
    description:
      "Hvad koster en varmepumpe inkl. montering? Se prisniveauet for luft-til-luft, luft-til-vand og jordvarme og hvad tilbuddet skal indeholde.",
    category: "Pris",
    hero: { file: "Outdoor_air_conditioner_unit_installed_in_residential_garden_space.jpg" },
    updated: UPDATED,
    readMinutes: 4,
    excerpt:
      "Prisniveauet for de tre typer, konkrete modeller og hvad der skal med i tilbuddet.",
    related: ["varmepumpe-guide", "varmepumpe-tilskud-fradrag-2026", "faa-3-tilbud-tjekliste"],
    faq: [
      {
        q: "Hvad koster en luft-til-vand varmepumpe inkl. montering?",
        a: "SparEnergi angiver typisk 100.000–130.000 kr. at etablere.",
      },
      {
        q: "Er montering med i annoncerede priser?",
        a: "Ikke altid. Hos Heatnow er priserne på luft-til-vand anlæg for selve anlægget, og montering kommer oveni. Bed om en samlet pris.",
      },
    ],
    body: `
<p class="lead">Prisen består af selve anlægget og arbejdet med at sætte det op. Sammenlign derfor altid samlede priser.</p>

<h2>Typiske priser at etablere</h2>
<ul>
<li><strong>Luft-til-luft:</strong> 15.000–30.000 kr. inkl. installation ifølge SparEnergis side om typen (deres oversigtsguide siger 30.000–40.000 kr.).</li>
<li><strong>Luft-til-vand:</strong> typisk 100.000–130.000 kr.</li>
<li><strong>Jordvarme:</strong> typisk 130.000–200.000 kr. Vertikal jordvarme typisk 250.000–350.000 kr.</li>
</ul>
<p>Kilde: ${ext(SE + "tid-til-skifte-varmekilde/hvilken-type-varmepumpe-skal-du-vaelge", "SparEnergi")}. Alene anlægget til luft-til-vand starter ved 35.995 kr. uden montering i ${pa(114836, "https://heatnow.dk/shop/luft-til-vand/", "Heatnows udvalg af luft-til-vand varmepumper")} (annoncelink, set 27. december 2026).</p>

${heatnowBox([['cooper-hunter-supreme-12','Cooper & Hunter Supreme 12','6.995 kr. uden montering, SCOP 5,1'],['mitsubishi-ln25-varmepumpe','Mitsubishi MSZ-LN25 Hero','11.195 kr. uden montering, SCOP 5,2'],['daikin-nepura-perfera-30','Daikin Nepura Perfera 30','12.795 kr. uden montering, lydniveau ned til ca. 19 dB']])}

<h2>Det skal tilbuddet vise</h2>
<p>Bed om, at hver post står for sig: anlægget, varmtvandsbeholder, rørføring til varmeanlægget, el-arbejde, fjernelse af det gamle fyr eller tanken, indregulering og service. Nye varmepumper skal have egen elmåler, og en elpatron skal have timetæller.</p>
${fig("Air_Source_Heat_Pump_-_Vailliant_aroTherm_Plus_on_a_terraced_house.jpg", "En luft-til-vand udedel på sit fundament.")}

<h2>Hvad påvirker prisen?</h2>
<ul>
<li>Husets varmebehov og dermed anlæggets størrelse. Se <a href="/artikler/dimensionering-af-varmepumpe/">dimensionering</a>.</li>
<li>Om radiatorerne er store nok til en lav vandtemperatur, se <a href="/artikler/varmepumpe-i-gamle-huse/">varmepumpe i gamle huse</a>.</li>
<li>Mærke og model, se <a href="/artikler/bedste-varmepumpe-maerker/">sådan vælger du mærke</a>.</li>
<li>Om jordslangerne lægges vandret eller bores lodret.</li>
</ul>

<h2>Tilskud eller fradrag</h2>
<p>Tilskuddet fra Varmepumpepuljen var 27.000 kr. i 2026. Håndværkerfradraget sparer dig ca. 26 % af den fradragsberettigede arbejdsløn, højst 9.200 kr. pr. person i 2027. Du kan ikke få begge dele til samme projekt. Se <a href="/artikler/varmepumpe-tilskud-fradrag-2026/">reglerne for tilskud og fradrag</a>.</p>
`,
  },
  {
    slug: "varmepumpe-tilskud-fradrag-2026",
    title: "Varmepumpe: Tilskud og fradrag i 2026 og 2027",
    description:
      "Varmepumpepuljen er lukket og forventes åben igen i 1. kvartal 2027. Se krav, hvad du ikke må før tilsagn, og håndværkerfradraget i 2027.",
    category: "Tilskud",
    hero: { file: "Ecodan_outdoor_unit_in_the_snow.jpg" },
    updated: UPDATED,
    readMinutes: 4,
    excerpt:
      "Status på Varmepumpepuljen, kravene og håndværkerfradraget.",
    related: ["varmepumpe-guide", "varmepumpe-pris-montering-2026", "faa-3-tilbud-tjekliste"],
    faq: [
      {
        q: "Er Varmepumpepuljen åben lige nu?",
        a: "Nej. Alle midler er givet ud, og puljen forventes at åbne igen i 1. kvartal 2027.",
      },
      {
        q: "Hvor meget var varmepumpetilskuddet i 2026?",
        a: "27.000 kr. til både luft-til-vand og væske-til-vand varmepumper i boliger under 400 m².",
      },
      {
        q: "Kan jeg få både tilskud og håndværkerfradrag?",
        a: "Ikke til samme projekt. Søger du tilskud til en varmepumpe gennem Energistyrelsen, må du ikke få støtte til samme projekt fra andre offentlige ordninger, heller ikke håndværkerfradraget.",
      },
    ],
    body: `
<p class="lead">Der er to ordninger at kende: Varmepumpepuljen og håndværkerfradraget. Du skal vælge en af dem til det enkelte projekt.</p>

<h2>Status på Varmepumpepuljen</h2>
<p>Puljen er ${ext(PULJE, "lukket for ansøgninger")}, fordi der er givet tilsagn for alle midler. Den ${ext(PULJE + "/faq-varmepumpepulje", "forventes at åbne igen i 1. kvartal 2027")}. Regeringen har med Alternativet og Enhedslisten ${ext(AFTALE, "aftalt 267,5 millioner kr. til puljen i 2027")}. Ansøgninger afgøres efter først til mølle.</p>
<p>I 2026 var tilskuddet ${ext("https://ens.dk/presse/varmepumpepuljen-aabner-igen-200-mio-kr-skal-hjaelpe-flere-vaek-fra-olie-og-gas", "27.000 kr.")}. Puljen lukkede 11. maj 2026 og åbnede igen 2. juli med 200 millioner kr. ekstra. Vi ved endnu ikke, hvor stort tilskuddet bliver i 2027.</p>

<h2>Kravene i puljen</h2>
<ul>
<li>Huset er en helårsbolig, og du ejer det selv.</li>
<li>Det opvarmes med oliefyr, gasfyr, elvarme eller biokedel, for eksempel træpillefyr.</li>
<li>Der er hverken fjernvarme eller planlagt fjernvarme.</li>
<li>Du er ikke allerede i gang med skiftet og har for eksempel ikke accepteret et bindende tilbud.</li>
<li>Du skifter til luft-til-vand eller jordvarme.</li>
</ul>
<p>Du må gerne tale med installatører og indhente tilbud, før du søger. Du må bare ikke indgå en bindende aftale, bestille materialer, betale eller sætte arbejdet i gang, før du har fået tilsagn. Tilskuddet udbetales, når varmepumpen er installeret og betalt.</p>
${fig("Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg", "Udedel placeret i haven.")}

<h2>Håndværkerfradraget</h2>
<p>${ext(SKAT, "Håndværkerfradraget")} er op til 9.000 kr. pr. person i 2026 og 9.200 kr. i 2027. Du kan kun få fradrag for arbejdsløn, ikke for materialer, og du skal betale elektronisk, ikke kontant. Det gælder både helårsbolig og fritidsbolig og dækker installation, reparation og service af varmepumper, også luft-til-luft. Værdien er ca. 26 %: betaler du 3.000 kr. i arbejdsløn, sparer du omkring 780 kr. i skat.</p>

<h2>Afkobling af gas</h2>
<p>Den samme aftale forlænger Afkoblingsordningen, der dækker udgiften til at koble gasfyret fra, i 2027 med 210 millioner kr.</p>

<h2>Næste skridt</h2>
<p>Få tilbud nu, men skriv ikke under. Så er du klar, når puljen åbner. Brug <a href="/artikler/faa-3-tilbud-tjekliste/">tjeklisten til tilbud</a>.</p>
`,
  },
  {
    slug: "bedste-varmepumpe-maerker",
    title: "Bedste varmepumpe-mærker: Sådan vælger du",
    description:
      "Hvilket mærke varmepumpe skal du vælge? Se hvad du skal sammenligne: energimærke, SCOP, støj, vinterdrift og installatør.",
    category: "Mærker",
    hero: { file: "Air_Source_Heat_Pump_-_Vailliant_aroTherm_Plus_on_a_terraced_house.jpg" },
    updated: UPDATED,
    readMinutes: 4,
    excerpt:
      "Vælg model efter målbare krav frem for logo.",
    related: ["varmepumpe-guide", "stoej-fra-varmepumpe", "varmepumpe-drift-vedligehold"],
    faq: [
      {
        q: "Hvilket mærke varmepumpe er bedst?",
        a: "Vi udnævner ikke et vindermærke. Sammenlign energimærke, SCOP og lydniveau for den konkrete model, og vælg en model, installatøren kan servicere.",
      },
      {
        q: "Hvor kan jeg se testede varmepumper?",
        a: "På Energistyrelsens varmepumpeliste. Modellerne dér overholder lovkravene og er testet af et uafhængigt testlaboratorium.",
      },
    ],
    body: `
<p class="lead">Samme mærke laver både små og store, billige og dyre modeller. Sammenlign derfor modellen, ikke logoet.</p>

<h2>Det skal du sammenligne</h2>
<ul>
<li><strong>Energimærke:</strong> SparEnergi anbefaler A++ eller bedre til luft-til-vand og jordvarme og A+++ for den største besparelse med luft-til-luft.</li>
<li><strong>SCOP:</strong> hvor mange kWh varme du får pr. kWh el over et år. EU's mindstekrav til luft-til-vand er 2,83 med radiatorer og 3,2 med gulvvarme.</li>
<li><strong>Frekvensreguleret kompressor:</strong> giver højere effektivitet og længere levetid.</li>
<li><strong>Vinterdrift:</strong> modellen skal kunne klare lange perioder ved for eksempel -10 °C.</li>
<li><strong>Støj:</strong> udedelen må højst give 35 dB i skel. Se <a href="/artikler/stoej-fra-varmepumpe/">støj fra varmepumpe</a>.</li>
</ul>
<p>Slå modellen op på ${ext("https://sparenergi.dk/varmepumpelisten", "Energistyrelsens varmepumpeliste")}, før du siger ja.</p>

${heatnowBox([['daikin-perfera-25','Daikin Perfera 25','SCOP 5,2, 10.595 kr. uden montering'],['panasonic-hz25zke-varmepumpe','Panasonic HZ25ZKE','lydniveau ned til 18 dB, 10.595 kr. uden montering'],['mitsubishi-ln25-varmepumpe','Mitsubishi MSZ-LN25 Hero','SCOP 5,2, 11.195 kr. uden montering'],['cooper-hunter-supreme-12','Cooper & Hunter Supreme 12','SCOP 5,1, 6.995 kr. uden montering']])}

${fig("Heat_pump_on_a_wall.jpg", "Indedelen hænger fremme i rummet, så udseende og lyd betyder noget.")}

<h2>Installatøren tæller også</h2>
<p>Brug en VE-godkendt installatør. Spørg, om firmaet selv kan servicere modellen, og få gennemgået styringen, når anlægget er sat op. Alle tre typer er forklaret i ${PILLAR_LINK}.</p>
`,
  },
  {
    slug: "stoej-fra-varmepumpe",
    title: "Støj fra varmepumpe: Grænsen ved skel og god placering",
    description:
      "Udedelen må højst støje med 35 dB i skel. Se hvordan du placerer varmepumpen, og hvad du selv må gøre for at dæmpe støjen.",
    category: "Drift",
    hero: { file: "Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg" },
    updated: UPDATED,
    readMinutes: 3,
    excerpt:
      "Reglen ved skel og rådene om placering.",
    related: ["varmepumpe-guide", "varmepumpe-til-sommerhus", "bedste-varmepumpe-maerker"],
    faq: [
      {
        q: "Hvor meget må en varmepumpe støje ved naboskel?",
        a: "Udedelen må højst støje med 35 dB ind mod naboen.",
      },
      {
        q: "Støjer jordvarme?",
        a: "Jordvarme har ingen udedel, der udsender støj til omgivelserne.",
      },
    ],
    body: `
<p class="lead">Luft-til-luft og luft-til-vand varmepumper har en udedel, der kan høres. Placeringen afgør, om den generer dig selv eller naboen.</p>

<h2>Grænsen er 35 dB i skel</h2>
<p>Udedelen må ${ext(SE + "tid-til-skifte-varmekilde/installation-og-placering-af-varmepumpe", "højst støje med 35 dB ind mod naboen")}. På samme side hos SparEnergi ligger en støjberegner til luft-til-vand, hvor du kan se, hvordan lyden breder sig. Tjek også, om der står krav om varmepumper i lokalplan eller servitutter.</p>

<h2>Sådan holder du støjen nede</h2>
<ul>
<li>Lad installatøren finde placeringen og regne på støjen, før anlægget sættes op.</li>
<li>Tænk på både naboens og jeres egne soveværelser og terrasser.</li>
<li>Byg eventuelt afskærmning rundt om udedelen. Det må du gerne selv, men luften skal stadig kunne komme til og fra.</li>
<li>Indedelen på en luft-til-luft varmepumpe kan suse svagt, så sæt den ikke lige ved sofa eller spisebord.</li>
<li>Kommer der mere støj end normalt, så få installatøren til at se på anlægget.</li>
</ul>
${fig("Outdoor_air_conditioner_unit_installed_in_residential_garden_space.jpg", "Udedel op mod en stenvæg.")}

<h2>Vil du helt undgå udedelen?</h2>
<p>Så er jordvarme alternativet. Det koster mere at etablere, typisk 130.000–200.000 kr. Se hele billedet i ${PILLAR_LINK}, eller sammenlign modellers lydniveau under <a href="/artikler/bedste-varmepumpe-maerker/">valg af mærke og model</a>.</p>
`,
  },
  {
    slug: "varmepumpe-i-gamle-huse",
    title: "Varmepumpe i gamle huse: Hvad kræver det?",
    description:
      "Varmepumpe i et ældre hus: radiatorer, vandtemperatur, efterisolering og hvad installatøren skal undersøge.",
    category: "Anvendelse",
    hero: { file: "Air_Source_Heat_Pump_-_Vailliant_aroTherm_Plus_on_a_terraced_house.jpg" },
    updated: UPDATED,
    readMinutes: 3,
    excerpt:
      "Vandtemperaturen og radiatorerne afgør, hvor billigt den kører.",
    related: ["varmepumpe-guide", "dimensionering-af-varmepumpe", "varmepumpe-pris-montering-2026"],
    faq: [
      {
        q: "Skal jeg have gulvvarme for at få en varmepumpe?",
        a: "Nej. Luft-til-vand og jordvarme kan også bruge radiatorer, men de arbejder bedst med store radiatorer eller gulvvarme.",
      },
      {
        q: "Skal jeg isolere først?",
        a: "Det er ikke et krav, men mindre varmetab betyder, at anlægget skal levere mindre varme. Tag det op, før størrelsen vælges.",
      },
    ],
    body: `
<p class="lead">Et ældre hus kan godt varmes med en varmepumpe. Det afgørende er, hvor varmt vandet skal være for at holde rummene lune.</p>

<h2>Lav vandtemperatur giver billigere drift</h2>
<p>En varmepumpe er mest effektiv, når vandet, den producerer, er så koldt som muligt. Derfor fungerer luft-til-vand og jordvarme ${ext(SE + "saadan-faar-du-jordvarmepumpe", "bedst med gulvvarme eller store radiatorer")}. Bed installatøren gennemgå radiatorerne rum for rum og sige, hvilke der eventuelt er for små.</p>

<h2>Se på isoleringen</h2>
<p>Før varmepumpen kommer i spil, er det værd at se på loft og hulmur. Du kan få ${pa(105348, "https://www.danskisolering.dk/efterisolering", "et gratis isoleringstjek hos Dansk Isolering")} (annoncelink). Deres priser starter ved 125 kr. pr. m² for loft og 150 kr. pr. m² for hulmur inkl. moms.</p>
${fig("Ecodan_outdoor_unit_in_the_snow.jpg", "Udedel i frostvejr.")}

<h2>Elpatronen</h2>
<p>De fleste varmepumper har en elpatron, der hjælper, når der skal ekstra meget varme til. Den er dyr i drift. Spørg installatøren, hvornår den forventes at koble ind i netop dit hus.</p>

<h2>Regn på det samlede projekt</h2>
<p>Tag nye radiatorer og isolering med i regnestykket sammen med <a href="/artikler/varmepumpe-pris-montering-2026/">prisen på anlægget</a>. Håndværkerfradraget kan bruges på arbejdsløn til både isolering og radiatorer. Hele overblikket får du i ${PILLAR_LINK}.</p>
`,
  },
  {
    slug: "varmepumpe-drift-vedligehold",
    title: "Varmepumpe: Drift, vedligehold og lovpligtigt eftersyn",
    description:
      "Rens filtre, hold udedelen fri, indstil varmen rigtigt, og se hvornår din varmepumpe skal have lovpligtigt eftersyn.",
    category: "Drift",
    hero: { file: "Ecodan_outdoor_unit_in_the_snow.jpg" },
    updated: UPDATED,
    readMinutes: 4,
    excerpt:
      "Det kan du selv gøre, og her skal der en montør til.",
    related: ["varmepumpe-guide", "bedste-varmepumpe-maerker", "dimensionering-af-varmepumpe"],
    faq: [
      {
        q: "Hvor ofte skal en varmepumpe efterses?",
        a: "Et årligt serviceeftersyn er en god idé. Nogle anlæg har desuden lovpligtigt eftersyn eller lækagekontrol, afhængigt af type, kølemiddel og mængde.",
      },
      {
        q: "Hvor tit skal filteret renses?",
        a: "Følg manualen. Står der ikke noget, kan du rense filteret i en luft-til-luft varmepumpe en gang om måneden.",
      },
    ],
    body: `
<p class="lead">En varmepumpe kræver ikke meget, men nogle få vaner holder elregningen nede og opdager fejl i tide.</p>

<h2>Det kan du selv</h2>
<ul>
<li><strong>Rens filteret</strong> i en luft-til-luft varmepumpe. Snavs i filteret giver mindre varme for pengene.</li>
<li><strong>Hold udedelens rist fri</strong> for blade og sne.</li>
<li><strong>Aflæs elforbruget</strong> jævnligt, for eksempel en gang om måneden.</li>
<li><strong>Hold 55 °C i varmtvandsbeholderen</strong>, så der ikke opstår legionellabakterier.</li>
<li><strong>Brug strømmen, når den er billig.</strong> Prisen er som regel lavest kl. 00–06 og højest kl. 17–21.</li>
</ul>

<h2>Indstil varmen efter årstiden</h2>
<p>Styrer anlægget ikke selv, kan du ifølge ${ext(SE + "spar-energi-i-hverdagen/hold-din-varmepumpe-ved-lige", "SparEnergi")} begynde efteråret med 35–40 °C fremløb og skrue 5 °C op, hver gang vejret er blevet 5 °C koldere. Er du i tvivl, så lad en installatør vise dig det.</p>
${fig("Outdoor_air_conditioner_unit_installed_in_residential_garden_space.jpg", "Fri luft omkring udedelen er en del af vedligeholdet.")}

<h2>Ring til installatøren, hvis</h2>
<ul>
<li>varmepumpen ikke varmer ordentligt,</li>
<li>den starter og stopper oftere end normalt,</li>
<li>den støjer mere end før,</li>
<li>du ser læk eller kondens, eller</li>
<li>elforbruget stiger uden forklaring.</li>
</ul>

<h2>Lovpligtigt eftersyn</h2>
<p>Et ${ext(SE + "saadan-faar-du-jordvarmepumpe", "jordvarmeanlæg med mere end 1 kg kølemiddel")} skal efterses mindst en gang om året. Er der over 2,5 kg, skal det gøres af en certificeret montør fra et kølefirma. Visse ${ext(SE + "tid-til-skifte-varmekilde/saadan-faar-du-luft-til-vand-varmepumpe", "luft-til-vand anlæg af split-typen")} skal have årlig lækagekontrol, for eksempel med over 2,4 kg R410A eller over 2,8 kg R407C, og større anlæg med 3–5 kg kølemiddel skal efterses mindst hvert andet år. Spørg din installatør, hvad der gælder for dit anlæg.</p>

<h2>Når den er udtjent</h2>
<p>En autoriseret installatør skal afmontere varmepumpen, fordi den indeholder miljøskadelige stoffer. Derefter afleveres den til storskrald eller genbrugsstationen, og BBR skal opdateres. Læs mere om anlægstyperne i ${PILLAR_LINK}.</p>
`,
  },
  {
    slug: "dimensionering-af-varmepumpe",
    title: "Dimensionering af varmepumpe: Vælg den rigtige størrelse",
    description:
      "Hvor stor en varmepumpe skal du have? Se hvad installatøren skal bruge for at regne på dit hus, og hvad du skal spørge om.",
    category: "Guide",
    hero: { file: "Heat_pump_on_a_wall.jpg" },
    updated: UPDATED,
    readMinutes: 3,
    excerpt:
      "Sådan får du en størrelse, der passer til huset og ikke kun til kvadratmeterne.",
    related: ["varmepumpe-guide", "varmepumpe-i-gamle-huse", "varmepumpe-pris-montering-2026"],
    faq: [
      {
        q: "Kan jeg vælge størrelse ud fra kvadratmeter alene?",
        a: "Det bør du ikke. Isolering, radiatorer, forbrug af varmt vand og hvor varm du vil have boligen, spiller også ind.",
      },
      {
        q: "Hvad betyder det, hvis varmepumpen starter og stopper hele tiden?",
        a: "Der kan være noget galt. Ofte varmer den for kraftigt, fordi den er forkert indstillet. Få en tekniker til at se på det.",
      },
    ],
    body: `
<p class="lead">Dimensionering handler om, hvor meget varme anlægget skal kunne levere i dit hus. Det er installatørens opgave, men du kan sikre, at han har de rigtige oplysninger.</p>

<h2>Giv installatøren disse oplysninger</h2>
<ul>
<li>Boligens areal og byggeår.</li>
<li>Dit forbrug af olie, gas, el eller træpiller de seneste år.</li>
<li>Om der er radiatorer, gulvvarme eller begge dele.</li>
<li>Hvad der er efterisoleret.</li>
<li>Hvor mange I er i husstanden, og hvor meget varmt vand I bruger.</li>
</ul>

<h2>Spørg til beregningen</h2>
<p>Bed om at få skrevet i tilbuddet, hvilken effekt (kW) der foreslås og hvorfor, hvilken vandtemperatur der regnes med, og hvornår elpatronen skal hjælpe til. Foreslår to firmaer vidt forskellige størrelser, så få begge til at forklare sig.</p>
${fig("Air_Source_Heat_Pump_-_Vailliant_aroTherm_Plus_on_a_terraced_house.jpg", "Anlæggets størrelse skal passe til huset.")}

<h2>Vandtemperaturen hænger sammen med størrelsen</h2>
<p>Kan huset holdes lunt med en lav fremløbstemperatur, bruger varmepumpen mindre strøm. Læs mere om <a href="/artikler/varmepumpe-i-gamle-huse/">radiatorer og varmepumpe i ældre huse</a>.</p>

<h2>Efter installationen</h2>
<p>Hold øje med elforbruget og med, om anlægget starter og stopper mere end normalt. Se rådene om <a href="/artikler/varmepumpe-drift-vedligehold/">drift af varmepumpen</a> eller hele sammenhængen i ${PILLAR_LINK}.</p>
`,
  },
  {
    slug: "faa-3-tilbud-tjekliste",
    title: "Tilbud på varmepumpe: Tjekliste, så du kan sammenligne",
    description:
      "Indhent flere tilbud på varmepumpe og sammenlign dem. Tjekliste til hvad tilbuddet skal indeholde, og hvad du ikke må, før tilskuddet er givet.",
    category: "Guide",
    hero: { file: "Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg" },
    updated: UPDATED,
    readMinutes: 3,
    excerpt:
      "Med samme tjekliste til alle firmaer kan du sammenligne tilbuddene.",
    related: ["varmepumpe-guide", "varmepumpe-pris-montering-2026", "dimensionering-af-varmepumpe"],
    faq: [
      {
        q: "Må jeg indhente tilbud, før jeg søger tilskud?",
        a: "Ja. Du må bare ikke indgå en bindende aftale, bestille materialer, betale eller sætte arbejdet i gang, før du har fået tilsagn.",
      },
      {
        q: "Hvor finder jeg en installatør?",
        a: "SparEnergi har en liste over VE-godkendte virksomheder.",
      },
    ],
    body: `
<p class="lead">Tilbud kan være skruet meget forskelligt sammen. Giv alle firmaer de samme oplysninger, og bed om de samme punkter.</p>

<h2>Find firmaerne</h2>
<p>Vælg en VE-godkendt installatør. Du kan ${ext(SE + "tid-til-skifte-varmekilde/find-varmepumpeinstallatoer", "finde en på SparEnergi")}. Fortæl om husets areal, byggeår, isolering, nuværende varmekilde og forbrug.</p>

<h2>Tjekliste til hvert tilbud</h2>
<ul>
<li>Samlet pris inkl. montering.</li>
<li>Mærke, model, effekt (kW) og <a href="/artikler/dimensionering-af-varmepumpe/">begrundelsen for størrelsen</a>.</li>
<li>Energimærke og om modellen står på varmepumpelisten.</li>
<li>Varmtvandsbeholder, rør, el-arbejde og elmåler.</li>
<li>Fjernelse af gammelt fyr og tank.</li>
<li>Placering af udedelen og beregnet støj i skel.</li>
<li>Garanti, service og lovpligtigt eftersyn.</li>
<li>Et forbehold om, at aftalen først gælder, når du har fået tilsagn om tilskud, hvis du vil søge puljen.</li>
</ul>
${fig("Heat_pump_on_a_wall.jpg", "Spørg også, hvor indedelen skal sidde.")}

<h2>Alternativ: varmepumpe på abonnement</h2>
<p>Med abonnement betaler du et engangsbeløb for oprettelse, en fast månedlig ydelse og dit forbrug, og leverandøren har ansvaret for anlægget. Køber du selv, vil det som regel være billigere i længden.</p>

<h2>Før du skriver under</h2>
<p>Se <a href="/artikler/varmepumpe-tilskud-fradrag-2026/">hvad du må, før tilskuddet er givet</a>, og læs om typer og priser i ${PILLAR_LINK}.</p>
`,
  },
];

// ===========================================================================
// EKSPORT + HELPERS
// ===========================================================================
export const allArticles: Article[] = [pillar, ...supports];

export function getPillar(): Article {
  return pillar;
}

export function getSupportArticles(): Article[] {
  return supports;
}

export function getArticle(slug: string): Article | undefined {
  return allArticles.find((a) => a.slug === slug);
}

/** Permalink for en artikel (pillar ligger på top-niveau). */
export function articleUrl(a: Pick<Article, "slug" | "pillar">): string {
  return a.pillar ? `/varmepumpe-guide/` : `/artikler/${a.slug}/`;
}

/** Resolve related-slugs til hele artikler (kun dem, der findes). */
export function relatedArticles(a: Article): Article[] {
  return a.related
    .map((slug) => getArticle(slug))
    .filter((x): x is Article => Boolean(x));
}
