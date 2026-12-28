import type { LocaleCode } from "./locales";

// The value proposition, in words a five-year-old understands.
// Home, services, about, contact, header and footer all read from here, so the
// offer is described once per language. Order of offers: website and marketing, IT help, AI.

type Item = { title: string; text: string };

export type SimpleOffer = {
  title: string;
  text: string;
  list: string[];
  grownUp: string;
  link: string;
  secondLink?: string;
};

export type SimpleContent = {
  seo: { title: string; description: string };
  business: string;
  nav: { what: string; work: string; check: string; cta: string };
  hero: { title: [string, string]; text: string; cta: string; work: string };
  note: { title: string; hint: string; items: { worry: string; answer: string }[]; send: string; intro: string };
  offersTitle: string;
  grownUps: string;
  offers: [SimpleOffer, SimpleOffer, SimpleOffer];
  calls: { before: string[]; now: string };
  ai: { label: string; from: string; question: string; draftLabel: string; draft: string; send: string };
  work: { title: string; items: [string, string, string, string]; all: string };
  steps: { title: string; items: [Item, Item, Item] };
  people: { title: string; text: string; link: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  end: { title: string; text: string; cta: string; or: string };
  services: { title: string; packages: string; all: string };
  needs: { marketing: string; it: string; ai: string };
};

const en: SimpleContent = {
  seo: {
    title: "Websites, Marketing, IT and AI for Small Businesses in Switzerland | Websiteli",
    description:
      "You run your business. We do the computer stuff: we build your website, get you seen, look after your IT and set up AI for the boring jobs. Based in Switzerland.",
  },
  business:
    "Swiss IT partner for small businesses: websites, marketing, IT support for email, domains, accounts and backups, and AI services that take over repetitive work.",
  nav: { what: "What we do", work: "Our work", check: "Free website check", cta: "Talk to us" },
  hero: {
    title: ["You run your business.", "We do the computer stuff."],
    text: "We build your website and get you seen. We help when your tech acts up. And we teach AI to do your boring jobs.",
    cta: "Tell us what you need",
    work: "See what we’ve made",
  },
  note: {
    title: "What’s bugging you?",
    hint: "Tick it off. We’ll take it.",
    items: [
      { worry: "We need a website", answer: "We build it and put it online." },
      { worry: "Google doesn’t know us", answer: "We set up your site and your Google profile, so people find you." },
      { worry: "No time for Instagram", answer: "We set it up and look after it." },
      { worry: "Email is broken. Again.", answer: "We fix it, then keep an eye on it." },
      { worry: "Who has the password??", answer: "We sort your accounts. They stay yours." },
      { worry: "Same question, 20 times a day", answer: "AI writes the answer. You press send." },
      { worry: "Typing invoices into Excel", answer: "AI reads them and fills in the table." },
    ],
    send: "Send us this list",
    intro: "Hi Websiteli, this is on my list:",
  },
  offersTitle: "We do three things.",
  grownUps: "Grown-ups call it",
  offers: [
    {
      title: "We build your website and get you seen.",
      text: "It’s your shop window on the internet. People see what you do and how to reach you. Then we help people find it.",
      list: ["Looks good on every phone", "Has a button to call, write or book", "Google, Instagram and Facebook, run for you", "Belongs to you, not to us"],
      grownUp: "web design, web development, SEO basics, online booking, maintenance, marketing, social media, Google Business Profile",
      link: "More about websites",
      secondLink: "More about marketing",
    },
    {
      title: "We look after your computer stuff.",
      text: "Something doesn’t work? Ask us. You don’t need to know what it’s called.",
      list: ["Your email and domain work", "Your accounts are in order and in your name", "There’s a copy of everything important"],
      grownUp: "IT partner, IT support, domains, Microsoft 365, Google Workspace, backups",
      link: "More about IT help",
    },
    {
      title: "We teach AI your boring jobs.",
      text: "AI is a helper that reads and writes very fast. It does the first draft. You have the last word.",
      list: ["Answers the questions you always get", "Reads papers and fills in the table", "Finds things in your own documents"],
      grownUp: "AI assistants, chatbots, automation, document processing",
      link: "More about AI",
    },
  ],
  calls: {
    before: ["The hosting company", "The email company", "Whoever built the old website", "Your nephew"],
    now: "Now you just ask us:",
  },
  ai: {
    label: "Example",
    from: "A customer writes",
    question: "Hi! Are you open on Saturday? And can I bring my dog?",
    draftLabel: "AI has written this for you",
    draft: "Hello! Yes, we’re open on Saturday from 9 to 4. Dogs are welcome. See you soon!",
    send: "You press send",
  },
  work: {
    title: "Things we’ve made",
    items: ["A website for a physio clinic", "A website for a science association", "A tool for checking who you’re dealing with", "A shop page for a toy you can slap"],
    all: "See everything",
  },
  steps: {
    title: "How it goes",
    items: [
      { title: "You tell us what’s annoying.", text: "Write it the way you’d say it. No tech words needed." },
      { title: "We tell you what it costs.", text: "You get the plan and the price in writing. We start when you say yes." },
      { title: "We do it. You keep it.", text: "Website, domain and accounts are yours. We stay around if you want us to." },
    ],
  },
  people: {
    title: "Two people. No call centre.",
    text: "Websiteli is two developers in Switzerland, one from Hungary and one from Poland. The people you write to are the people who do the work.",
    link: "Who we are",
  },
  faq: {
    title: "Good questions",
    items: [
      { question: "What does it cost?", answer: "That depends on what you need. We look first and send you the price in writing. Nothing starts before you say yes." },
      { question: "Is it really mine?", answer: "Yes. The website, the domain and the accounts belong to you. If you leave, you take them with you." },
      { question: "Will a robot talk to my customers?", answer: "Only if you want that. Usually AI writes a draft and a person reads it before it goes out." },
      { question: "I already have a website. Can you still help?", answer: "Yes. We can fix it, look after it or make a new one. Or we only help with marketing, IT or AI." },
    ],
  },
  end: {
    title: "So, what’s bugging you?",
    text: "Tell us in one sentence. We’ll tell you if we can help.",
    cta: "Write to us",
    or: "or on WhatsApp",
  },
  services: { title: "Websites, marketing, IT help and AI.", packages: "Ready-made packages", all: "The whole list, in grown-up words" },
  needs: { marketing: "Help with marketing", it: "Help with IT", ai: "Help with AI" },
};

const de: SimpleContent = {
  seo: {
    title: "Websites, Marketing, IT und KI für KMU in der Schweiz | Websiteli",
    description:
      "Sie führen Ihr Geschäft. Wir machen den Computerkram: Website bauen, Marketing und IT betreuen und KI für die langweiligen Aufgaben einrichten. Aus der Schweiz.",
  },
  business:
    "Schweizer IT-Partner für KMU: Websites, Marketing, IT-Support für E-Mail, Domains, Konten und Backups sowie KI-Lösungen für wiederkehrende Aufgaben.",
  nav: { what: "Was wir machen", work: "Unsere Arbeit", check: "Gratis Website-Check", cta: "Schreiben Sie uns" },
  hero: {
    title: ["Sie führen Ihr Geschäft.", "Wir machen den Computerkram."],
    text: "Wir bauen Ihre Website und machen Sie bekannt. Wir helfen, wenn die Technik spinnt. Und wir bringen der KI Ihre langweiligen Aufgaben bei.",
    cta: "Sagen Sie uns, was Sie brauchen",
    work: "Das haben wir gemacht",
  },
  note: {
    title: "Was nervt Sie?",
    hint: "Abhaken. Wir übernehmen.",
    items: [
      { worry: "Wir brauchen eine Website", answer: "Wir bauen sie und stellen sie online." },
      { worry: "Google kennt uns nicht", answer: "Wir richten Ihre Website und Ihr Google-Profil ein, damit man Sie findet." },
      { worry: "Keine Zeit für Instagram", answer: "Wir richten es ein und betreuen es." },
      { worry: "E-Mail geht nicht. Wieder.", answer: "Wir flicken es und behalten es im Auge." },
      { worry: "Wer hat das Passwort??", answer: "Wir ordnen Ihre Konten. Sie gehören Ihnen." },
      { worry: "20-mal am Tag dieselbe Frage", answer: "Die KI schreibt die Antwort. Sie drücken auf Senden." },
      { worry: "Rechnungen ins Excel tippen", answer: "Die KI liest sie und füllt die Tabelle aus." },
    ],
    send: "Liste an uns schicken",
    intro: "Hallo Websiteli, das steht auf meiner Liste:",
  },
  offersTitle: "Wir machen drei Dinge.",
  grownUps: "Erwachsene sagen dazu",
  offers: [
    {
      title: "Wir bauen Ihre Website und machen Sie bekannt.",
      text: "Sie ist Ihr Schaufenster im Internet. Die Leute sehen, was Sie machen und wie man Sie erreicht. Und wir helfen, dass man es findet.",
      list: ["Sieht auf jedem Handy gut aus", "Hat einen Knopf zum Anrufen, Schreiben oder Buchen", "Google, Instagram und Facebook: eingerichtet und betreut", "Gehört Ihnen, nicht uns"],
      grownUp: "Webdesign, Webentwicklung, SEO-Grundlagen, Online-Buchung, Wartung, Marketing, Social Media, Google-Unternehmensprofil",
      link: "Mehr über Websites",
      secondLink: "Mehr über Marketing",
    },
    {
      title: "Wir kümmern uns um Ihren Computerkram.",
      text: "Etwas geht nicht? Fragen Sie uns. Sie müssen nicht wissen, wie es heisst.",
      list: ["E-Mail und Domain funktionieren", "Ihre Konten sind geordnet und laufen auf Ihren Namen", "Von allem Wichtigen gibt es eine Kopie"],
      grownUp: "IT-Partner, IT-Support, Domains, Microsoft 365, Google Workspace, Backups",
      link: "Mehr über IT-Hilfe",
    },
    {
      title: "Wir bringen der KI Ihre langweiligen Aufgaben bei.",
      text: "KI ist eine Helferin, die sehr schnell liest und schreibt. Sie macht den Entwurf. Sie haben das letzte Wort.",
      list: ["Beantwortet die Fragen, die immer kommen", "Liest Papiere und füllt die Tabelle aus", "Findet Dinge in Ihren eigenen Dokumenten"],
      grownUp: "KI-Assistenten, Chatbots, Automatisierung, Dokumentenverarbeitung",
      link: "Mehr über KI",
    },
  ],
  calls: {
    before: ["Die Hosting-Firma", "Der E-Mail-Anbieter", "Wer auch immer die alte Website gebaut hat", "Ihr Neffe"],
    now: "Jetzt fragen Sie einfach uns:",
  },
  ai: {
    label: "Beispiel",
    from: "Eine Kundin schreibt",
    question: "Hallo! Haben Sie am Samstag offen? Und darf mein Hund mit?",
    draftLabel: "Das hat die KI für Sie geschrieben",
    draft: "Guten Tag! Ja, am Samstag haben wir von 9 bis 16 Uhr offen. Hunde sind willkommen. Bis bald!",
    send: "Sie drücken auf Senden",
  },
  work: {
    title: "Das haben wir gemacht",
    items: ["Eine Website für eine Physio-Praxis", "Eine Website für einen Wissenschaftsverband", "Ein Werkzeug, um zu prüfen, mit wem man es zu tun hat", "Eine Verkaufsseite für ein Spielzeug zum Draufhauen"],
    all: "Alles ansehen",
  },
  steps: {
    title: "So läuft es ab",
    items: [
      { title: "Sie sagen uns, was nervt.", text: "Schreiben Sie es so, wie Sie es sagen würden. Fachwörter braucht es nicht." },
      { title: "Wir sagen Ihnen, was es kostet.", text: "Sie bekommen Plan und Preis schriftlich. Wir fangen an, wenn Sie Ja sagen." },
      { title: "Wir machen es. Sie behalten es.", text: "Website, Domain und Konten gehören Ihnen. Wir bleiben da, wenn Sie das möchten." },
    ],
  },
  people: {
    title: "Zwei Menschen. Kein Callcenter.",
    text: "Hinter Websiteli stehen zwei Entwickler in der Schweiz, einmal aus Ungarn und einmal aus Polen. Wem Sie schreiben, der macht auch die Arbeit.",
    link: "Wer wir sind",
  },
  faq: {
    title: "Gute Fragen",
    items: [
      { question: "Was kostet das?", answer: "Das hängt davon ab, was Sie brauchen. Wir schauen es uns an und schicken Ihnen den Preis schriftlich. Vor Ihrem Ja fangen wir nicht an." },
      { question: "Gehört das wirklich mir?", answer: "Ja. Website, Domain und Konten gehören Ihnen. Wenn Sie gehen, nehmen Sie alles mit." },
      { question: "Redet dann ein Roboter mit meiner Kundschaft?", answer: "Nur wenn Sie das möchten. Meistens schreibt die KI einen Entwurf, und ein Mensch liest ihn, bevor er rausgeht." },
      { question: "Ich habe schon eine Website. Können Sie trotzdem helfen?", answer: "Ja. Wir können sie flicken, betreuen oder neu machen. Oder wir helfen nur bei Marketing, IT oder KI." },
    ],
  },
  end: {
    title: "Also, was nervt Sie?",
    text: "Ein Satz reicht. Wir sagen Ihnen, ob wir helfen können.",
    cta: "Schreiben Sie uns",
    or: "oder per WhatsApp",
  },
  services: { title: "Websites, Marketing, IT-Hilfe und KI.", packages: "Fertige Pakete", all: "Die ganze Liste, in Erwachsenensprache" },
  needs: { marketing: "Hilfe mit Marketing", it: "Hilfe mit IT", ai: "Hilfe mit KI" },
};

const hu: SimpleContent = {
  seo: {
    title: "Weboldal, marketing, IT-segítség és AI kisvállalkozásoknak | Websiteli",
    description: "Te viszed a céged. Mi intézzük a számítógépes dolgokat: weboldalt készítünk, vigyázunk az IT-ra, és AI-ra bízzuk az unalmas munkát.",
  },
  business: "Svájci IT-partner kisvállalkozásoknak: weboldalak, marketing, IT-támogatás és AI-megoldások az ismétlődő feladatokra.",
  nav: { what: "Mit csinálunk", work: "Munkáink", check: "Ingyenes weboldal-ellenőrzés", cta: "Írj nekünk" },
  hero: {
    title: ["Te viszed a céged.", "Mi intézzük a számítógépes dolgokat."],
    text: "Elkészítjük a weboldalad, és segítünk, hogy megtaláljanak. Segítünk, ha a technika rakoncátlankodik. És megtanítjuk az AI-nak az unalmas feladataidat.",
    cta: "Mondd el, mire van szükséged",
    work: "Nézd meg, mit készítettünk",
  },
  note: {
    title: "Mi idegesít?",
    hint: "Pipáld ki. Mi elintézzük.",
    items: [
      { worry: "Kell egy weboldal", answer: "Megépítjük és feltesszük a netre." },
      { worry: "A Google nem ismer minket", answer: "Beállítjuk az oldaladat és a Google-profilodat, hogy megtaláljanak." },
      { worry: "Nincs időm az Instagramra", answer: "Beállítjuk és kezeljük helyetted." },
      { worry: "Nem megy az e-mail. Megint.", answer: "Megjavítjuk, aztán figyelünk rá." },
      { worry: "Kinél van a jelszó??", answer: "Rendbe tesszük a fiókjaidat. A tieid maradnak." },
      { worry: "Ugyanaz a kérdés napi 20-szor", answer: "Az AI megírja a választ. Te elküldöd." },
      { worry: "Számlák bepötyögése Excelbe", answer: "Az AI elolvassa, és kitölti a táblázatot." },
    ],
    send: "Küldd el nekünk a listát",
    intro: "Szia Websiteli, ez van a listámon:",
  },
  offersTitle: "Három dolgot csinálunk.",
  grownUps: "A felnőttek így hívják",
  offers: [
    {
      title: "Elkészítjük a weboldalad, és segítünk, hogy megtaláljanak.",
      text: "Ez a kirakatod az interneten. Az emberek látják, mit csinálsz, és hogyan érnek el. Mi pedig segítünk, hogy rátaláljanak.",
      list: ["Minden telefonon jól néz ki", "Van rajta gomb híváshoz, íráshoz vagy foglaláshoz", "Google, Instagram és Facebook: beállítjuk és kezeljük", "A tiéd, nem a miénk"],
      grownUp: "webdesign, webfejlesztés, SEO-alapok, online foglalás, karbantartás, marketing, közösségi média, Google Cégprofil",
      link: "Többet a weboldalakról",
      secondLink: "Többet a marketingről",
    },
    {
      title: "Vigyázunk a számítógépes dolgaidra.",
      text: "Valami nem működik? Kérdezz minket. Nem kell tudnod, hogy hívják.",
      list: ["Működik az e-mail és a domain", "A fiókjaid rendben vannak, a te nevedön", "Minden fontosról van másolat"],
      grownUp: "IT-partner, IT-támogatás, domainek, Microsoft 365, Google Workspace, biztonsági mentés",
      link: "Többet az IT-segítségről",
    },
    {
      title: "Megtanítjuk az AI-nak az unalmas feladataidat.",
      text: "Az AI egy segítő, aki nagyon gyorsan olvas és ír. Ő készíti a vázlatot. Tiéd az utolsó szó.",
      list: ["Megválaszolja a mindig ismétlődő kérdéseket", "Elolvassa a papírokat, és kitölti a táblázatot", "Megtalálja, amit a saját irataidban keresel"],
      grownUp: "AI-asszisztensek, chatbotok, automatizálás, dokumentumfeldolgozás",
      link: "Többet az AI-ról",
    },
  ],
  calls: { before: ["A tárhelyszolgáltató", "Az e-mail-szolgáltató", "Aki a régi weboldalt csinálta", "Az unokaöcséd"], now: "Mostantól csak minket kérdezel:" },
  ai: {
    label: "Példa",
    from: "Egy vásárló ezt írja",
    question: "Szia! Nyitva vagytok szombaton? És vihetem a kutyámat?",
    draftLabel: "Ezt az AI írta neked",
    draft: "Szia! Igen, szombaton 9-től 16 óráig nyitva vagyunk. A kutyákat is szívesen látjuk. Várunk!",
    send: "Te megnyomod a küldést",
  },
  work: {
    title: "Ezeket készítettük",
    items: ["Weboldal egy fizioterápiás rendelőnek", "Weboldal egy tudományos egyesületnek", "Eszköz, amellyel ellenőrizheted, kivel van dolgod", "Termékoldal egy játéknak, amit meg lehet csapni"],
    all: "Az összes megnézése",
  },
  steps: {
    title: "Így megy",
    items: [
      { title: "Elmondod, mi idegesít.", text: "Írd le úgy, ahogy mondanád. Nem kellenek szakszavak." },
      { title: "Megmondjuk, mennyibe kerül.", text: "Írásban megkapod a tervet és az árat. Akkor kezdünk, ha igent mondasz." },
      { title: "Megcsináljuk. A tiéd marad.", text: "A weboldal, a domain és a fiókok a tieid. Ha szeretnéd, utána is itt vagyunk." },
    ],
  },
  people: {
    title: "Két ember. Nincs call center.",
    text: "A Websiteli két fejlesztő Svájcban: egyikük magyar, másikuk lengyel. Akinek írsz, az végzi el a munkát is.",
    link: "Kik vagyunk",
  },
  faq: {
    title: "Jó kérdések",
    items: [
      { question: "Mennyibe kerül?", answer: "Attól függ, mire van szükséged. Megnézzük, és írásban elküldjük az árat. Amíg nem mondasz igent, nem kezdünk bele." },
      { question: "Tényleg az enyém lesz?", answer: "Igen. A weboldal, a domain és a fiókok a tieid. Ha elmész, viszed magaddal." },
      { question: "Robot fog beszélni a vásárlóimmal?", answer: "Csak ha szeretnéd. Általában az AI vázlatot ír, és egy ember elolvassa, mielőtt kimegy." },
      { question: "Már van weboldalam. Így is tudtok segíteni?", answer: "Igen. Megjavítjuk, gondozzuk vagy újat készítünk. Vagy csak az IT-ban vagy az AI-ban segítünk." },
    ],
  },
  end: { title: "Na, mi idegesít?", text: "Egy mondat elég. Megmondjuk, tudunk-e segíteni.", cta: "Írj nekünk", or: "vagy WhatsAppon" },
  services: { title: "Weboldal, marketing, IT-segítség és AI.", packages: "Kész csomagok", all: "A teljes lista, felnőttnyelven" },
  needs: { marketing: "Segítség a marketingben", it: "Segítség az IT-ban", ai: "Segítség az AI-ban" },
};

const pl: SimpleContent = {
  seo: {
    title: "Strony internetowe, marketing, pomoc IT i AI dla małych firm | Websiteli",
    description: "Ty prowadzisz firmę. My ogarniamy komputery: robimy stronę, dbamy o IT i uczymy AI nudnych zadań.",
  },
  business: "Szwajcarski partner IT dla małych firm: strony internetowe, marketing, wsparcie IT i rozwiązania AI do powtarzalnych zadań.",
  nav: { what: "Co robimy", work: "Nasze prace", check: "Darmowe sprawdzenie strony", cta: "Napisz do nas" },
  hero: {
    title: ["Ty prowadzisz firmę.", "My ogarniamy komputery."],
    text: "Robimy Twoją stronę i pomagamy ją znaleźć. Pomagamy, gdy technika się buntuje. I uczymy AI Twoich nudnych zadań.",
    cta: "Powiedz, czego potrzebujesz",
    work: "Zobacz, co zrobiliśmy",
  },
  note: {
    title: "Co Cię denerwuje?",
    hint: "Odhacz. My to weźmiemy.",
    items: [
      { worry: "Potrzebujemy strony", answer: "Zbudujemy ją i wstawimy do internetu." },
      { worry: "Google nas nie zna", answer: "Ustawimy stronę i profil w Google, żeby ludzie Cię znaleźli." },
      { worry: "Brak czasu na Instagram", answer: "Założymy go i będziemy go prowadzić." },
      { worry: "Mail nie działa. Znowu.", answer: "Naprawimy i będziemy mieć na niego oko." },
      { worry: "Kto ma hasło??", answer: "Uporządkujemy Twoje konta. Zostają Twoje." },
      { worry: "To samo pytanie 20 razy dziennie", answer: "AI pisze odpowiedź. Ty klikasz „wyślij”." },
      { worry: "Przepisywanie faktur do Excela", answer: "AI je czyta i wypełnia tabelę." },
    ],
    send: "Wyślij nam tę listę",
    intro: "Cześć Websiteli, to jest na mojej liście:",
  },
  offersTitle: "Robimy trzy rzeczy.",
  grownUps: "Dorośli mówią na to",
  offers: [
    {
      title: "Robimy Twoją stronę i pomagamy ją znaleźć.",
      text: "To Twoja witryna sklepowa w internecie. Ludzie widzą, co robisz i jak się z Tobą skontaktować. A my pomagamy im tam trafić.",
      list: ["Dobrze wygląda na każdym telefonie", "Ma przycisk: zadzwoń, napisz albo zarezerwuj", "Google, Instagram i Facebook: założone i prowadzone", "Należy do Ciebie, nie do nas"],
      grownUp: "projektowanie stron, tworzenie stron, podstawy SEO, rezerwacje online, utrzymanie, marketing, media społecznościowe, Profil Firmy w Google",
      link: "Więcej o stronach",
      secondLink: "Więcej o marketingu",
    },
    {
      title: "Dbamy o Twoje komputerowe sprawy.",
      text: "Coś nie działa? Zapytaj nas. Nie musisz wiedzieć, jak to się nazywa.",
      list: ["Poczta i domena działają", "Konta są uporządkowane i na Twoje nazwisko", "Wszystko, co ważne, ma kopię"],
      grownUp: "partner IT, wsparcie IT, domeny, Microsoft 365, Google Workspace, kopie zapasowe",
      link: "Więcej o pomocy IT",
    },
    {
      title: "Uczymy AI Twoich nudnych zadań.",
      text: "AI to pomocnik, który bardzo szybko czyta i pisze. Robi pierwszy szkic. Ostatnie słowo masz Ty.",
      list: ["Odpowiada na pytania, które ciągle wracają", "Czyta papiery i wypełnia tabelę", "Znajduje rzeczy w Twoich dokumentach"],
      grownUp: "asystenci AI, chatboty, automatyzacja, przetwarzanie dokumentów",
      link: "Więcej o AI",
    },
  ],
  calls: { before: ["Firma od hostingu", "Firma od poczty", "Ktoś, kto zrobił starą stronę", "Twój siostrzeniec"], now: "Teraz pytasz tylko nas:" },
  ai: {
    label: "Przykład",
    from: "Klientka pisze",
    question: "Dzień dobry! Czy w sobotę jest otwarte? I czy mogę przyjść z psem?",
    draftLabel: "AI napisała to za Ciebie",
    draft: "Dzień dobry! Tak, w sobotę mamy otwarte od 9 do 16. Psy są mile widziane. Do zobaczenia!",
    send: "Ty klikasz „wyślij”",
  },
  work: {
    title: "To zrobiliśmy",
    items: ["Strona dla kliniki fizjoterapii", "Strona dla stowarzyszenia naukowego", "Narzędzie do sprawdzania, z kim masz do czynienia", "Strona zabawki, którą można pacnąć"],
    all: "Zobacz wszystko",
  },
  steps: {
    title: "Jak to działa",
    items: [
      { title: "Mówisz nam, co Cię denerwuje.", text: "Napisz tak, jak mówisz. Trudne słowa nie są potrzebne." },
      { title: "Mówimy, ile to kosztuje.", text: "Dostajesz plan i cenę na piśmie. Zaczynamy, gdy powiesz „tak”." },
      { title: "Robimy to. Zostaje u Ciebie.", text: "Strona, domena i konta są Twoje. Jeśli chcesz, zostajemy w pobliżu." },
    ],
  },
  people: {
    title: "Dwie osoby. Żadnego call center.",
    text: "Websiteli to dwoje programistów w Szwajcarii: jedno z Węgier, drugie z Polski. Osoby, do których piszesz, same wykonują tę pracę.",
    link: "Kim jesteśmy",
  },
  faq: {
    title: "Dobre pytania",
    items: [
      { question: "Ile to kosztuje?", answer: "To zależy od tego, czego potrzebujesz. Najpierw patrzymy, potem wysyłamy cenę na piśmie. Bez Twojego „tak” nic nie zaczynamy." },
      { question: "Czy to naprawdę będzie moje?", answer: "Tak. Strona, domena i konta należą do Ciebie. Jeśli odejdziesz, zabierasz je ze sobą." },
      { question: "Czy z moimi klientami będzie rozmawiał robot?", answer: "Tylko jeśli tego chcesz. Zwykle AI pisze szkic, a człowiek czyta go przed wysłaniem." },
      { question: "Mam już stronę. Pomożecie?", answer: "Tak. Możemy ją naprawić, zaopiekować się nią albo zrobić nową. Możemy też pomóc tylko w IT lub AI." },
    ],
  },
  end: { title: "To co Cię denerwuje?", text: "Wystarczy jedno zdanie. Powiemy, czy umiemy pomóc.", cta: "Napisz do nas", or: "albo na WhatsAppie" },
  services: { title: "Strony, marketing, pomoc IT i AI.", packages: "Gotowe pakiety", all: "Cała lista, w języku dorosłych" },
  needs: { marketing: "Pomoc z marketingiem", it: "Pomoc z IT", ai: "Pomoc z AI" },
};

const es: SimpleContent = {
  seo: {
    title: "Webs, marketing, soporte informático e IA para pequeñas empresas | Websiteli",
    description: "Tú llevas tu negocio. Nosotros, lo del ordenador: hacemos tu web, cuidamos tu informática y ponemos la IA a hacer lo aburrido.",
  },
  business: "Socio informático suizo para pequeñas empresas: webs, marketing, soporte informático y servicios de IA para tareas repetitivas.",
  nav: { what: "Qué hacemos", work: "Nuestro trabajo", check: "Revisión web gratis", cta: "Escríbenos" },
  hero: {
    title: ["Tú llevas tu negocio.", "Nosotros, lo del ordenador."],
    text: "Hacemos tu web y te damos a conocer. Te ayudamos cuando la tecnología se rebela. Y le enseñamos a la IA tus tareas aburridas.",
    cta: "Cuéntanos qué necesitas",
    work: "Mira lo que hemos hecho",
  },
  note: {
    title: "¿Qué te molesta?",
    hint: "Márcalo. Nos encargamos.",
    items: [
      { worry: "Necesitamos una web", answer: "La hacemos y la ponemos en internet." },
      { worry: "Google no nos conoce", answer: "Preparamos tu web y tu perfil de Google para que te encuentren." },
      { worry: "No tengo tiempo para Instagram", answer: "Lo creamos y lo llevamos por ti." },
      { worry: "El correo no va. Otra vez.", answer: "Lo arreglamos y lo vigilamos." },
      { worry: "¿¿Quién tiene la contraseña??", answer: "Ordenamos tus cuentas. Siguen siendo tuyas." },
      { worry: "La misma pregunta 20 veces al día", answer: "La IA escribe la respuesta. Tú la envías." },
      { worry: "Pasar facturas a Excel", answer: "La IA las lee y rellena la tabla." },
    ],
    send: "Envíanos esta lista",
    intro: "Hola, Websiteli. Esto está en mi lista:",
  },
  offersTitle: "Hacemos tres cosas.",
  grownUps: "Los mayores lo llaman",
  offers: [
    {
      title: "Hacemos tu web y te damos a conocer.",
      text: "Es tu escaparate en internet. La gente ve qué haces y cómo hablar contigo. Y ayudamos a que lo encuentren.",
      list: ["Se ve bien en cualquier móvil", "Tiene un botón para llamar, escribir o reservar", "Google, Instagram y Facebook: los creamos y los llevamos", "Es tuya, no nuestra"],
      grownUp: "diseño web, desarrollo web, SEO básico, reservas online, mantenimiento, marketing, redes sociales, Perfil de Empresa en Google",
      link: "Más sobre webs",
      secondLink: "Más sobre marketing",
    },
    {
      title: "Cuidamos de tus cosas del ordenador.",
      text: "¿Algo no funciona? Pregúntanos. No hace falta que sepas cómo se llama.",
      list: ["Tu correo y tu dominio funcionan", "Tus cuentas están en orden y a tu nombre", "Hay una copia de todo lo importante"],
      grownUp: "socio informático, soporte informático, dominios, Microsoft 365, Google Workspace, copias de seguridad",
      link: "Más sobre ayuda informática",
    },
    {
      title: "Le enseñamos a la IA tus tareas aburridas.",
      text: "La IA es una ayudante que lee y escribe muy rápido. Ella hace el borrador. Tú tienes la última palabra.",
      list: ["Responde a las preguntas de siempre", "Lee papeles y rellena la tabla", "Encuentra cosas en tus propios documentos"],
      grownUp: "asistentes de IA, chatbots, automatización, procesamiento de documentos",
      link: "Más sobre IA",
    },
  ],
  calls: { before: ["La empresa del hosting", "La empresa del correo", "Quien hizo la web antigua", "Tu sobrino"], now: "Ahora nos preguntas a nosotros:" },
  ai: {
    label: "Ejemplo",
    from: "Una clienta escribe",
    question: "¡Hola! ¿Abrís el sábado? ¿Y puedo ir con mi perro?",
    draftLabel: "La IA ha escrito esto por ti",
    draft: "¡Hola! Sí, el sábado abrimos de 9 a 16 h. Los perros son bienvenidos. ¡Hasta pronto!",
    send: "Tú pulsas enviar",
  },
  work: {
    title: "Cosas que hemos hecho",
    items: ["Una web para una clínica de fisioterapia", "Una web para una asociación científica", "Una herramienta para saber con quién tratas", "La página de un juguete para darle un manotazo"],
    all: "Ver todo",
  },
  steps: {
    title: "Cómo va",
    items: [
      { title: "Nos cuentas qué te molesta.", text: "Escríbelo como lo dirías. No hacen falta palabras técnicas." },
      { title: "Te decimos cuánto cuesta.", text: "Recibes el plan y el precio por escrito. Empezamos cuando digas que sí." },
      { title: "Lo hacemos. Es tuyo.", text: "La web, el dominio y las cuentas son tuyos. Si quieres, seguimos cerca." },
    ],
  },
  people: {
    title: "Dos personas. Ningún call center.",
    text: "Websiteli son dos personas que programan en Suiza, una de Hungría y otra de Polonia. A quien escribes es quien hace el trabajo.",
    link: "Quiénes somos",
  },
  faq: {
    title: "Buenas preguntas",
    items: [
      { question: "¿Cuánto cuesta?", answer: "Depende de lo que necesites. Primero lo miramos y te enviamos el precio por escrito. No empezamos hasta que digas que sí." },
      { question: "¿De verdad es mío?", answer: "Sí. La web, el dominio y las cuentas son tuyos. Si te vas, te los llevas." },
      { question: "¿Un robot va a hablar con mis clientes?", answer: "Solo si tú quieres. Normalmente la IA escribe un borrador y una persona lo lee antes de enviarlo." },
      { question: "Ya tengo una web. ¿Podéis ayudarme?", answer: "Sí. Podemos arreglarla, cuidarla o hacer una nueva. O ayudarte solo con la informática o la IA." },
    ],
  },
  end: { title: "Entonces, ¿qué te molesta?", text: "Basta una frase. Te diremos si podemos ayudarte.", cta: "Escríbenos", or: "o por WhatsApp" },
  services: { title: "Webs, marketing, ayuda informática e IA.", packages: "Paquetes ya preparados", all: "La lista completa, en palabras de mayores" },
  needs: { marketing: "Ayuda con el marketing", it: "Ayuda con la informática", ai: "Ayuda con la IA" },
};

const fr: SimpleContent = {
  seo: {
    title: "Sites web, marketing, support informatique et IA pour PME en Suisse | Websiteli",
    description: "Vous gérez votre entreprise. On s’occupe de l’informatique : votre site, votre support IT et l’IA pour les tâches ennuyeuses. En Suisse.",
  },
  business: "Partenaire informatique suisse pour PME : sites web, marketing, support IT et services d’IA pour les tâches répétitives.",
  nav: { what: "Ce qu’on fait", work: "Nos réalisations", check: "Analyse gratuite du site", cta: "Écrivez-nous" },
  hero: {
    title: ["Vous gérez votre entreprise.", "On s’occupe de l’informatique."],
    text: "On crée votre site et on vous fait connaître. On vous aide quand la technique fait des siennes. Et on apprend vos tâches ennuyeuses à l’IA.",
    cta: "Dites-nous ce qu’il vous faut",
    work: "Voir ce qu’on a fait",
  },
  note: {
    title: "Qu’est-ce qui vous agace ?",
    hint: "Cochez. On s’en charge.",
    items: [
      { worry: "Il nous faut un site", answer: "On le crée et on le met en ligne." },
      { worry: "Google ne nous connaît pas", answer: "On prépare votre site et votre fiche Google pour qu’on vous trouve." },
      { worry: "Pas le temps pour Instagram", answer: "On le crée et on s’en occupe." },
      { worry: "L’e-mail est en panne. Encore.", answer: "On le répare, puis on le surveille." },
      { worry: "Qui a le mot de passe ??", answer: "On range vos comptes. Ils restent à vous." },
      { worry: "La même question 20 fois par jour", answer: "L’IA écrit la réponse. Vous l’envoyez." },
      { worry: "Recopier les factures dans Excel", answer: "L’IA les lit et remplit le tableau." },
    ],
    send: "Envoyez-nous cette liste",
    intro: "Bonjour Websiteli, voici ma liste :",
  },
  offersTitle: "On fait trois choses.",
  grownUps: "Les grands appellent ça",
  offers: [
    {
      title: "On crée votre site et on vous fait connaître.",
      text: "C’est votre vitrine sur internet. Les gens voient ce que vous faites et comment vous joindre. Et on aide les gens à la trouver.",
      list: ["Il est beau sur tous les téléphones", "Il a un bouton pour appeler, écrire ou réserver", "Google, Instagram et Facebook : créés et gérés pour vous", "Il est à vous, pas à nous"],
      grownUp: "webdesign, développement web, bases SEO, réservation en ligne, maintenance, marketing, réseaux sociaux, fiche d’établissement Google",
      link: "En savoir plus sur les sites",
      secondLink: "En savoir plus sur le marketing",
    },
    {
      title: "On s’occupe de vos soucis d’ordinateur.",
      text: "Quelque chose ne marche pas ? Demandez-nous. Pas besoin de savoir comment ça s’appelle.",
      list: ["Votre e-mail et votre domaine fonctionnent", "Vos comptes sont en ordre et à votre nom", "Tout ce qui compte existe en copie"],
      grownUp: "partenaire IT, support informatique, domaines, Microsoft 365, Google Workspace, sauvegardes",
      link: "En savoir plus sur l’aide IT",
    },
    {
      title: "On apprend vos tâches ennuyeuses à l’IA.",
      text: "L’IA est une aide qui lit et écrit très vite. Elle fait le brouillon. Vous avez le dernier mot.",
      list: ["Elle répond aux questions qui reviennent toujours", "Elle lit les papiers et remplit le tableau", "Elle retrouve des choses dans vos documents"],
      grownUp: "assistants IA, chatbots, automatisation, traitement de documents",
      link: "En savoir plus sur l’IA",
    },
  ],
  calls: { before: ["L’hébergeur", "Le fournisseur d’e-mail", "La personne qui a fait l’ancien site", "Votre neveu"], now: "Maintenant, vous nous demandez :" },
  ai: {
    label: "Exemple",
    from: "Une cliente écrit",
    question: "Bonjour ! Êtes-vous ouverts samedi ? Et mon chien peut-il venir ?",
    draftLabel: "L’IA a écrit ceci pour vous",
    draft: "Bonjour ! Oui, samedi nous sommes ouverts de 9 h à 16 h. Les chiens sont les bienvenus. À bientôt !",
    send: "Vous cliquez sur envoyer",
  },
  work: {
    title: "Ce qu’on a fait",
    items: ["Un site pour un cabinet de physiothérapie", "Un site pour une association scientifique", "Un outil pour vérifier à qui on a affaire", "La page d’un jouet à taper"],
    all: "Tout voir",
  },
  steps: {
    title: "Comment ça se passe",
    items: [
      { title: "Vous nous dites ce qui vous agace.", text: "Écrivez-le comme vous le diriez. Pas besoin de mots techniques." },
      { title: "On vous dit ce que ça coûte.", text: "Vous recevez le plan et le prix par écrit. On commence quand vous dites oui." },
      { title: "On le fait. C’est à vous.", text: "Le site, le domaine et les comptes vous appartiennent. On reste là si vous le souhaitez." },
    ],
  },
  people: {
    title: "Deux personnes. Pas de centre d’appels.",
    text: "Websiteli, ce sont deux développeurs en Suisse, l’un d’origine hongroise, l’autre polonaise. Les personnes à qui vous écrivez sont celles qui font le travail.",
    link: "Qui on est",
  },
  faq: {
    title: "Bonnes questions",
    items: [
      { question: "Combien ça coûte ?", answer: "Ça dépend de vos besoins. On regarde d’abord, puis on vous envoie le prix par écrit. Rien ne commence avant votre oui." },
      { question: "C’est vraiment à moi ?", answer: "Oui. Le site, le domaine et les comptes sont à vous. Si vous partez, vous les emportez." },
      { question: "Un robot va-t-il parler à mes clients ?", answer: "Seulement si vous le voulez. En général, l’IA écrit un brouillon et une personne le relit avant l’envoi." },
      { question: "J’ai déjà un site. Pouvez-vous m’aider ?", answer: "Oui. On peut le réparer, s’en occuper ou en faire un nouveau. Ou vous aider seulement pour l’IT ou l’IA." },
    ],
  },
  end: { title: "Alors, qu’est-ce qui vous agace ?", text: "Une phrase suffit. On vous dira si on peut aider.", cta: "Écrivez-nous", or: "ou sur WhatsApp" },
  services: { title: "Sites web, marketing, aide IT et IA.", packages: "Des offres toutes prêtes", all: "La liste complète, avec les mots des grands" },
  needs: { marketing: "De l’aide pour le marketing", it: "De l’aide pour l’IT", ai: "De l’aide avec l’IA" },
};

const it: SimpleContent = {
  seo: {
    title: "Siti web, marketing, supporto IT e AI per piccole imprese in Svizzera | Websiteli",
    description: "Tu mandi avanti l’azienda. Al computer pensiamo noi: facciamo il sito, curiamo l’IT e affidiamo all’AI i lavori noiosi. In Svizzera.",
  },
  business: "Partner IT svizzero per piccole imprese: siti web, marketing, supporto informatico e servizi AI per i lavori ripetitivi.",
  nav: { what: "Cosa facciamo", work: "I nostri lavori", check: "Controllo gratuito del sito", cta: "Scrivici" },
  hero: {
    title: ["Tu mandi avanti l’azienda.", "Al computer pensiamo noi."],
    text: "Facciamo il tuo sito e ti facciamo conoscere. Ti aiutiamo quando la tecnologia fa i capricci. E insegniamo all’AI i tuoi lavori noiosi.",
    cta: "Dicci cosa ti serve",
    work: "Guarda cosa abbiamo fatto",
  },
  note: {
    title: "Cosa ti dà fastidio?",
    hint: "Spuntalo. Ci pensiamo noi.",
    items: [
      { worry: "Ci serve un sito", answer: "Lo facciamo e lo mettiamo online." },
      { worry: "Google non ci conosce", answer: "Prepariamo il sito e il profilo Google, così ti trovano." },
      { worry: "Non ho tempo per Instagram", answer: "Lo creiamo e lo seguiamo noi." },
      { worry: "L’email non va. Di nuovo.", answer: "La sistemiamo e la teniamo d’occhio." },
      { worry: "Chi ha la password??", answer: "Mettiamo in ordine i tuoi account. Restano tuoi." },
      { worry: "La stessa domanda 20 volte al giorno", answer: "L’AI scrive la risposta. Tu la invii." },
      { worry: "Copiare fatture in Excel", answer: "L’AI le legge e compila la tabella." },
    ],
    send: "Mandaci questa lista",
    intro: "Ciao Websiteli, ecco la mia lista:",
  },
  offersTitle: "Facciamo tre cose.",
  grownUps: "I grandi lo chiamano",
  offers: [
    {
      title: "Facciamo il tuo sito e ti facciamo conoscere.",
      text: "È la tua vetrina su internet. Le persone vedono cosa fai e come contattarti. E aiutiamo le persone a trovarla.",
      list: ["Si vede bene su ogni telefono", "Ha un pulsante per chiamare, scrivere o prenotare", "Google, Instagram e Facebook: creati e seguiti da noi", "È tuo, non nostro"],
      grownUp: "web design, sviluppo web, basi SEO, prenotazioni online, manutenzione, marketing, social media, profilo dell’attività su Google",
      link: "Di più sui siti",
      secondLink: "Di più sul marketing",
    },
    {
      title: "Ci occupiamo delle tue cose al computer.",
      text: "Qualcosa non funziona? Chiedi a noi. Non serve sapere come si chiama.",
      list: ["Email e dominio funzionano", "I tuoi account sono in ordine e a tuo nome", "C’è una copia di tutto ciò che conta"],
      grownUp: "partner IT, supporto informatico, domini, Microsoft 365, Google Workspace, backup",
      link: "Di più sull’aiuto IT",
    },
    {
      title: "Insegniamo all’AI i tuoi lavori noiosi.",
      text: "L’AI è un aiutante che legge e scrive velocissimo. Lei fa la bozza. L’ultima parola è tua.",
      list: ["Risponde alle domande di sempre", "Legge i documenti e compila la tabella", "Trova le cose nei tuoi documenti"],
      grownUp: "assistenti AI, chatbot, automazione, elaborazione di documenti",
      link: "Di più sull’AI",
    },
  ],
  calls: { before: ["L’azienda dell’hosting", "Il fornitore dell’email", "Chi ha fatto il vecchio sito", "Tuo nipote"], now: "Adesso chiedi a noi:" },
  ai: {
    label: "Esempio",
    from: "Una cliente scrive",
    question: "Ciao! Siete aperti sabato? E posso portare il cane?",
    draftLabel: "L’AI ha scritto questo per te",
    draft: "Ciao! Sì, sabato siamo aperti dalle 9 alle 16. I cani sono i benvenuti. A presto!",
    send: "Tu premi invia",
  },
  work: {
    title: "Cose che abbiamo fatto",
    items: ["Un sito per uno studio di fisioterapia", "Un sito per un’associazione scientifica", "Uno strumento per capire con chi hai a che fare", "La pagina di un giocattolo da schiaffeggiare"],
    all: "Vedi tutto",
  },
  steps: {
    title: "Come funziona",
    items: [
      { title: "Ci dici cosa ti dà fastidio.", text: "Scrivilo come lo diresti. Non servono parole tecniche." },
      { title: "Ti diciamo quanto costa.", text: "Ricevi il piano e il prezzo per iscritto. Iniziamo quando dici sì." },
      { title: "Lo facciamo. Resta tuo.", text: "Sito, dominio e account sono tuoi. Se vuoi, restiamo nei paraggi." },
    ],
  },
  people: {
    title: "Due persone. Nessun call center.",
    text: "Websiteli è fatta da due sviluppatori in Svizzera, uno di origine ungherese e uno polacca. Le persone a cui scrivi sono quelle che fanno il lavoro.",
    link: "Chi siamo",
  },
  faq: {
    title: "Buone domande",
    items: [
      { question: "Quanto costa?", answer: "Dipende da cosa ti serve. Prima guardiamo, poi ti mandiamo il prezzo per iscritto. Non iniziamo senza il tuo sì." },
      { question: "È davvero mio?", answer: "Sì. Sito, dominio e account sono tuoi. Se te ne vai, li porti con te." },
      { question: "Un robot parlerà con i miei clienti?", answer: "Solo se lo vuoi. Di solito l’AI scrive una bozza e una persona la legge prima dell’invio." },
      { question: "Ho già un sito. Potete aiutarmi?", answer: "Sì. Possiamo sistemarlo, curarlo o farne uno nuovo. Oppure aiutarti solo con l’IT o l’AI." },
    ],
  },
  end: { title: "Allora, cosa ti dà fastidio?", text: "Basta una frase. Ti diciamo se possiamo aiutarti.", cta: "Scrivici", or: "o su WhatsApp" },
  services: { title: "Siti web, marketing, aiuto IT e AI.", packages: "Pacchetti già pronti", all: "La lista completa, con le parole dei grandi" },
  needs: { marketing: "Aiuto con il marketing", it: "Aiuto con l’IT", ai: "Aiuto con l’AI" },
};

const cz: SimpleContent = {
  seo: {
    title: "Weby, marketing, IT pomoc a AI pro malé firmy | Websiteli",
    description: "Vy vedete firmu. My řešíme počítače: uděláme web, postaráme se o IT a naučíme AI nudné úkoly.",
  },
  business: "Švýcarský IT partner pro malé firmy: weby, marketing, IT podpora a služby AI pro opakující se práci.",
  nav: { what: "Co děláme", work: "Naše práce", check: "Kontrola webu zdarma", cta: "Napište nám" },
  hero: {
    title: ["Vy vedete firmu.", "My řešíme počítače."],
    text: "Uděláme vám web a pomůžeme, aby vás našli. Pomůžeme, když technika zlobí. A naučíme AI vaše nudné úkoly.",
    cta: "Řekněte nám, co potřebujete",
    work: "Podívejte se, co jsme udělali",
  },
  note: {
    title: "Co vás štve?",
    hint: "Odškrtněte. Vezmeme to.",
    items: [
      { worry: "Potřebujeme web", answer: "Postavíme ho a dáme na internet." },
      { worry: "Google nás nezná", answer: "Nastavíme web i profil na Googlu, aby vás lidé našli." },
      { worry: "Nemám čas na Instagram", answer: "Založíme ho a budeme se o něj starat." },
      { worry: "Nejde e-mail. Zase.", answer: "Opravíme ho a pohlídáme." },
      { worry: "Kdo má heslo??", answer: "Uděláme pořádek v účtech. Zůstanou vaše." },
      { worry: "Stejná otázka 20krát denně", answer: "AI napíše odpověď. Vy ji odešlete." },
      { worry: "Přepisování faktur do Excelu", answer: "AI je přečte a vyplní tabulku." },
    ],
    send: "Pošlete nám tento seznam",
    intro: "Dobrý den, Websiteli, tohle mám na seznamu:",
  },
  offersTitle: "Děláme tři věci.",
  grownUps: "Dospělí tomu říkají",
  offers: [
    {
      title: "Uděláme vám web a pomůžeme, aby vás našli.",
      text: "Je to vaše výloha na internetu. Lidé uvidí, co děláte a jak se vám ozvat. A my pomůžeme, aby ji našli.",
      list: ["Vypadá dobře na každém telefonu", "Má tlačítko na zavolání, napsání nebo rezervaci", "Google, Instagram a Facebook: založíme je a staráme se o ně", "Patří vám, ne nám"],
      grownUp: "webdesign, vývoj webu, základy SEO, online rezervace, údržba, marketing, sociální sítě, firemní profil na Googlu",
      link: "Více o webech",
      secondLink: "Více o marketingu",
    },
    {
      title: "Postaráme se o vaše počítačové věci.",
      text: "Něco nefunguje? Zeptejte se nás. Nemusíte vědět, jak se to jmenuje.",
      list: ["E-mail a doména fungují", "Účty jsou v pořádku a na vaše jméno", "Všechno důležité má kopii"],
      grownUp: "IT partner, IT podpora, domény, Microsoft 365, Google Workspace, zálohy",
      link: "Více o IT pomoci",
    },
    {
      title: "Naučíme AI vaše nudné úkoly.",
      text: "AI je pomocník, který velmi rychle čte a píše. Připraví návrh. Poslední slovo máte vy.",
      list: ["Odpovídá na otázky, které chodí pořád", "Přečte papíry a vyplní tabulku", "Najde věci ve vašich dokumentech"],
      grownUp: "AI asistenti, chatboti, automatizace, zpracování dokumentů",
      link: "Více o AI",
    },
  ],
  calls: { before: ["Firma s hostingem", "Firma s e-mailem", "Ten, kdo dělal starý web", "Váš synovec"], now: "Teď se ptáte jen nás:" },
  ai: {
    label: "Příklad",
    from: "Zákaznice píše",
    question: "Dobrý den! Máte v sobotu otevřeno? A můžu vzít psa?",
    draftLabel: "Tohle za vás napsala AI",
    draft: "Dobrý den! Ano, v sobotu máme otevřeno od 9 do 16 hodin. Psi jsou vítáni. Těšíme se!",
    send: "Vy stisknete odeslat",
  },
  work: {
    title: "Co jsme udělali",
    items: ["Web pro fyzioterapii", "Web pro vědeckou asociaci", "Nástroj na ověření, s kým máte co do činění", "Stránka hračky, do které se dá plácnout"],
    all: "Zobrazit vše",
  },
  steps: {
    title: "Jak to probíhá",
    items: [
      { title: "Řeknete nám, co vás štve.", text: "Napište to tak, jak byste to řekli. Odborná slova nejsou potřeba." },
      { title: "Řekneme vám, kolik to stojí.", text: "Plán i cenu dostanete písemně. Začneme, až řeknete ano." },
      { title: "Uděláme to. Je to vaše.", text: "Web, doména i účty patří vám. Když budete chtít, zůstaneme nablízku." },
    ],
  },
  people: {
    title: "Dva lidé. Žádné call centrum.",
    text: "Websiteli jsou dva vývojáři ve Švýcarsku, jeden z Maďarska a druhý z Polska. Komu píšete, ten tu práci také dělá.",
    link: "Kdo jsme",
  },
  faq: {
    title: "Dobré otázky",
    items: [
      { question: "Kolik to stojí?", answer: "Záleží na tom, co potřebujete. Nejdřív se podíváme a pak pošleme cenu písemně. Bez vašeho ano nezačneme." },
      { question: "Bude to opravdu moje?", answer: "Ano. Web, doména i účty patří vám. Když odejdete, vezmete si je s sebou." },
      { question: "Bude s mými zákazníky mluvit robot?", answer: "Jen když budete chtít. Většinou AI napíše návrh a člověk ho před odesláním přečte." },
      { question: "Web už mám. Pomůžete i tak?", answer: "Ano. Můžeme ho opravit, starat se o něj nebo udělat nový. Nebo pomůžeme jen s IT či AI." },
    ],
  },
  end: { title: "Tak co vás štve?", text: "Stačí jedna věta. Řekneme vám, jestli umíme pomoct.", cta: "Napište nám", or: "nebo na WhatsApp" },
  services: { title: "Weby, marketing, IT pomoc a AI.", packages: "Hotové balíčky", all: "Celý seznam, řečí dospělých" },
  needs: { marketing: "Pomoc s marketingem", it: "Pomoc s IT", ai: "Pomoc s AI" },
};

const sk: SimpleContent = {
  seo: {
    title: "Weby, marketing, IT pomoc a AI pre malé firmy | Websiteli",
    description: "Vy vediete firmu. My riešime počítače: urobíme web, postaráme sa o IT a naučíme AI nudné úlohy.",
  },
  business: "Švajčiarsky IT partner pre malé firmy: weby, marketing, IT podpora a služby AI na opakujúcu sa prácu.",
  nav: { what: "Čo robíme", work: "Naša práca", check: "Kontrola webu zdarma", cta: "Napíšte nám" },
  hero: {
    title: ["Vy vediete firmu.", "My riešime počítače."],
    text: "Urobíme vám web a pomôžeme, aby vás našli. Pomôžeme, keď technika hnevá. A naučíme AI vaše nudné úlohy.",
    cta: "Povedzte nám, čo potrebujete",
    work: "Pozrite si, čo sme urobili",
  },
  note: {
    title: "Čo vás hnevá?",
    hint: "Odškrtnite. Vezmeme to.",
    items: [
      { worry: "Potrebujeme web", answer: "Postavíme ho a dáme na internet." },
      { worry: "Google nás nepozná", answer: "Nastavíme web aj profil na Googli, aby vás ľudia našli." },
      { worry: "Nemám čas na Instagram", answer: "Založíme ho a budeme sa oň starať." },
      { worry: "Nejde e-mail. Zase.", answer: "Opravíme ho a postrážime." },
      { worry: "Kto má heslo??", answer: "Urobíme poriadok v účtoch. Zostanú vaše." },
      { worry: "Rovnaká otázka 20-krát denne", answer: "AI napíše odpoveď. Vy ju odošlete." },
      { worry: "Prepisovanie faktúr do Excelu", answer: "AI ich prečíta a vyplní tabuľku." },
    ],
    send: "Pošlite nám tento zoznam",
    intro: "Dobrý deň, Websiteli, toto mám na zozname:",
  },
  offersTitle: "Robíme tri veci.",
  grownUps: "Dospelí tomu hovoria",
  offers: [
    {
      title: "Urobíme vám web a pomôžeme, aby vás našli.",
      text: "Je to váš výklad na internete. Ľudia uvidia, čo robíte a ako sa vám ozvať. A my pomôžeme, aby ho našli.",
      list: ["Vyzerá dobre na každom telefóne", "Má tlačidlo na zavolanie, napísanie alebo rezerváciu", "Google, Instagram a Facebook: založíme ich a staráme sa o ne", "Patrí vám, nie nám"],
      grownUp: "webdizajn, vývoj webu, základy SEO, online rezervácie, údržba, marketing, sociálne siete, firemný profil na Googli",
      link: "Viac o weboch",
      secondLink: "Viac o marketingu",
    },
    {
      title: "Postaráme sa o vaše počítačové veci.",
      text: "Niečo nefunguje? Spýtajte sa nás. Nemusíte vedieť, ako sa to volá.",
      list: ["E-mail a doména fungujú", "Účty sú v poriadku a na vaše meno", "Všetko dôležité má kópiu"],
      grownUp: "IT partner, IT podpora, domény, Microsoft 365, Google Workspace, zálohy",
      link: "Viac o IT pomoci",
    },
    {
      title: "Naučíme AI vaše nudné úlohy.",
      text: "AI je pomocník, ktorý veľmi rýchlo číta a píše. Pripraví návrh. Posledné slovo máte vy.",
      list: ["Odpovedá na otázky, ktoré chodia stále", "Prečíta papiere a vyplní tabuľku", "Nájde veci vo vašich dokumentoch"],
      grownUp: "AI asistenti, chatboty, automatizácia, spracovanie dokumentov",
      link: "Viac o AI",
    },
  ],
  calls: { before: ["Firma s hostingom", "Firma s e-mailom", "Ten, kto robil starý web", "Váš synovec"], now: "Teraz sa pýtate len nás:" },
  ai: {
    label: "Príklad",
    from: "Zákazníčka píše",
    question: "Dobrý deň! Máte v sobotu otvorené? A môžem vziať psa?",
    draftLabel: "Toto za vás napísala AI",
    draft: "Dobrý deň! Áno, v sobotu máme otvorené od 9 do 16 hodiny. Psy sú vítané. Tešíme sa!",
    send: "Vy stlačíte odoslať",
  },
  work: {
    title: "Čo sme urobili",
    items: ["Web pre fyzioterapiu", "Web pre vedeckú asociáciu", "Nástroj na overenie, s kým máte do činenia", "Stránka hračky, do ktorej sa dá plesnúť"],
    all: "Zobraziť všetko",
  },
  steps: {
    title: "Ako to prebieha",
    items: [
      { title: "Poviete nám, čo vás hnevá.", text: "Napíšte to tak, ako by ste to povedali. Odborné slová netreba." },
      { title: "Povieme vám, koľko to stojí.", text: "Plán aj cenu dostanete písomne. Začneme, keď poviete áno." },
      { title: "Urobíme to. Je to vaše.", text: "Web, doména aj účty patria vám. Ak budete chcieť, zostaneme nablízku." },
    ],
  },
  people: {
    title: "Dvaja ľudia. Žiadne call centrum.",
    text: "Websiteli sú dvaja vývojári vo Švajčiarsku, jeden z Maďarska a druhý z Poľska. Komu píšete, ten tú prácu aj robí.",
    link: "Kto sme",
  },
  faq: {
    title: "Dobré otázky",
    items: [
      { question: "Koľko to stojí?", answer: "Závisí od toho, čo potrebujete. Najprv sa pozrieme a potom pošleme cenu písomne. Bez vášho áno nezačneme." },
      { question: "Bude to naozaj moje?", answer: "Áno. Web, doména aj účty patria vám. Ak odídete, vezmete si ich so sebou." },
      { question: "Bude s mojimi zákazníkmi hovoriť robot?", answer: "Len ak to chcete. Väčšinou AI napíše návrh a človek ho pred odoslaním prečíta." },
      { question: "Web už mám. Pomôžete aj tak?", answer: "Áno. Môžeme ho opraviť, starať sa oň alebo urobiť nový. Alebo pomôžeme len s IT či AI." },
    ],
  },
  end: { title: "Tak čo vás hnevá?", text: "Stačí jedna veta. Povieme vám, či vieme pomôcť.", cta: "Napíšte nám", or: "alebo na WhatsApp" },
  services: { title: "Weby, marketing, IT pomoc a AI.", packages: "Hotové balíky", all: "Celý zoznam, rečou dospelých" },
  needs: { marketing: "Pomoc s marketingom", it: "Pomoc s IT", ai: "Pomoc s AI" },
};

const pt: SimpleContent = {
  seo: {
    title: "Sites, marketing, apoio informático e IA para pequenas empresas | Websiteli",
    description: "Você gere o negócio. Nós tratamos dos computadores: criamos o site, cuidamos da informática e pomos a IA a fazer o aborrecido.",
  },
  business: "Parceiro informático suíço para pequenas empresas: sites, marketing, apoio informático e serviços de IA para tarefas repetitivas.",
  nav: { what: "O que fazemos", work: "O nosso trabalho", check: "Análise gratuita do site", cta: "Escreva-nos" },
  hero: {
    title: ["Você gere o negócio.", "Nós tratamos dos computadores."],
    text: "Criamos o seu site e damos a conhecer o seu negócio. Ajudamos quando a tecnologia faz birra. E ensinamos à IA as suas tarefas aborrecidas.",
    cta: "Diga-nos do que precisa",
    work: "Veja o que já fizemos",
  },
  note: {
    title: "O que o chateia?",
    hint: "Assinale. Nós tratamos disso.",
    items: [
      { worry: "Precisamos de um site", answer: "Criamos o site e pomo-lo online." },
      { worry: "O Google não nos conhece", answer: "Preparamos o site e o perfil no Google para que o encontrem." },
      { worry: "Sem tempo para o Instagram", answer: "Criamos a conta e tratamos dela." },
      { worry: "O e-mail não funciona. Outra vez.", answer: "Arranjamos e ficamos de olho." },
      { worry: "Quem tem a palavra-passe??", answer: "Arrumamos as suas contas. Continuam suas." },
      { worry: "A mesma pergunta 20 vezes por dia", answer: "A IA escreve a resposta. Você envia." },
      { worry: "Passar faturas para o Excel", answer: "A IA lê tudo e preenche a tabela." },
    ],
    send: "Envie-nos esta lista",
    intro: "Olá Websiteli, isto está na minha lista:",
  },
  offersTitle: "Fazemos três coisas.",
  grownUps: "Os crescidos chamam-lhe",
  offers: [
    {
      title: "Criamos o seu site e damos a conhecer o seu negócio.",
      text: "É a sua montra na internet. As pessoas veem o que faz e como falar consigo. E ajudamos as pessoas a encontrá-la.",
      list: ["Fica bem em qualquer telemóvel", "Tem um botão para ligar, escrever ou reservar", "Google, Instagram e Facebook: criados e geridos por nós", "É seu, não nosso"],
      grownUp: "web design, desenvolvimento web, SEO básico, reservas online, manutenção, marketing, redes sociais, Perfil da Empresa no Google",
      link: "Mais sobre sites",
      secondLink: "Mais sobre marketing",
    },
    {
      title: "Cuidamos das suas coisas de computador.",
      text: "Algo não funciona? Pergunte-nos. Não precisa de saber como se chama.",
      list: ["O e-mail e o domínio funcionam", "As contas estão em ordem e em seu nome", "Há uma cópia de tudo o que é importante"],
      grownUp: "parceiro de TI, apoio informático, domínios, Microsoft 365, Google Workspace, cópias de segurança",
      link: "Mais sobre ajuda informática",
    },
    {
      title: "Ensinamos à IA as suas tarefas aborrecidas.",
      text: "A IA é uma ajudante que lê e escreve muito depressa. Ela faz o rascunho. A última palavra é sua.",
      list: ["Responde às perguntas de sempre", "Lê papéis e preenche a tabela", "Encontra coisas nos seus documentos"],
      grownUp: "assistentes de IA, chatbots, automação, processamento de documentos",
      link: "Mais sobre IA",
    },
  ],
  calls: { before: ["A empresa de alojamento", "A empresa do e-mail", "Quem fez o site antigo", "O seu sobrinho"], now: "Agora pergunta-nos a nós:" },
  ai: {
    label: "Exemplo",
    from: "Uma cliente escreve",
    question: "Olá! Estão abertos no sábado? E posso levar o meu cão?",
    draftLabel: "A IA escreveu isto por si",
    draft: "Olá! Sim, no sábado estamos abertos das 9h às 16h. Os cães são bem-vindos. Até breve!",
    send: "Você carrega em enviar",
  },
  work: {
    title: "Coisas que fizemos",
    items: ["Um site para uma clínica de fisioterapia", "Um site para uma associação científica", "Uma ferramenta para saber com quem está a lidar", "A página de um brinquedo para dar palmadas"],
    all: "Ver tudo",
  },
  steps: {
    title: "Como funciona",
    items: [
      { title: "Diz-nos o que o chateia.", text: "Escreva como diria em voz alta. Não são precisas palavras técnicas." },
      { title: "Dizemos quanto custa.", text: "Recebe o plano e o preço por escrito. Começamos quando disser que sim." },
      { title: "Fazemos. Fica seu.", text: "O site, o domínio e as contas são seus. Se quiser, continuamos por perto." },
    ],
  },
  people: {
    title: "Duas pessoas. Nenhum call center.",
    text: "A Websiteli são dois programadores na Suíça, um de origem húngara e outro polaca. As pessoas a quem escreve são as que fazem o trabalho.",
    link: "Quem somos",
  },
  faq: {
    title: "Boas perguntas",
    items: [
      { question: "Quanto custa?", answer: "Depende do que precisa. Primeiro vemos e depois enviamos o preço por escrito. Nada começa antes do seu sim." },
      { question: "É mesmo meu?", answer: "Sim. O site, o domínio e as contas são seus. Se sair, leva-os consigo." },
      { question: "Um robô vai falar com os meus clientes?", answer: "Só se quiser. Normalmente a IA escreve um rascunho e uma pessoa lê-o antes de seguir." },
      { question: "Já tenho um site. Podem ajudar na mesma?", answer: "Sim. Podemos arranjá-lo, cuidar dele ou fazer um novo. Ou ajudar só com informática ou IA." },
    ],
  },
  end: { title: "Então, o que o chateia?", text: "Basta uma frase. Dizemos-lhe se podemos ajudar.", cta: "Escreva-nos", or: "ou pelo WhatsApp" },
  services: { title: "Sites, marketing, ajuda informática e IA.", packages: "Pacotes prontos", all: "A lista completa, em palavras de crescidos" },
  needs: { marketing: "Ajuda com marketing", it: "Ajuda com informática", ai: "Ajuda com IA" },
};

const da: SimpleContent = {
  seo: {
    title: "Hjemmesider, marketing, IT-hjælp og AI til små virksomheder | Websiteli",
    description: "Du driver din virksomhed. Vi klarer computertingene: vi bygger din hjemmeside, passer din IT og lærer AI de kedelige opgaver.",
  },
  business: "Schweizisk IT-partner for små virksomheder: hjemmesider, marketing, IT-support og AI-løsninger til gentagne opgaver.",
  nav: { what: "Hvad vi laver", work: "Vores arbejde", check: "Gratis tjek af hjemmesiden", cta: "Skriv til os" },
  hero: {
    title: ["Du driver din virksomhed.", "Vi klarer computertingene."],
    text: "Vi bygger din hjemmeside og gør dig synlig. Vi hjælper, når teknikken driller. Og vi lærer AI dine kedelige opgaver.",
    cta: "Fortæl os, hvad du mangler",
    work: "Se, hvad vi har lavet",
  },
  note: {
    title: "Hvad irriterer dig?",
    hint: "Kryds det af. Vi tager det.",
    items: [
      { worry: "Vi mangler en hjemmeside", answer: "Vi bygger den og lægger den på nettet." },
      { worry: "Google kender os ikke", answer: "Vi sætter din side og din Google-profil op, så folk finder dig." },
      { worry: "Ingen tid til Instagram", answer: "Vi opretter den og passer den." },
      { worry: "Mailen virker ikke. Igen.", answer: "Vi fikser den og holder øje med den." },
      { worry: "Hvem har adgangskoden??", answer: "Vi rydder op i dine konti. De er stadig dine." },
      { worry: "Samme spørgsmål 20 gange om dagen", answer: "AI skriver svaret. Du trykker send." },
      { worry: "Taste fakturaer ind i Excel", answer: "AI læser dem og udfylder tabellen." },
    ],
    send: "Send os listen",
    intro: "Hej Websiteli, det her står på min liste:",
  },
  offersTitle: "Vi laver tre ting.",
  grownUps: "De voksne kalder det",
  offers: [
    {
      title: "Vi bygger din hjemmeside og gør dig synlig.",
      text: "Den er dit butiksvindue på nettet. Folk ser, hvad du laver, og hvordan de får fat i dig. Og vi hjælper folk med at finde det.",
      list: ["Ser godt ud på alle telefoner", "Har en knap til at ringe, skrive eller booke", "Google, Instagram og Facebook: oprettet og passet", "Er din, ikke vores"],
      grownUp: "webdesign, webudvikling, grundlæggende SEO, onlinebooking, vedligeholdelse, marketing, sociale medier, Google-virksomhedsprofil",
      link: "Mere om hjemmesider",
      secondLink: "Mere om marketing",
    },
    {
      title: "Vi passer dine computerting.",
      text: "Er der noget, der ikke virker? Spørg os. Du behøver ikke vide, hvad det hedder.",
      list: ["Din mail og dit domæne virker", "Dine konti er i orden og står i dit navn", "Der er en kopi af alt det vigtige"],
      grownUp: "IT-partner, IT-support, domæner, Microsoft 365, Google Workspace, backup",
      link: "Mere om IT-hjælp",
    },
    {
      title: "Vi lærer AI dine kedelige opgaver.",
      text: "AI er en hjælper, der læser og skriver meget hurtigt. Den laver udkastet. Du har det sidste ord.",
      list: ["Svarer på de spørgsmål, du altid får", "Læser papirer og udfylder tabellen", "Finder ting i dine egne dokumenter"],
      grownUp: "AI-assistenter, chatbots, automatisering, dokumentbehandling",
      link: "Mere om AI",
    },
  ],
  calls: { before: ["Hostingfirmaet", "Mailfirmaet", "Den, der lavede den gamle hjemmeside", "Din nevø"], now: "Nu spørger du bare os:" },
  ai: {
    label: "Eksempel",
    from: "En kunde skriver",
    question: "Hej! Har I åbent på lørdag? Og må min hund komme med?",
    draftLabel: "Det her har AI skrevet for dig",
    draft: "Hej! Ja, vi har åbent på lørdag fra 9 til 16. Hunde er velkomne. Vi ses!",
    send: "Du trykker send",
  },
  work: {
    title: "Ting, vi har lavet",
    items: ["En hjemmeside til en fysioklinik", "En hjemmeside til en videnskabelig forening", "Et værktøj til at tjekke, hvem du har med at gøre", "En side for et legetøj, man kan slå på"],
    all: "Se det hele",
  },
  steps: {
    title: "Sådan foregår det",
    items: [
      { title: "Du fortæller, hvad der irriterer.", text: "Skriv det, som du ville sige det. Ingen fagord nødvendige." },
      { title: "Vi fortæller, hvad det koster.", text: "Du får plan og pris på skrift. Vi går i gang, når du siger ja." },
      { title: "Vi gør det. Du beholder det.", text: "Hjemmeside, domæne og konti er dine. Vi bliver i nærheden, hvis du vil." },
    ],
  },
  people: {
    title: "To mennesker. Intet callcenter.",
    text: "Websiteli er to udviklere i Schweiz, en fra Ungarn og en fra Polen. Dem, du skriver til, er dem, der laver arbejdet.",
    link: "Hvem vi er",
  },
  faq: {
    title: "Gode spørgsmål",
    items: [
      { question: "Hvad koster det?", answer: "Det kommer an på, hvad du har brug for. Vi kigger først og sender prisen på skrift. Intet går i gang, før du siger ja." },
      { question: "Er det virkelig mit?", answer: "Ja. Hjemmesiden, domænet og kontiene er dine. Hvis du går, tager du dem med." },
      { question: "Kommer en robot til at tale med mine kunder?", answer: "Kun hvis du vil have det. Som regel skriver AI et udkast, og et menneske læser det, før det sendes." },
      { question: "Jeg har allerede en hjemmeside. Kan I hjælpe alligevel?", answer: "Ja. Vi kan reparere den, passe den eller lave en ny. Eller kun hjælpe med IT eller AI." },
    ],
  },
  end: { title: "Så, hvad irriterer dig?", text: "Én sætning er nok. Vi siger, om vi kan hjælpe.", cta: "Skriv til os", or: "eller på WhatsApp" },
  services: { title: "Hjemmesider, marketing, IT-hjælp og AI.", packages: "Færdige pakker", all: "Hele listen, på voksensprog" },
  needs: { marketing: "Hjælp til marketing", it: "Hjælp til IT", ai: "Hjælp til AI" },
};

const nl: SimpleContent = {
  seo: {
    title: "Websites, marketing, IT-hulp en AI voor kleine bedrijven | Websiteli",
    description: "Jij runt je bedrijf. Wij doen het computergedoe: we bouwen je website, zorgen voor je IT en leren AI de saaie klusjes.",
  },
  business: "Zwitserse IT-partner voor kleine bedrijven: websites, marketing, IT-ondersteuning en AI-diensten voor terugkerend werk.",
  nav: { what: "Wat we doen", work: "Ons werk", check: "Gratis websitecheck", cta: "Schrijf ons" },
  hero: {
    title: ["Jij runt je bedrijf.", "Wij doen het computergedoe."],
    text: "We bouwen je website en zorgen dat je gezien wordt. We helpen als de techniek kuren heeft. En we leren AI jouw saaie klusjes.",
    cta: "Vertel ons wat je nodig hebt",
    work: "Bekijk wat we maakten",
  },
  note: {
    title: "Waar baal je van?",
    hint: "Vink het af. Wij pakken het op.",
    items: [
      { worry: "We hebben een website nodig", answer: "We bouwen hem en zetten hem online." },
      { worry: "Google kent ons niet", answer: "We regelen je site en je Google-profiel, zodat mensen je vinden." },
      { worry: "Geen tijd voor Instagram", answer: "We maken het aan en houden het bij." },
      { worry: "De mail doet het niet. Alweer.", answer: "We maken het en houden het in de gaten." },
      { worry: "Wie heeft het wachtwoord??", answer: "We ordenen je accounts. Ze blijven van jou." },
      { worry: "20 keer per dag dezelfde vraag", answer: "AI schrijft het antwoord. Jij verstuurt het." },
      { worry: "Facturen overtypen in Excel", answer: "AI leest ze en vult de tabel in." },
    ],
    send: "Stuur ons deze lijst",
    intro: "Hoi Websiteli, dit staat op mijn lijst:",
  },
  offersTitle: "We doen drie dingen.",
  grownUps: "Grote mensen noemen dat",
  offers: [
    {
      title: "We bouwen je website en zorgen dat je gezien wordt.",
      text: "Het is je etalage op internet. Mensen zien wat je doet en hoe ze je bereiken. En wij helpen mensen hem te vinden.",
      list: ["Ziet er goed uit op elke telefoon", "Heeft een knop om te bellen, schrijven of boeken", "Google, Instagram en Facebook: aangemaakt en bijgehouden", "Is van jou, niet van ons"],
      grownUp: "webdesign, webontwikkeling, SEO-basis, online boeken, onderhoud, marketing, sociale media, Google-bedrijfsprofiel",
      link: "Meer over websites",
      secondLink: "Meer over marketing",
    },
    {
      title: "We zorgen voor je computerspullen.",
      text: "Werkt er iets niet? Vraag het ons. Je hoeft niet te weten hoe het heet.",
      list: ["Je mail en domein werken", "Je accounts zijn op orde en staan op jouw naam", "Van alles wat belangrijk is bestaat een kopie"],
      grownUp: "IT-partner, IT-ondersteuning, domeinen, Microsoft 365, Google Workspace, back-ups",
      link: "Meer over IT-hulp",
    },
    {
      title: "We leren AI jouw saaie klusjes.",
      text: "AI is een hulpje dat heel snel leest en schrijft. Het maakt de eerste versie. Jij hebt het laatste woord.",
      list: ["Beantwoordt de vragen die je altijd krijgt", "Leest papieren en vult de tabel in", "Vindt dingen in je eigen documenten"],
      grownUp: "AI-assistenten, chatbots, automatisering, documentverwerking",
      link: "Meer over AI",
    },
  ],
  calls: { before: ["Het hostingbedrijf", "Het mailbedrijf", "Wie de oude website ook gemaakt heeft", "Je neefje"], now: "Nu vraag je het gewoon aan ons:" },
  ai: {
    label: "Voorbeeld",
    from: "Een klant schrijft",
    question: "Hoi! Zijn jullie zaterdag open? En mag mijn hond mee?",
    draftLabel: "Dit heeft AI voor je geschreven",
    draft: "Hallo! Ja, zaterdag zijn we open van 9 tot 16 uur. Honden zijn welkom. Tot snel!",
    send: "Jij drukt op versturen",
  },
  work: {
    title: "Dingen die we maakten",
    items: ["Een website voor een fysiopraktijk", "Een website voor een wetenschappelijke vereniging", "Een hulpmiddel om te checken met wie je te maken hebt", "Een pagina voor speelgoed waar je op mag slaan"],
    all: "Bekijk alles",
  },
  steps: {
    title: "Zo gaat het",
    items: [
      { title: "Je vertelt waar je van baalt.", text: "Schrijf het zoals je het zou zeggen. Vaktermen hoeven niet." },
      { title: "Wij vertellen wat het kost.", text: "Je krijgt het plan en de prijs op papier. We beginnen als jij ja zegt." },
      { title: "Wij doen het. Jij houdt het.", text: "Website, domein en accounts zijn van jou. We blijven in de buurt als je dat wilt." },
    ],
  },
  people: {
    title: "Twee mensen. Geen callcenter.",
    text: "Websiteli is twee ontwikkelaars in Zwitserland, één uit Hongarije en één uit Polen. De mensen aan wie je schrijft, doen ook het werk.",
    link: "Wie we zijn",
  },
  faq: {
    title: "Goede vragen",
    items: [
      { question: "Wat kost het?", answer: "Dat hangt af van wat je nodig hebt. We kijken eerst en sturen je de prijs op papier. Zonder jouw ja beginnen we niet." },
      { question: "Is het echt van mij?", answer: "Ja. De website, het domein en de accounts zijn van jou. Ga je weg, dan neem je ze mee." },
      { question: "Gaat een robot met mijn klanten praten?", answer: "Alleen als jij dat wilt. Meestal schrijft AI een eerste versie en leest een mens die voordat hij weggaat." },
      { question: "Ik heb al een website. Kunnen jullie toch helpen?", answer: "Ja. We kunnen hem repareren, onderhouden of een nieuwe maken. Of alleen helpen met IT of AI." },
    ],
  },
  end: { title: "Dus, waar baal je van?", text: "Eén zin is genoeg. We zeggen of we kunnen helpen.", cta: "Schrijf ons", or: "of via WhatsApp" },
  services: { title: "Websites, marketing, IT-hulp en AI.", packages: "Kant-en-klare pakketten", all: "De hele lijst, in grotemensentaal" },
  needs: { marketing: "Hulp met marketing", it: "Hulp met IT", ai: "Hulp met AI" },
};

const ja: SimpleContent = {
  seo: {
    title: "小さな会社のためのWebサイト・マーケティング・ITサポート・AI | Websiteli",
    description: "あなたはお仕事を。パソコンのことは私たちが。Webサイト制作、マーケティング、ITサポート、退屈な作業をこなすAIをお手伝いします。",
  },
  business: "小規模事業者のためのスイスのITパートナー。Webサイト制作、ITサポート、くり返し作業のためのAIサービス。",
  nav: { what: "できること", work: "制作実績", check: "無料サイトチェック", cta: "相談する" },
  hero: {
    title: ["あなたはお仕事を。", "パソコンのことは私たちが。"],
    text: "Webサイトを作り、見つけてもらえるようにします。機械の調子が悪いときに助けます。そして、退屈な作業をAIに教えます。",
    cta: "困りごとを話す",
    work: "作ったものを見る",
  },
  note: {
    title: "何に困っていますか？",
    hint: "チェックしてください。引き受けます。",
    items: [
      { worry: "Webサイトがほしい", answer: "作って、公開します。" },
      { worry: "Googleに知られていない", answer: "サイトとGoogleのお店情報を整えて、見つけてもらえるようにします。" },
      { worry: "Instagramの時間がない", answer: "作って、運用もお引き受けします。" },
      { worry: "メールが動かない。また。", answer: "直して、そのあとも見守ります。" },
      { worry: "パスワードは誰が？？", answer: "アカウントを整理します。持ち主はあなたです。" },
      { worry: "同じ質問が1日20回", answer: "AIが返事を書きます。あなたは送るだけ。" },
      { worry: "請求書をExcelに手入力", answer: "AIが読んで、表に入れます。" },
    ],
    send: "このリストを送る",
    intro: "Websiteliさん、困っていることはこちらです：",
  },
  offersTitle: "することは3つです。",
  grownUps: "大人の言葉では",
  offers: [
    {
      title: "サイトを作り、広めます。",
      text: "インターネットの中の、あなたのお店の窓です。何をしているか、どう連絡するかが分かります。見つけてもらうお手伝いもします。",
      list: ["どのスマホでも見やすい", "電話・メール・予約のボタンがある", "Google・Instagram・Facebookの開設と運用", "私たちのものではなく、あなたのもの"],
      grownUp: "Webデザイン、Web開発、SEOの基本、オンライン予約、保守、マーケティング、SNS運用、Googleビジネスプロフィール",
      link: "Webサイトについて",
      secondLink: "マーケティングについて",
    },
    {
      title: "パソコンまわりの面倒を見ます。",
      text: "何か動かない？聞いてください。名前を知らなくても大丈夫です。",
      list: ["メールとドメインがちゃんと動く", "アカウントが整理され、あなたの名義になる", "大事なものにはコピーがある"],
      grownUp: "ITパートナー、ITサポート、ドメイン、Microsoft 365、Google Workspace、バックアップ",
      link: "ITサポートについて",
    },
    {
      title: "退屈な作業をAIに教えます。",
      text: "AIは、とても速く読み書きするお手伝いさんです。下書きはAIが。最後に決めるのはあなたです。",
      list: ["いつも来る質問に答える", "書類を読んで、表に入れる", "自分の書類の中から探し出す"],
      grownUp: "AIアシスタント、チャットボット、自動化、文書処理",
      link: "AIについて",
    },
  ],
  calls: { before: ["サーバーの会社", "メールの会社", "前のサイトを作った人", "パソコンに詳しい甥っ子"], now: "これからは、私たちに聞くだけ：" },
  ai: {
    label: "例",
    from: "お客さまからのメール",
    question: "こんにちは！土曜日は開いていますか？犬を連れて行ってもいいですか？",
    draftLabel: "AIが書いた返事",
    draft: "こんにちは！はい、土曜日は9時から16時まで開いています。わんちゃんも歓迎です。お待ちしています！",
    send: "あなたが送信を押す",
  },
  work: {
    title: "作ったもの",
    items: ["理学療法クリニックのサイト", "学術団体のサイト", "相手がどんな人か調べるための道具", "たたいて遊ぶおもちゃの商品ページ"],
    all: "すべて見る",
  },
  steps: {
    title: "進めかた",
    items: [
      { title: "困っていることを話す。", text: "ふだんの言葉で書いてください。専門用語はいりません。" },
      { title: "いくらかかるか伝えます。", text: "計画と金額を書面で送ります。「はい」と言われてから始めます。" },
      { title: "私たちが作り、あなたのものに。", text: "サイトもドメインもアカウントもあなたのものです。ご希望なら、その後もそばにいます。" },
    ],
  },
  people: {
    title: "ふたりです。コールセンターはありません。",
    text: "Websiteliは、スイスにいるふたりの開発者です。ひとりはハンガリー、もうひとりはポーランド出身。連絡した相手が、そのまま作業もします。",
    link: "私たちについて",
  },
  faq: {
    title: "よい質問",
    items: [
      { question: "いくらかかりますか？", answer: "必要なことによります。まず見てから、金額を書面で送ります。「はい」と言われるまで始めません。" },
      { question: "本当に自分のものになりますか？", answer: "はい。サイト、ドメイン、アカウントはあなたのものです。やめるときも、そのまま持っていけます。" },
      { question: "ロボットがお客さまと話すのですか？", answer: "ご希望の場合だけです。ふつうはAIが下書きを書き、送る前に人が読みます。" },
      { question: "もうサイトがあります。それでも頼めますか？", answer: "はい。直すことも、お世話することも、作り直すこともできます。ITやAIだけのお手伝いもできます。" },
    ],
  },
  end: { title: "さて、何に困っていますか？", text: "ひとことで大丈夫です。お手伝いできるかどうかお伝えします。", cta: "メッセージを送る", or: "WhatsAppでも" },
  services: { title: "Webサイト、マーケティング、ITサポート、AI。", packages: "用意してあるプラン", all: "大人の言葉での全リスト" },
  needs: { marketing: "マーケティングの相談", it: "ITの相談", ai: "AIの相談" },
};

const simple: Record<LocaleCode, SimpleContent> = { en, de, hu, pl, es, fr, it, cz, sk, pt, da, nl, ja };

export function getSimpleContent(locale: string): SimpleContent {
  return simple[locale as LocaleCode] ?? en;
}

export const whatsapp = { number: "+41 77 265 33 06", url: "https://wa.me/41772653306" };
