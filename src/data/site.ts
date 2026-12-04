export const SITE = {
  brand: 'Minčių dialogai',
  title: 'Priklausomybių konsultacijos',
  fullTitle: 'Minčių dialogai - Priklausomybių konsultacijos | Gustė Stanevičiūtė',
  description: 'Konfidencialios individualios priklausomybių konsultacijos Kaune ir nuotoliu. Saugi erdvė pokalbiui, situacijos įvertinimas ir mokslu pagrįsta pagalba.',
  consultantName: 'Gustė Stanevičiūtė',
  consultantRole: 'Priklausomybių konsultantė, klinikinės sveikatos psichologijos magistrantė',
  email: 'minciu.dialogai@gmail.com',
  facebookUrl: 'https://facebook.com/profile.php?id=61571832156737',
  instagramUrl: 'https://instagram.com/minciu.dialogai/',
  primaryCtaLabel: 'Registruotis konsultacijai',
  quote: { text: 'Aš esu savo laikas ir savo erdvė.', author: 'J. Mekas',},
  locationSummary: 'Kaune ir nuotoliu',
  inPersonSchedule: 'Kaune',
  price: '35 Eur',
  priceNote: 'Kainą galima derinti dėl patiriamų finansinių sunkumų.',
  duration: '50 min.',
  responseSla: 'Per 1 d.',
} as const;

export const AUDIENCE_CLUSTERS = [
  {
    title: 'Vartojimas ir elgesio įpročiai',
    summary: 'Kai kyla abejonių dėl kontrolės ar įpročių poveikio kasdienybei.',
    items: [
      'Vartojate alkoholį ar psichoaktyvias medžiagas ir svarstote, ar tai tapo problema.',
      'Jaučiatės praradę kontrolę dėl azartinių žaidimų.',
      'Patiriate sunkumų dėl perteklinio naudojimosi internetu, socialiniais tinklais ar kompiuteriniais žaidimais.',
    ],
  },
  {
    title: 'Emocinė būsena ir sveikimo kelias',
    summary: 'Kai norisi saugaus palaikymo be smerkimo ir skubėjimo.',
    items: [
      'Susiduriate su atkryčiais ir ieškote būdų sustiprinti stabilumą.',
      'Jaučiate nerimą, kaltę ar gėdą dėl savo elgesio.',
      'Ieškote nuoseklaus palaikymo sveikimo kelyje.',
    ],
  },
  {
    title: 'Pagalba artimiesiems',
    summary: 'Priklausomybė paliečia visą artimiausią aplinką.',
    items: [
      'Esate priklausomo žmogaus artimasis ir norite geriau suprasti situaciją bei gauti pagalbos sau.',
    ],
  },
] as const;

export const SUPPORT_PILLARS = [
  {
    id: 'safe-space',
    title: 'Saugi ir konfidenciali erdvė',
    description:
      'Anonimiškas, pagarbus pokalbis be vertinimo, kuriame galite atvirai kalbėti apie tai, kas kelia nerimą.',
    tone: 'forest' as const,
    span: 'md:col-span-2',
  },
  {
    id: 'assessment',
    title: 'Situacijos įvertinimas',
    description:
      'Kartu įvardijame, kas vyksta gyvenime, kokie poreikiai lieka neatliepti ir kokios pagalbos labiausiai reikia.',
    tone: 'surface' as const,
    span: 'md:col-span-1',
  },
  {
    id: 'motivation',
    title: 'Motyvacijos stiprinimas',
    description:
      'Padedame atrasti vidinį pasirengimą pokyčiui jūsų pačių tempu, be spaudimo ir išankstinių reikalavimų.',
    tone: 'tinted' as const,
    span: 'md:col-span-1',
  },
  {
    id: 'practical-tools',
    title: 'Praktiniai būdai kasdienybei',
    description:
      'Konkretūs, mokslu pagrįsti metodai, padedantys tvarkytis su potraukiu, sudėtingomis situacijomis ir rizikinga elgsena.',
    tone: 'surface' as const,
    span: 'md:col-span-2',
  },
  {
    id: 'emotional-support',
    title: 'Emocinis palaikymas sveikstant',
    description:
      'Nuoseklus lydėjimas pokyčio procese, padedantis išlikti ryšyje su savimi net ir sudėtingesniais etapais.',
    tone: 'tinted' as const,
    span: 'md:col-span-1',
  },
  {
    id: 'resources',
    title: 'Papildomos pagalbos kryptys',
    description:
      'Aiški informacija apie kitas socialines, teisines, sveikatos ar specialistų pagalbos galimybes, jei jų prireiktų.',
    tone: 'illustration' as const,
    span: 'md:col-span-2',
  },
] as const;

export const CORE_PRINCIPLES = [
  'Kurti saugią tarpusavio ryšiu grįstą aplinką',
  'Užtikrinti konfidencialumą ir anonimiškumą',
  'Remtis mokslu pagrįstais metodais',
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Kam skirtos priklausomybių konsultacijos?',
    answer:
      'Konsultacijos skirtos žmonėms, susiduriantiems su alkoholio, psichoaktyvių medžiagų vartojimu, azartiniais žaidimais, pertekliniu interneto ar socialinių tinklų naudojimu, atkryčiais, nerimu, kalte ar gėda. Taip pat laukiama priklausomų žmonių artimųjų, ieškančių supratimo ir pagalbos sau.',
  },
  {
    question: 'Ar turiu būti visiškai apsisprendęs atsisakyti vartojimo?',
    answer:
      'Ne. Nebūtina būti apsisprendus visiškai atsisakyti vartojimo ar jau turėti aiškų tikslą. Kartais pirmas žingsnis yra tiesiog atvirai pasikalbėti apie tai, kas kelia nerimą.',
  },
  {
    question: 'Kaip vyksta pirmoji konsultacija?',
    answer:
      'Konsultacijos vyksta gyvai Kaune arba nuotoliniu būdu. Pirmojo susitikimo metu aptariame jūsų situaciją, poreikius ir tikslus, o toliau kartu sudarome jums tinkamiausią pagalbos planą.',
  },
  {
    question: 'Kokia konsultacijos kaina ir trukmė?',
    answer:
      'Vienos konsultacijos trukmė yra 50 min., kaina - 35 Eur. Jei šiuo metu patiriate finansinių sunkumų, kainą galima derinti individualiai.',
  },
  {
    question: 'Kur vyksta konsultacijos?',
    answer:
      'Gyvi susitikimai vyksta Kaune, taip pat konsultacijos teikiamos nuotoliniu būdu. Susitikimo laikas derinamas individualiai pagal jūsų galimybes.',
  },
  {
    question: 'Kaip galiu užsiregistruoti ir kaip greitai gausiu atsakymą?',
    answer:
      'Galite užpildyti registracijos formą šioje svetainėje (paruošiančią el. laišką) arba parašyti tiesiogiai el. paštu minciu.dialogai@gmail.com. Gavus užklausą susisiekiama per 1 darbo dieną.',
  },
] as const;

export const CAREER_PATH = [
  {
    period: '2026 - dabar',
    role: 'Jaunimo darbuotoja-atvejo koordinatorė',
    organization: 'VšĮ „Užimtumo centras“',
  },
  {
    period: '2025 - dabar',
    role: 'Klinikinės sveikatos psichologijos magistrantūra',
    organization: 'Lietuvos sveikatos mokslų universitetas (LSMU)',
  },
  {
    period: '2025 - dabar',
    role: 'Mentorė',
    organization: '„Mokytojų palaikymo ratai“',
  },
  {
    period: '2024 - 2025',
    role: 'Priklausomybių konsultantų mokymai',
    organization: 'Specializuota priklausomybių konsultavimo programa',
  },
  {
    period: '2021 - 2025',
    role: 'Sveikatos psichologijos bakalauras',
    organization: 'Lietuvos sveikatos mokslų universitetas (LSMU)',
  },
  {
    period: '2021 - dabar',
    role: 'Emocinės paramos konsultantė, mentorė, savanorių mokytoja',
    organization: 'Vaikų linija',
  },
  {
    period: '2020 - 2021',
    role: 'Akušerijos studijos',
    organization: 'Lietuvos sveikatos mokslų universitetas (LSMU)',
  },
] as const;

export const CLINICAL_PRACTICE = {
  healthPsychology: [
    'Kauno Aleksoto psichiatrijos skyrius',
    'Kauno respublikinis priklausomybių ligų centras',
    'Priklausomybės ligų reabilitacijos bendruomenė VšĮ „TC - Laisva valia“',
  ],
  addictionCounseling: [
    'VšĮ „Užimtumo centras“',
    'Individuali priklausomybių konsultantės praktika („Minčių dialogai“)',
  ],
} as const;

export const QUALIFICATIONS = [
  {
    year: '2026',
    items: [
      'Konferencija „Geras psichologinis įvertinimas - kas tai?“ (6 val., LSMU).',
      'Mokymai „Prekybos vaikais aukų atpažinimas bei pagalbos teikimas“ (8 akad. val., „Pažangos projektai“).',
    ],
  },
  {
    year: '2025',
    items: [
      'Konferencija „Priklausomybės valdymas per žalos mažinimo metodus: klinikiniai įrodymais grįsti sprendimai specialistams“ (8 val., LSMU).',
    ],
  },
  {
    year: '2024',
    items: [
      'Konferencija „Saugumo kultūra: kaip gerinti moterų saugumą viešose erdvėse?“ (Lietuvos Respublikos Seimas).',
      'Mokslinė-praktinė konferencija „Priklausomybės: keliai ir klystkeliai“ (LSMU).',
      'Konferencija „Reprodukcinė psichologija Lietuvoje: iššūkiai ir galimybės“ (5 val., LSMU).',
    ],
  },
] as const;
