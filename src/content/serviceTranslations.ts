import type { LocaleCode } from "./locales";

// The four service pages the homepage links to, in every language except English.
// All other service and industry pages exist in English only; their other-language
// addresses point search engines to the English page.

export type TranslatedService = { title: string; description: string; problem: string; solution: string; benefits: string[] };
type Slug = "business-websites" | "business-accounts-marketing" | "it-partner" | "internal-ai-assistants";
type Entry = { ui: { problem: string; solution: string; benefits: string }; pages: Record<Slug, TranslatedService> };

const page = (title: string, description: string, problem: string, solution: string, ...benefits: string[]): TranslatedService => ({ title, description, problem, solution, benefits });

const translations: Partial<Record<LocaleCode, Entry>> = {
  de: {
    ui: { problem: "Kennen Sie das?", solution: "Das machen wir", benefits: "Das haben Sie davon" },
    pages: {
      "business-websites": page("Websites für Unternehmen", "Wir bauen Websites, die Ihr Geschäft erklären und Anfragen bringen. Für kleine Unternehmen in der Schweiz.", "Ihr Geschäft ist gut, aber Ihre Website zeigt es nicht. Oder es gibt noch keine.", "Wir planen die Seiten, schreiben klare Texte, bauen die Website und bereiten sie für Google vor.", "Alle verstehen, was Sie machen", "Sieht auf jedem Handy gut aus", "Website und Domain gehören Ihnen"),
      "business-accounts-marketing": page("Marketing und Firmenkonten", "Wir richten Ihre Firmenkonten ein, damit man Sie findet. Alles Weitere nach Absprache.", "Die Leute suchen Sie im Internet, aber Ihre Firmenkonten fehlen oder sind halb fertig.", "Wir übernehmen die Einrichtung. Wenn wir danach mehr machen sollen, vereinbaren wir das zuerst gemeinsam.", "Ihre Konten sind eingerichtet", "Sie laufen auf Ihren Namen", "Mehr Hilfe, wenn wir es vereinbaren"),
      "it-partner": page("IT-Partner für kleine Unternehmen", "Wir kümmern uns um E-Mail, Domains, Konten und Backups. Wenn etwas nicht geht, fragen Sie uns.", "E-Mail, Domain, Website und Konten kommen alle von verschiedenen Firmen. Geht etwas kaputt, ist niemand zuständig.", "Sie fragen uns. Wir finden den Fehler, beheben ihn oder reden mit der Firma, die ihn beheben muss.", "E-Mail und Domain funktionieren", "Ihre Konten sind geordnet und laufen auf Ihren Namen", "Von allem Wichtigen gibt es eine Kopie"),
      "internal-ai-assistants": page("KI-Assistenten für Ihr Team", "Ein KI-Assistent, der Fragen aus Ihren eigenen Dokumenten beantwortet. Für kleine Unternehmen.", "Das Wissen steckt in Dokumenten, E-Mails und Tabellen. Also fragen alle ständig die gleichen Leute.", "Wir bauen einen Assistenten, der nur die Dokumente liest, die Sie auswählen, und daraus antwortet.", "Antworten schneller finden", "Weniger wiederholte Fragen", "Neue Leute kommen schneller rein"),
    },
  },
  hu: {
    ui: { problem: "Ismerős?", solution: "Ezt csináljuk", benefits: "Ezt kapod" },
    pages: {
      "business-websites": page("Weboldal cégeknek", "Olyan weboldalt készítünk, amely elmagyarázza, mit csinálsz, és érdeklődőket hoz. Kisvállalkozásoknak.", "Jó a céged, de a weboldalad ezt nem mutatja. Vagy még nincs is weboldalad.", "Megtervezzük az oldalakat, érthető szöveget írunk, megépítjük a weboldalt, és felkészítjük a Google-re.", "Mindenki érti, mit csinálsz", "Minden telefonon jól néz ki", "A weboldal és a domain a tiéd"),
      "business-accounts-marketing": page("Marketing és céges fiókok", "Beállítjuk a céges fiókjaidat, hogy megtaláljanak. Minden más megbeszélés szerint.", "Az emberek keresnek az interneten, de a céges fiókjaid hiányoznak vagy félkészek.", "Elvégezzük a beállítást. Ha utána többet is szeretnél, azt előbb közösen megbeszéljük.", "A fiókjaid be vannak állítva", "A te nevedön vannak", "Több segítség, ha megállapodunk"),
      "it-partner": page("IT-partner kisvállalkozásoknak", "Vigyázunk az e-mailre, a domainekre, a fiókokra és a mentésekre. Ha valami nem megy, minket kérdezel.", "Az e-mail, a domain, a weboldal és a fiókok mind más cégtől jönnek. Ha valami elromlik, senki sem felelős.", "Minket kérdezel. Megkeressük a hibát, kijavítjuk, vagy beszélünk azzal a céggel, amelyiknek ki kell javítania.", "Működik az e-mail és a domain", "A fiókjaid rendben vannak, a te nevedön", "Minden fontosról van másolat"),
      "internal-ai-assistants": page("AI-asszisztens a csapatodnak", "AI-asszisztens, amely a saját dokumentumaid alapján válaszol. Kisvállalkozásoknak.", "A tudás iratokban, e-mailekben és táblázatokban van, ezért mindenki ugyanazokat az embereket kérdezi.", "Olyan asszisztenst építünk, amely csak az általad kiválasztott iratokat olvassa, és azokból válaszol.", "Gyorsabban megvan a válasz", "Kevesebb ismétlődő kérdés", "Az új kollégák gyorsabban tanulnak"),
    },
  },
  pl: {
    ui: { problem: "Brzmi znajomo?", solution: "Co robimy", benefits: "Co z tego masz" },
    pages: {
      "business-websites": page("Strony internetowe dla firm", "Robimy strony, które jasno pokazują, czym się zajmujesz, i przynoszą zapytania. Dla małych firm.", "Twoja firma jest dobra, ale strona tego nie pokazuje. Albo jeszcze jej nie ma.", "Planujemy strony, piszemy jasne teksty, budujemy witrynę i przygotowujemy ją dla Google.", "Każdy rozumie, co robisz", "Dobrze wygląda na każdym telefonie", "Strona i domena należą do Ciebie"),
      "business-accounts-marketing": page("Marketing i konta firmowe", "Zakładamy Twoje konta firmowe, żeby ludzie Cię znaleźli. Wszystko inne według ustaleń.", "Ludzie szukają Cię w internecie, ale kont firmowych brakuje albo są niedokończone.", "Zajmujemy się założeniem i ustawieniem. Jeśli potem chcesz więcej, najpierw wspólnie to ustalamy.", "Twoje konta są gotowe", "Są na Twoje nazwisko", "Więcej pomocy, jeśli tak ustalimy"),
      "it-partner": page("Partner IT dla małych firm", "Dbamy o pocztę, domeny, konta i kopie zapasowe. Gdy coś nie działa, pytasz nas.", "Poczta, domena, strona i konta są z różnych firm. Gdy coś się psuje, nikt nie czuje się odpowiedzialny.", "Pytasz nas. Szukamy przyczyny, naprawiamy albo rozmawiamy z firmą, która musi to naprawić.", "Poczta i domena działają", "Konta są uporządkowane i na Twoje nazwisko", "Wszystko, co ważne, ma kopię"),
      "internal-ai-assistants": page("Asystent AI dla Twojego zespołu", "Asystent AI, który odpowiada na podstawie Twoich dokumentów. Dla małych firm.", "Wiedza jest w dokumentach, mailach i tabelach, więc wszyscy ciągle pytają te same osoby.", "Budujemy asystenta, który czyta tylko wybrane przez Ciebie dokumenty i z nich odpowiada.", "Szybciej znajdujesz odpowiedzi", "Mniej powtarzających się pytań", "Nowi ludzie szybciej się wdrażają"),
    },
  },
  es: {
    ui: { problem: "¿Te suena?", solution: "Lo que hacemos", benefits: "Lo que consigues" },
    pages: {
      "business-websites": page("Webs para empresas", "Hacemos webs que explican tu negocio y traen consultas. Para pequeñas empresas.", "Tu negocio es bueno, pero tu web no lo muestra. O todavía no tienes una.", "Planificamos las páginas, escribimos textos claros, hacemos la web y la preparamos para Google.", "Todos entienden qué haces", "Se ve bien en cualquier móvil", "La web y el dominio son tuyos"),
      "business-accounts-marketing": page("Marketing y cuentas de empresa", "Creamos tus cuentas de empresa para que te encuentren. Lo demás, según lo acordado.", "La gente te busca en internet, pero tus cuentas de empresa no existen o están a medias.", "Nos encargamos de crearlas y configurarlas. Si después quieres más, primero lo acordamos juntos.", "Tus cuentas están listas", "Están a tu nombre", "Más ayuda si lo acordamos"),
      "it-partner": page("Soporte informático para pequeñas empresas", "Cuidamos tu correo, dominios, cuentas y copias de seguridad. Si algo no funciona, nos preguntas.", "El correo, el dominio, la web y las cuentas son de empresas distintas. Cuando algo falla, nadie se hace cargo.", "Nos preguntas a nosotros. Buscamos el fallo, lo arreglamos o hablamos con la empresa que debe hacerlo.", "El correo y el dominio funcionan", "Tus cuentas están en orden y a tu nombre", "Hay una copia de todo lo importante"),
      "internal-ai-assistants": page("Asistente de IA para tu equipo", "Un asistente de IA que responde a partir de tus propios documentos. Para pequeñas empresas.", "La información está en documentos, correos y tablas, así que todos preguntan siempre a las mismas personas.", "Creamos un asistente que solo lee los documentos que tú eliges y responde con ellos.", "Encuentras respuestas más rápido", "Menos preguntas repetidas", "Los nuevos aprenden antes"),
    },
  },
  fr: {
    ui: { problem: "Ça vous parle ?", solution: "Ce qu’on fait", benefits: "Ce que vous y gagnez" },
    pages: {
      "business-websites": page("Sites web pour entreprises", "On crée des sites qui expliquent votre activité et amènent des demandes. Pour les PME en Suisse.", "Votre entreprise est bonne, mais votre site ne le montre pas. Ou vous n’en avez pas encore.", "On planifie les pages, on écrit des textes clairs, on crée le site et on le prépare pour Google.", "Tout le monde comprend ce que vous faites", "Il est beau sur tous les téléphones", "Le site et le domaine sont à vous"),
      "business-accounts-marketing": page("Marketing et comptes professionnels", "On crée vos comptes professionnels pour qu’on vous trouve. Tout le reste selon accord.", "Les gens vous cherchent sur internet, mais vos comptes professionnels manquent ou sont à moitié finis.", "On s’occupe de la mise en place. Si vous voulez plus ensuite, on se met d’abord d’accord ensemble.", "Vos comptes sont en place", "Ils sont à votre nom", "Plus d’aide si on en convient"),
      "it-partner": page("Partenaire informatique pour PME", "On s’occupe de l’e-mail, des domaines, des comptes et des sauvegardes. En cas de souci, demandez-nous.", "L’e-mail, le domaine, le site et les comptes viennent tous d’entreprises différentes. En cas de panne, personne n’est responsable.", "Vous nous demandez. On trouve le problème, on le règle ou on parle à l’entreprise qui doit le régler.", "L’e-mail et le domaine fonctionnent", "Vos comptes sont en ordre et à votre nom", "Tout ce qui compte existe en copie"),
      "internal-ai-assistants": page("Assistant IA pour votre équipe", "Un assistant IA qui répond à partir de vos propres documents. Pour les petites entreprises.", "Les informations sont dans des documents, des e-mails et des tableaux. Alors tout le monde interroge les mêmes personnes.", "On crée un assistant qui lit seulement les documents que vous choisissez et répond à partir d’eux.", "Des réponses plus rapides", "Moins de questions répétées", "Les nouveaux apprennent plus vite"),
    },
  },
  it: {
    ui: { problem: "Ti suona familiare?", solution: "Cosa facciamo", benefits: "Cosa ottieni" },
    pages: {
      "business-websites": page("Siti web per aziende", "Facciamo siti che spiegano la tua attività e portano richieste. Per piccole imprese in Svizzera.", "La tua azienda è valida, ma il sito non lo mostra. Oppure non ce l’hai ancora.", "Pianifichiamo le pagine, scriviamo testi chiari, facciamo il sito e lo prepariamo per Google.", "Tutti capiscono cosa fai", "Si vede bene su ogni telefono", "Il sito e il dominio sono tuoi"),
      "business-accounts-marketing": page("Marketing e account aziendali", "Creiamo i tuoi account aziendali, così ti trovano. Tutto il resto secondo accordo.", "Le persone ti cercano su internet, ma i tuoi account aziendali mancano o sono a metà.", "Ci occupiamo della configurazione. Se poi vuoi di più, prima ci mettiamo d’accordo insieme.", "I tuoi account sono pronti", "Sono a tuo nome", "Più aiuto, se lo concordiamo"),
      "it-partner": page("Partner IT per piccole imprese", "Ci occupiamo di email, domini, account e backup. Se qualcosa non funziona, chiedi a noi.", "Email, dominio, sito e account sono di aziende diverse. Quando qualcosa si rompe, nessuno si sente responsabile.", "Chiedi a noi. Troviamo il problema, lo risolviamo o parliamo con l’azienda che deve risolverlo.", "Email e dominio funzionano", "I tuoi account sono in ordine e a tuo nome", "C’è una copia di tutto ciò che conta"),
      "internal-ai-assistants": page("Assistente AI per il tuo team", "Un assistente AI che risponde usando i tuoi documenti. Per piccole imprese.", "Le informazioni sono in documenti, email e tabelle, così tutti chiedono sempre alle stesse persone.", "Creiamo un assistente che legge solo i documenti scelti da te e risponde usando quelli.", "Trovi le risposte più in fretta", "Meno domande ripetute", "I nuovi imparano prima"),
    },
  },
  cz: {
    ui: { problem: "Znáte to?", solution: "Co uděláme", benefits: "Co z toho máte" },
    pages: {
      "business-websites": page("Weby pro firmy", "Děláme weby, které vysvětlí, co děláte, a přivedou poptávky. Pro malé firmy.", "Vaše firma je dobrá, ale web to neukazuje. Nebo ještě žádný nemáte.", "Naplánujeme stránky, napíšeme jasné texty, postavíme web a připravíme ho pro Google.", "Každý pochopí, co děláte", "Vypadá dobře na každém telefonu", "Web i doména patří vám"),
      "business-accounts-marketing": page("Marketing a firemní účty", "Založíme vám firemní účty, aby vás lidé našli. Všechno ostatní podle dohody.", "Lidé vás hledají na internetu, ale firemní účty chybí nebo jsou napůl hotové.", "Postaráme se o založení a nastavení. Pokud pak budete chtít víc, nejdřív se spolu domluvíme.", "Vaše účty jsou nastavené", "Jsou na vaše jméno", "Další pomoc, když se domluvíme"),
      "it-partner": page("IT partner pro malé firmy", "Staráme se o e-mail, domény, účty a zálohy. Když něco nejde, zeptáte se nás.", "E-mail, doména, web a účty jsou každý od jiné firmy. Když se něco rozbije, nikdo za to nemůže.", "Zeptáte se nás. Najdeme chybu, opravíme ji nebo promluvíme s firmou, která ji opravit musí.", "E-mail a doména fungují", "Účty jsou v pořádku a na vaše jméno", "Všechno důležité má kopii"),
      "internal-ai-assistants": page("AI asistent pro váš tým", "AI asistent, který odpovídá z vašich vlastních dokumentů. Pro malé firmy.", "Znalosti jsou v dokumentech, e-mailech a tabulkách, a tak se všichni pořád ptají stejných lidí.", "Postavíme asistenta, který čte jen dokumenty, které vyberete, a odpovídá z nich.", "Odpovědi najdete rychleji", "Méně opakovaných otázek", "Noví lidé se rychleji zaučí"),
    },
  },
  sk: {
    ui: { problem: "Poznáte to?", solution: "Čo urobíme", benefits: "Čo z toho máte" },
    pages: {
      "business-websites": page("Weby pre firmy", "Robíme weby, ktoré vysvetlia, čo robíte, a privedú dopyty. Pre malé firmy.", "Vaša firma je dobrá, ale web to neukazuje. Alebo ešte žiadny nemáte.", "Naplánujeme stránky, napíšeme jasné texty, postavíme web a pripravíme ho pre Google.", "Každý pochopí, čo robíte", "Vyzerá dobre na každom telefóne", "Web aj doména patria vám"),
      "business-accounts-marketing": page("Marketing a firemné účty", "Založíme vám firemné účty, aby vás ľudia našli. Všetko ostatné podľa dohody.", "Ľudia vás hľadajú na internete, ale firemné účty chýbajú alebo sú napoly hotové.", "Postaráme sa o založenie a nastavenie. Ak potom budete chcieť viac, najprv sa spolu dohodneme.", "Vaše účty sú nastavené", "Sú na vaše meno", "Ďalšia pomoc, keď sa dohodneme"),
      "it-partner": page("IT partner pre malé firmy", "Staráme sa o e-mail, domény, účty a zálohy. Keď niečo nejde, spýtate sa nás.", "E-mail, doména, web a účty sú každý od inej firmy. Keď sa niečo pokazí, nikto za to nezodpovedá.", "Spýtate sa nás. Nájdeme chybu, opravíme ju alebo sa porozprávame s firmou, ktorá ju opraviť musí.", "E-mail a doména fungujú", "Účty sú v poriadku a na vaše meno", "Všetko dôležité má kópiu"),
      "internal-ai-assistants": page("AI asistent pre váš tím", "AI asistent, ktorý odpovedá z vašich vlastných dokumentov. Pre malé firmy.", "Vedomosti sú v dokumentoch, e-mailoch a tabuľkách, a tak sa všetci stále pýtajú tých istých ľudí.", "Postavíme asistenta, ktorý číta len dokumenty, ktoré vyberiete, a odpovedá z nich.", "Odpovede nájdete rýchlejšie", "Menej opakovaných otázok", "Noví ľudia sa rýchlejšie zaučia"),
    },
  },
  pt: {
    ui: { problem: "Parece-lhe familiar?", solution: "O que fazemos", benefits: "O que ganha com isso" },
    pages: {
      "business-websites": page("Sites para empresas", "Criamos sites que explicam o seu negócio e trazem contactos. Para pequenas empresas.", "O seu negócio é bom, mas o site não o mostra. Ou ainda não tem um.", "Planeamos as páginas, escrevemos textos claros, criamos o site e preparamo-lo para o Google.", "Todos percebem o que faz", "Fica bem em qualquer telemóvel", "O site e o domínio são seus"),
      "business-accounts-marketing": page("Marketing e contas de empresa", "Criamos as suas contas de empresa para que o encontrem. Tudo o resto conforme combinado.", "As pessoas procuram-no na internet, mas as suas contas de empresa faltam ou estão a meio.", "Tratamos da configuração. Se depois quiser mais, primeiro combinamos tudo juntos.", "As suas contas ficam prontas", "Estão em seu nome", "Mais ajuda, se combinarmos"),
      "it-partner": page("Parceiro informático para pequenas empresas", "Cuidamos do e-mail, domínios, contas e cópias de segurança. Se algo falhar, pergunte-nos.", "O e-mail, o domínio, o site e as contas são de empresas diferentes. Quando algo avaria, ninguém é responsável.", "Pergunta-nos a nós. Encontramos o problema, resolvemo-lo ou falamos com a empresa que o deve resolver.", "O e-mail e o domínio funcionam", "As contas estão em ordem e em seu nome", "Há uma cópia de tudo o que é importante"),
      "internal-ai-assistants": page("Assistente de IA para a sua equipa", "Um assistente de IA que responde a partir dos seus documentos. Para pequenas empresas.", "A informação está em documentos, e-mails e tabelas, por isso todos perguntam sempre às mesmas pessoas.", "Criamos um assistente que só lê os documentos que escolher e responde a partir deles.", "Encontra respostas mais depressa", "Menos perguntas repetidas", "Quem chega de novo aprende mais cedo"),
    },
  },
  da: {
    ui: { problem: "Lyder det bekendt?", solution: "Det gør vi", benefits: "Det får du" },
    pages: {
      "business-websites": page("Hjemmesider til virksomheder", "Vi bygger hjemmesider, der forklarer din forretning og giver henvendelser. Til små virksomheder.", "Din forretning er god, men hjemmesiden viser det ikke. Eller du har ikke en endnu.", "Vi planlægger siderne, skriver klare tekster, bygger hjemmesiden og gør den klar til Google.", "Alle forstår, hvad du laver", "Ser godt ud på alle telefoner", "Hjemmeside og domæne er dine"),
      "business-accounts-marketing": page("Marketing og firmakonti", "Vi opretter dine firmakonti, så folk kan finde dig. Alt andet efter aftale.", "Folk leder efter dig på nettet, men dine firmakonti mangler eller er halvt færdige.", "Vi klarer opsætningen. Vil du have mere bagefter, aftaler vi det først sammen.", "Dine konti er sat op", "De står i dit navn", "Mere hjælp, hvis vi aftaler det"),
      "it-partner": page("IT-partner til små virksomheder", "Vi passer mail, domæner, konti og backup. Når noget ikke virker, spørger du os.", "Mail, domæne, hjemmeside og konti kommer fra hver sit firma. Når noget går i stykker, har ingen ansvaret.", "Du spørger os. Vi finder fejlen, retter den eller taler med det firma, der skal rette den.", "Mail og domæne virker", "Dine konti er i orden og står i dit navn", "Der er en kopi af alt det vigtige"),
      "internal-ai-assistants": page("AI-assistent til dit team", "En AI-assistent, der svarer ud fra dine egne dokumenter. Til små virksomheder.", "Viden ligger i dokumenter, mails og regneark, så alle spørger hele tiden de samme mennesker.", "Vi bygger en assistent, der kun læser de dokumenter, du vælger, og svarer ud fra dem.", "Find svar hurtigere", "Færre gentagne spørgsmål", "Nye folk kommer hurtigere i gang"),
    },
  },
  nl: {
    ui: { problem: "Herken je dit?", solution: "Dit doen we", benefits: "Dit heb je eraan" },
    pages: {
      "business-websites": page("Websites voor bedrijven", "We bouwen websites die je bedrijf uitleggen en aanvragen opleveren. Voor kleine bedrijven.", "Je bedrijf is goed, maar je website laat dat niet zien. Of je hebt er nog geen.", "We plannen de pagina’s, schrijven duidelijke teksten, bouwen de website en maken hem klaar voor Google.", "Iedereen begrijpt wat je doet", "Ziet er goed uit op elke telefoon", "Website en domein zijn van jou"),
      "business-accounts-marketing": page("Marketing en zakelijke accounts", "We maken je zakelijke accounts aan, zodat mensen je vinden. Al het andere in overleg.", "Mensen zoeken je op internet, maar je zakelijke accounts ontbreken of zijn half af.", "Wij regelen het aanmaken en instellen. Wil je daarna meer, dan spreken we dat eerst samen af.", "Je accounts zijn ingesteld", "Ze staan op jouw naam", "Meer hulp als we dat afspreken"),
      "it-partner": page("IT-partner voor kleine bedrijven", "We zorgen voor e-mail, domeinen, accounts en back-ups. Werkt er iets niet, dan vraag je het ons.", "E-mail, domein, website en accounts komen allemaal van een ander bedrijf. Gaat er iets stuk, dan is niemand verantwoordelijk.", "Je vraagt het ons. We zoeken de fout, lossen hem op of praten met het bedrijf dat dat moet doen.", "Je mail en domein werken", "Je accounts zijn op orde en staan op jouw naam", "Van alles wat belangrijk is bestaat een kopie"),
      "internal-ai-assistants": page("AI-assistent voor je team", "Een AI-assistent die antwoordt op basis van je eigen documenten. Voor kleine bedrijven.", "Kennis zit in documenten, mails en tabellen, dus iedereen stelt steeds dezelfde mensen vragen.", "We bouwen een assistent die alleen de documenten leest die jij kiest en daaruit antwoordt.", "Sneller antwoord vinden", "Minder herhaalde vragen", "Nieuwe mensen zijn sneller ingewerkt"),
    },
  },
  ja: {
    ui: { problem: "こんなことはありませんか？", solution: "私たちがすること", benefits: "よくなること" },
    pages: {
      "business-websites": page("会社のためのWebサイト", "お仕事の内容が伝わり、問い合わせにつながるWebサイトを作ります。小さな会社のために。", "よいお仕事をしているのに、サイトでは伝わらない。または、まだサイトがない。", "ページを考え、分かりやすい文章を書き、サイトを作り、Googleに見つかるように整えます。", "何をしている会社かすぐ分かる", "どのスマホでも見やすい", "サイトもドメインもあなたのもの"),
      "business-accounts-marketing": page("マーケティングとビジネスアカウント", "見つけてもらえるように、ビジネス用アカウントを開設します。その先はご相談で決めます。", "インターネットで探されているのに、ビジネス用アカウントがない、または途中のまま。", "開設と設定を行います。その先もご希望の場合は、まず一緒に内容を決めます。", "アカウントの設定が完了", "名義はあなた", "合意のうえで、さらにお手伝い"),
      "it-partner": page("小さな会社のITパートナー", "メール、ドメイン、アカウント、バックアップを見守ります。困ったら私たちに聞いてください。", "メール、ドメイン、サイト、アカウントがそれぞれ別の会社。壊れても、誰の担当か分からない。", "私たちに聞いてください。原因を見つけて直すか、直すべき会社と話します。", "メールとドメインが動く", "アカウントが整理され、あなたの名義になる", "大切なものにはコピーがある"),
      "internal-ai-assistants": page("チームのためのAIアシスタント", "自社の資料をもとに答えるAIアシスタントを作ります。小さな会社のために。", "情報が資料やメールや表に散らばり、いつも同じ人に質問が集まる。", "あなたが選んだ資料だけを読み、そこから答えるアシスタントを作ります。", "答えが早く見つかる", "同じ質問が減る", "新しい人が早く慣れる"),
    },
  },
};

export function getTranslatedService(locale: string, slug: string) {
  const entry = translations[locale as LocaleCode];
  const translated = entry?.pages[slug as Slug];
  return entry && translated ? { ...translated, ui: entry.ui } : undefined;
}

/** Locales in which a service page is written in that language. */
export function getServiceLocales(slug: string): LocaleCode[] {
  return ["en", ...(Object.keys(translations) as LocaleCode[]).filter((code) => translations[code]?.pages[slug as Slug])];
}
