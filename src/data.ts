import type { PickItem } from "./types";

// 29 Türk alfabesi harfi
export const LETTERS: PickItem[] = [
  "A","B","C","Ç","D","E","F","G","Q","H","I","İ","J","K","L","M","N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z","X"
].map((h) => ({ id: h, label: h }));

export const AGE_RANGES: PickItem[] = ["18-25 YAŞ", "25-30 YAŞ", "30-40 YAŞ"].map((x) => ({ id: x, label: x }));

export const MARKET_VALUES: PickItem[] = ["0-20M €", "20-50M €", "50-100M €", "100M+ €"].map((x) => ({
  id: x,
  label: x,
}));

// FlagCDN (ISO2) + home nations local flags
const flag = (code: string) =>
  `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

export const COUNTRIES: PickItem[] = [
  // Home nations (local)
  { id: "england", label: "England", icon: { kind: "img", src: "/flags/england.png", alt: "England flag" } as const },
  { id: "wales", label: "Wales", icon: { kind: "img", src: "/flags/wales.png", alt: "Wales flag" } as const },
  { id: "scotland", label: "Scotland", icon: { kind: "img", src: "/flags/scotland.png", alt: "Scotland flag" } as const },

  // Top countries (ISO2 -> FlagCDN)
  { id: "es", label: "Spain", icon: { kind: "img", src: flag("es"), alt: "Spain flag" } as const },
  { id: "ar", label: "Argentina", icon: { kind: "img", src: flag("ar"), alt: "Argentina flag" } as const },
  { id: "fr", label: "France", icon: { kind: "img", src: flag("fr"), alt: "France flag" } as const },
  { id: "br", label: "Brazil", icon: { kind: "img", src: flag("br"), alt: "Brazil flag" } as const },
  { id: "pt", label: "Portugal", icon: { kind: "img", src: flag("pt"), alt: "Portugal flag" } as const },
  { id: "nl", label: "Netherlands", icon: { kind: "img", src: flag("nl"), alt: "Netherlands flag" } as const },
  { id: "ma", label: "Morocco", icon: { kind: "img", src: flag("ma"), alt: "Morocco flag" } as const },
  { id: "be", label: "Belgium", icon: { kind: "img", src: flag("be"), alt: "Belgium flag" } as const },
  { id: "de", label: "Germany", icon: { kind: "img", src: flag("de"), alt: "Germany flag" } as const },
  { id: "hr", label: "Croatia", icon: { kind: "img", src: flag("hr"), alt: "Croatia flag" } as const },
  { id: "sn", label: "Senegal", icon: { kind: "img", src: flag("sn"), alt: "Senegal flag" } as const },
  { id: "it", label: "Italy", icon: { kind: "img", src: flag("it"), alt: "Italy flag" } as const },
  { id: "co", label: "Colombia", icon: { kind: "img", src: flag("co"), alt: "Colombia flag" } as const },
  { id: "us", label: "USA", icon: { kind: "img", src: flag("us"), alt: "USA flag" } as const },
  { id: "mx", label: "Mexico", icon: { kind: "img", src: flag("mx"), alt: "Mexico flag" } as const },
  { id: "uy", label: "Uruguay", icon: { kind: "img", src: flag("uy"), alt: "Uruguay flag" } as const },
  { id: "ch", label: "Switzerland", icon: { kind: "img", src: flag("ch"), alt: "Switzerland flag" } as const },
  { id: "jp", label: "Japan", icon: { kind: "img", src: flag("jp"), alt: "Japan flag" } as const },
  { id: "ir", label: "Iran", icon: { kind: "img", src: flag("ir"), alt: "Iran flag" } as const },
  { id: "dk", label: "Denmark", icon: { kind: "img", src: flag("dk"), alt: "Denmark flag" } as const },
  { id: "kr", label: "South Korea", icon: { kind: "img", src: flag("kr"), alt: "South Korea flag" } as const },
  { id: "ec", label: "Ecuador", icon: { kind: "img", src: flag("ec"), alt: "Ecuador flag" } as const },
  { id: "at", label: "Austria", icon: { kind: "img", src: flag("at"), alt: "Austria flag" } as const },
  { id: "tr", label: "Turkiye", icon: { kind: "img", src: flag("tr"), alt: "Turkiye flag" } as const },
  { id: "ng", label: "Nigeria", icon: { kind: "img", src: flag("ng"), alt: "Nigeria flag" } as const },
  { id: "au", label: "Australia", icon: { kind: "img", src: flag("au"), alt: "Australia flag" } as const },
  { id: "dz", label: "Algeria", icon: { kind: "img", src: flag("dz"), alt: "Algeria flag" } as const },
  { id: "ca", label: "Canada", icon: { kind: "img", src: flag("ca"), alt: "Canada flag" } as const },
  { id: "ua", label: "Ukraine", icon: { kind: "img", src: flag("ua"), alt: "Ukraine flag" } as const },
  { id: "eg", label: "Egypt", icon: { kind: "img", src: flag("eg"), alt: "Egypt flag" } as const },
  { id: "no", label: "Norway", icon: { kind: "img", src: flag("no"), alt: "Norway flag" } as const },
  { id: "pl", label: "Poland", icon: { kind: "img", src: flag("pl"), alt: "Poland flag" } as const },
  { id: "ru", label: "Russia", icon: { kind: "img", src: flag("ru"), alt: "Russia flag" } as const },
  { id: "ci", label: "Ivory Coast", icon: { kind: "img", src: flag("ci"), alt: "Ivory Coast flag" } as const },
  { id: "rs", label: "Serbia", icon: { kind: "img", src: flag("rs"), alt: "Serbia flag" } as const },
  { id: "py", label: "Paraguay", icon: { kind: "img", src: flag("py"), alt: "Paraguay flag" } as const },
  { id: "hu", label: "Hungary", icon: { kind: "img", src: flag("hu"), alt: "Hungary flag" } as const },
  { id: "se", label: "Sweden", icon: { kind: "img", src: flag("se"), alt: "Sweden flag" } as const },
  { id: "cz", label: "Czechia", icon: { kind: "img", src: flag("cz"), alt: "Czechia flag" } as const },
  { id: "sk", label: "Slovakia", icon: { kind: "img", src: flag("sk"), alt: "Slovakia flag" } as const },
  { id: "cm", label: "Cameroon", icon: { kind: "img", src: flag("cm"), alt: "Cameroon flag" } as const },
  { id: "gr", label: "Greece", icon: { kind: "img", src: flag("gr"), alt: "Greece flag" } as const },
  { id: "ro", label: "Romania", icon: { kind: "img", src: flag("ro"), alt: "Romania flag" } as const },
];


// Takımlar (logo localden)
// Takımlar (Avrupa – Top 50 Popüler Kulüp)
const clubLogo = (id: string) => `/logos/${id}.png`;

export const CLUBS: PickItem[] = [
  // 🇪🇸 SPAIN
  { id: "real-madrid", label: "Real Madrid" },
  { id: "barcelona", label: "FC Barcelona" },
  { id: "atletico-madrid", label: "Atlético Madrid" },
  { id: "sevilla", label: "Sevilla" },
  { id: "real-sociedad", label: "Real Sociedad" },

  // 🇬🇧 ENGLAND
  { id: "manchester-city", label: "Manchester City" },
  { id: "manchester-united", label: "Manchester United" },
  { id: "liverpool", label: "Liverpool" },
  { id: "chelsea", label: "Chelsea" },
  { id: "arsenal", label: "Arsenal" },
  { id: "tottenham", label: "Tottenham Hotspur" },
  { id: "newcastle", label: "Newcastle United" },
  { id: "west-ham", label: "West Ham United" },
  { id: "aston-villa", label: "Aston Villa" },

  // 🇩🇪 GERMANY
  { id: "bayern-munich", label: "Bayern München" },
  { id: "borussia-dortmund", label: "Borussia Dortmund" },
  { id: "rb-leipzig", label: "RB Leipzig" },
  { id: "bayer-leverkusen", label: "Bayer Leverkusen" },
  { id: "eintracht-frankfurt", label: "Eintracht Frankfurt" },

  // 🇮🇹 ITALY
  { id: "juventus", label: "Juventus" },
  { id: "milan", label: "AC Milan" },
  { id: "inter", label: "Inter" },
  { id: "napoli", label: "Napoli" },
  { id: "roma", label: "AS Roma" },
  { id: "lazio", label: "Lazio" },

  // 🇫🇷 FRANCE
  { id: "psg", label: "Paris Saint-Germain" },
  { id: "marseille", label: "Olympique Marseille" },
  { id: "lyon", label: "Olympique Lyon" },
  { id: "lille", label: "Lille OSC" },
  { id: "monaco", label: "AS Monaco" },

  // 🇵🇹 PORTUGAL
  { id: "benfica", label: "Benfica" },
  { id: "porto", label: "FC Porto" },
  { id: "sporting", label: "Sporting CP" },
  

  // 🇳🇱 NETHERLANDS
  { id: "ajax", label: "Ajax" },
  { id: "psv", label: "PSV Eindhoven" },
  { id: "feyenoord", label: "Feyenoord" },

  // 🇹🇷 TURKEY
  { id: "galatasaray", label: "Galatasaray" },
  { id: "fenerbahce", label: "Fenerbahçe" },
  { id: "besiktas", label: "Beşiktaş" },
  { id: "trabzon", label: "Trabzon" },
  { id: "basaksehir", label: "Başakşehir" },
  { id: "samsun", label: "Samsunspor" },


  // 🇧🇪 / 🇦🇹 / 🇬🇷 / 🇺🇦
  { id: "inter-miami", label: "İnter Miami" },
  { id: "al-nassr", label: "Al Nassr" },
  { id: "al-hilal", label: "Al Hilal" },
  { id: "al-ittihad", label: "Al İttihad" }
].map((club) => ({
  ...club,
  icon: {
    kind: "img",
    src: clubLogo(club.id),
    alt: `${club.label} logo`,
  } as const,
}));

