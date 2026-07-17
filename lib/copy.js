// lib/copy.js — Der gesamte sichtbare Textinhalt der Landingpage. 
// Jede Textänderung wird hier vorgenommen.

export const copy = {
  metadata: {
    title: "365 gesunde Rezepte — Ohne Zucker, ohne Gluten",
    description:
      "1000 zucker- und glutenfreie Rezepte für 365 Tage. Essen Sie ohne Reue, ohne Stress und ohne Verzicht. Sonderangebot: 11,90 € + 8 Geschenke.",
    lang: "de",
  },

  hero: {
    banner: "DIESES ANGEBOT ENDET HEUTE ABEND!",
    timerLabels: { days: "Tage", hours: "Stunden", minutes: "Min", seconds: "Sek" },
    headline:
      "Ein ganzes Jahr lang köstliche Mahlzeiten ohne Zucker und Gluten. Endlich wieder genießen – ganz ohne schlechtes Gewissen!",
    bullets: [
      "Verwandeln Sie Ihre täglichen Mahlzeiten in gesunde Genussmomente, ohne auch nur ein bisschen auf Geschmack zu verzichten",
      "Kochen Sie einfach, schnell und absolut alltagstauglich",
      "Genießen Sie die völlige Freiheit bei der Essensauswahl",
      "Fühlen Sie sich nach jedem Essen rundum wohl und voller Energie",
    ],
    cta: "JA, ICH WILL OHNE REUE GENIESSEN",
    kicker: "365 Tage · 1000 Rezepte",
    imageAlt: "Das 365-Tage-Rezeptbuch ohne Zucker und Gluten",
    trustChips: [
      { icon: "⭐", text: "Über 5.000 begeisterte Familien" },
      { icon: "🎁", text: "8 zusätzliche Geschenke gratis" },
      { icon: "🛡️", text: "Nur heute über 80 % Rabatt" },
    ],
  },

  story: {
    headlinePre: "Zucker ist der heimliche Feind,",
    headlineHighlight: "der Ihre Gesundheit schleichend ruiniert",
    intro:
      "Er versteckt sich in den Lebensmitteln, die Sie jeden Tag essen – selbst in Produkten, die auf den ersten Blick völlig harmlos und gesund wirken.",
    problemsLead:
      "Das sind die größten Probleme, die durch Zucker verursacht werden, und wie sie Sie vielleicht genau in diesem Moment belasten:",
    problems: [
      "Ständige Müdigkeit und eine unerklärliche innere Erschöpfung",
      "Schleichende Gewichtszunahme und hartnäckiges Bauchfett",
      "Hormonelles Ungleichgewicht und ein träger Stoffwechsel",
      "Erhöhtes Risiko für chronische Krankheiten (wie Typ-2-Diabetes oder Bluthochdruck)",
      "Plötzliche Stimmungsschwankungen und innere Unruhe",
      "Vorzeitige Hautalterung und fahler Teint",
      "Heißhungerattacken und das Gefühl, fremdgesteuert zu essen",
    ],
    solutionHeadline:
      "Hier ist endlich eine einfache und alltagstaugliche Lösung, um Ihre Ernährung umzustellen, ohne auf Ihre Lieblingsgerichte verzichten zu müssen.",
    solutionBadge: "Die Lösung",
  },

  benefits: {
    stepsHeadline: "Ihre Transformation in nur 3 simplen Schritten",
    steps: [
      {
        number: "1",
        title: "Essen Sie nach einem Plan ohne Verzicht",
        desc: "Sie erhalten Zugang zu einem kompletten Speiseplan mit Rezepten für jeden Tag des Jahres – alles komplett zucker- und glutenfrei. Sie müssen nichts mehr mühsam selbst planen!",
      },
      {
        number: "2",
        title: "Kochen Sie mühelos und unglaublich lecker",
        desc: "Folgen Sie den klaren Anleitungen und zaubern Sie fantastische Gerichte auf den Tisch, die Ihre Ernährung von Grund auf positiv verändern.",
      },
      {
        number: "3",
        title: "Spüren Sie die Veränderung am eigenen Körper",
        desc: "Schon nach kurzer Zeit werden Sie den Unterschied bemerken: deutlich mehr Energie, eine natürliche Gewichtskontrolle und ein gestärktes Immunsystem.",
      },
    ],
    ctaMid: "ICH WILL ESSEN OHNE REUE",
    headline: "ENTDECKEN SIE DIE VORTEILE, DIE IHR LEBEN VERÄNDERN WERDEN",
    items: [
      {
        icon: "HeartPulse",
        title: "Stabiler Blutzuckerspiegel",
        desc: "Vermeiden Sie gefährliche Blutzuckerspitzen und senken Sie Ihr Diabetes-Risiko mit nährstoffreichen Mahlzeiten.",
      },
      {
        icon: "Utensils",
        title: "Echte Essensfreiheit",
        desc: "Genießen Sie unwiderstehliche Gerichte ohne schlechtes Gewissen und bauen Sie eine gesunde Beziehung zum Essen auf.",
      },
      {
        icon: "CalendarDays",
        title: "Grenzenlose Vielfalt",
        desc: "Mit 1000 Rezepten haben Sie jeden Tag im Jahr eine neue, spannende Option zur Auswahl – Langeweile ausgeschlossen.",
      },
      {
        icon: "Timer",
        title: "Stressfrei in der Küche",
        desc: "Bereiten Sie leckere Mahlzeiten in 30 Minuten oder weniger zu. Das spart Zeit und schont die Nerven im stressigen Alltag.",
      },
      {
        icon: "GraduationCap",
        title: "Intuitives Ernährungswissen",
        desc: "Lernen Sie ganz nebenbei, Lebensmittel bewusster auszuwählen, und etablieren Sie Gewohnheiten, die ein Leben lang halten.",
      },
      {
        icon: "Scale",
        title: "Leichte Gewichtskontrolle",
        desc: "Halten Sie Ihr Wohlfühlgewicht mit Rezepten, die nachhaltig sättigen und Ihren Körper nähren – ganz ohne faden Diät-Geschmack.",
      },
    ],
  },

  features: {
    headline: "Ihr fertiger Speiseplan für 365 Tage – genau eine Idee für jeden Tag",
    subheadline: "Wir nehmen Sie an die Hand und begleiten Sie Schritt für Schritt zu einer gesünderen Ernährung.",
    categories: [
      {
        image: "/carousel/categoria-1.webp",
        title: "Frühstück & Snacks",
        desc: "Starten Sie mit Rezepten in den Tag, die Sie SO noch nicht probiert haben. Schnell gemacht, mit Zutaten, die Sie in jedem Supermarkt finden!",
      },
      {
        image: "/carousel/categoria-2.webp",
        title: "Mittag- & Abendessen",
        desc: "Bringen Sie Abwechslung auf den Tisch! Leckere Hauptgerichte für den Alltag und besondere Anlässe, gekocht mit Dingen, die Sie oft schon zu Hause haben.",
      },
      {
        image: "/carousel/categoria-3.webp",
        title: "Kuchen & Desserts",
        desc: "EINE MENGE unwiderstehliche Alternativen für glutenfreies Gebäck ohne Zuckerzusatz. So wird Naschen zur gesündesten Sache der Welt.",
      },
      {
        image: "/carousel/categoria-4.webp",
        title: "Soßen & Dips",
        desc: "Raffinierte Soßen und Aufstriche, die jedem Gericht im Handumdrehen das gewisse Etwas verleihen.",
      },
      {
        image: "/carousel/categoria-5.webp",
        title: "Wärmende Suppen & Cremes",
        desc: "Von deftigen Eintöpfen bis zu feinen Cremesuppen – vollgepackt mit Nährstoffen und den perfekten Gewürzen für die Seele.",
      },
      {
        image: "/carousel/categoria-6.webp",
        title: "Clevere Mehl-Alternativen",
        desc: "Alles zu 100 % glutenfrei und mit niedrigem glykämischen Index, damit Sie Brot und Brötchen ganz ohne Reue backen können.",
      },
    ],
    ctaMid: "ICH WILL ESSEN OHNE REUE",
    badgesHeadline: "Die leckersten Gerichte – perfekt angepasst",
    badges: ["OHNE ZUCKER", "GLUTENFREI", "KALORIENARM", "LAKTOSEFREI"],
    audienceHeadline: "Das Rezeptbuch „Genuss ohne Reue“ ist genau das Richtige für Sie, wenn:",
    audience: [
      {
        title: "Sie bestimmte Lebensmittel meiden müssen:",
        desc: "Ideal für Menschen, die aus gesundheitlichen Gründen (wie Diabetes oder Unverträglichkeiten) auf Zucker und Gluten verzichten wollen oder müssen.",
      },
      {
        title: "Sie sich eine rundum gesunde Familie wünschen:",
        desc: "Perfekt für Eltern, die ihren Kindern nährstoffreiches, echtes Essen bieten und schon früh gesunde Gewohnheiten etablieren möchten.",
      },
      {
        title: "Sie einen bestimmten Ernährungsstil pflegen:",
        desc: "Großartig für alle, die sich Low-Carb, Paleo oder vegan ernähren und dringend frische Inspiration für ihren Speiseplan suchen.",
      },
      {
        title: "Sie Ihr Gewicht endlich in den Griff bekommen wollen:",
        desc: "Optimal für alle, die gesund abnehmen oder ihr Gewicht halten möchten – mit Mahlzeiten, die satt machen und den Stoffwechsel unterstützen.",
      },
    ],
  },

  testimonials: {
    headline: "Lesen Sie, was Menschen sagen, die bereits mit uns kochen",
    cta: "ICH WILL ESSEN OHNE REUE",
    wallpaper: "/wallpaper-whatsapp.webp",
    messages: [
      {
        text: "Ich muss euch einfach schreiben: Dieses Rezeptbuch ist ein wahrer Segen für mich. Mit drei kleinen Kindern fehlt mir oft die Zeit, aber alle diese Rezepte an einem Ort zu haben, macht meinen Alltag so viel leichter. Endlich essen wir alle gesund UND es schmeckt uns 😊",
        time: "20:04",
        reactions: ["👌", "❤️"],
      },
      {
        text: "Ein absoluter Gamechanger! Als bei mir Zöliakie festgestellt wurde, dachte ich, ich könnte nie wieder richtig gut essen. Aber eure Rezepte geben mir ein großes Stück Lebensqualität zurück. Danke, dass ihr es mir so einfach macht! 🙏",
        time: "19:57",
      },
      {
        text: "Tausend Dank, diese Rezepte haben mein Leben verändert. Als Diabetikerin war es für mich immer ein riesiger Kampf, etwas zu finden, das gesund ist und nicht nach Pappe schmeckt. Jetzt genieße ich jede Mahlzeit ohne Angst. Von Herzen danke! 🙏",
        time: "19:49",
      },
      {
        text: "Wow, einfach nur danke! Ich bin eine totale Naschkatze und der Verzicht auf Zucker war für mich immer eine Qual. Eure Desserts sind der Wahnsinn und die perfekten Alternativen für mich.",
        time: "18:55",
        reactions: ["❤️"],
      },
    ],
  },

  carouselSection: {
    prevLabel: "Zurück",
    nextLabel: "Weiter",
    images: [
      { src: "/carousel/categoria-7.webp", alt: "Gesundes Rezept 1" },
      { src: "/carousel/categoria-8.webp", alt: "Gesundes Rezept 2" },
      { src: "/carousel/categoria-9.webp", alt: "Gesundes Rezept 3" },
      { src: "/carousel/categoria-10.webp", alt: "Gesundes Rezept 4" },
      { src: "/carousel/categoria-11.webp", alt: "Gesundes Rezept 5" },
      { src: "/carousel/categoria-1.webp", alt: "Gesundes Rezept 6" },
    ],
  },

  bonuses: {
    badge: "Ein besonderes Dankeschön, weil Sie bis hierher gelesen haben",
    headline: "WENN SIE SICH HEUTE FÜR DIE 1000 REZEPTE ENTSCHEIDEN, SCHENKEN WIR IHNEN 8 EXKLUSIVE BONI 🎁",
    valueLabel: "Wert:",
    freeLabel: "GRATIS",
    items: [
      { image: "/bonuses/bono-1.webp", tag: "GESCHENK 1", title: "Himmlische Desserts ohne Zucker", value: "12,90 €" },
      { image: "/bonuses/bono-2.webp", tag: "GESCHENK 2", title: "Raffinierte Soßen & Dips", value: "9,90 €" },
      { image: "/bonuses/bono-3.webp", tag: "GESCHENK 3", title: "Cremige Suppen & Eintöpfe", value: "9,90 €" },
      { image: "/bonuses/bono-4.webp", tag: "GESCHENK 4", title: "Backen mit glutenfreiem Mehl", value: "9,90 €" },
      { image: "/bonuses/bono-5.webp", tag: "GESCHENK 5", title: "Glutenfreies Brot selber backen", value: "14,90 €" },
      { image: "/bonuses/bono-6.webp", tag: "GESCHENK 6", title: "Gesunde Wraps & Tortillas", value: "9,90 €" },
      { image: "/bonuses/bono-7.webp", tag: "GESCHENK 7", title: "Pizzagenuss ganz gesund", value: "14,90 €" },
      { image: "/bonuses/bono-8.webp", tag: "GESCHENK 8", title: "500 Spezial-Rezepte für Diabetiker", value: "19,90 €" },
    ],
    totalLabel: "Der Gesamtwert dieses Pakets liegt bei über 100,00 €",
    footer: "Aber Sie zahlen heute nicht annähernd diesen Preis... obwohl es jeden einzelnen Cent wert wäre.",
  },

  finalCta: {
    preHeadline: "Ihre einmalige Investition für 1000 Rezepte plus alle Boni...",
    urgencyTop: "Streng limitiertes Angebot!",
    subUrgency:
      "Nutzen Sie jetzt die Chance und sichern Sie sich dieses Rezeptbuch mit über 80 % Rabatt. Machen Sie heute den ersten Schritt zu mehr Gesundheit mit unserem kompletten 365-Tage-Plan.",
    headline: "365 TAGE ZUCKER- UND GLUTENFREIE REZEPTE + EXTRA BONI",
    bundleList: [
      "1000 Rezepte ohne Zucker und ohne Gluten",
      "Bonus 1: Himmlische Desserts ohne Zucker",
      "Bonus 2: Raffinierte Soßen & Dips",
      "Bonus 3: Cremige Suppen & Eintöpfe",
      "Bonus 4: Backen mit glutenfreiem Mehl",
      "Bonus 5: Glutenfreies Brot selber backen",
      "Bonus 6: Gesunde Wraps & Tortillas",
      "Bonus 7: Pizzagenuss ganz gesund",
      "Bonus 8: 500 Spezial-Rezepte für Diabetiker",
    ],
    guaranteeText:
      "Achtung: Wenn Sie wirklich Verantwortung für Ihre eigene Gesundheit oder die Ihrer Familie übernehmen wollen, ist dies der einfachste Weg. Und das Beste: Sie sind durch unsere 14-Tage-Geld-zurück-Garantie zu 100 % abgesichert. Lassen Sie diese Chance nicht verstreichen!",
    regularPriceLabel: "STATT:",
    regularPrice: "99,00 €",
    urgencyText: "DIESER PREIS GILT NUR NOCH HEUTE!",
    offerPrice: "11,90 €",
    bottomUrgency: "Nur noch wenige Exemplare verfügbar",
    discountBadge: "ÜBER 80 % RABATT",
    button: "JA, ICH WILL DIE REZEPTE + BONI JETZT SICHERN",
    trustRow: "🔒 100% sichere Bezahlung • ⚡ Sofortiger Zugang • ✅ 14 Tage Geld-zurück-Garantie",
    imageAlt: "365 gesunde Rezepte + 8 Boni",
  },

  faq: {
    authorHeadline: "Wer ist Stefanie Wagner?",
    authorBio:
      "Stefanie Wagner ist eine passionierte Ernährungsberaterin, die mit ihrem praxiserprobten Programm „Genuss ohne Reue“ bereits tausenden Menschen geholfen hat, ihre Essgewohnheiten nachhaltig zu verbessern. Aus ihrer langjährigen Erfahrung in der Praxis teilt Stefanie 1000 einfache, alltagstaugliche Rezepte, die Sie auf Ihrem Weg zu einem vitaleren Leben unterstützen. Sie verbindet fundiertes Fachwissen mit einer großen Portion Leichtigkeit. Mit ihren Rezepten beweist sie täglich, dass eine gesunde, zucker- und glutenfreie Ernährung extrem lecker sein kann und sich problemlos in jeden noch so stressigen Familienalltag integrieren lässt – ganz ohne Verbote oder das Gefühl von Verzicht.",
    authorRole: "Zertifizierte Ernährungsberaterin",
    authorImageAlt: "Stefanie Wagner — Ernährungsberaterin",
    worksHeadline: "WAS WIRKLICH FUNKTIONIERT: ✅",
    doesntWorkHeadline: "WAS NICHT FUNKTIONIERT: ❌",
    doesntWork: [
      "❌ PORTIONEN WIEGEN UND HUNGERN",
      "❌ KOMPLIZIERTE CRASH-DIÄTEN",
      "❌ STRENGER VERZICHT AUF ALLES, WAS SCHMECKT",
    ],
    worksText:
      "Was stattdessen wirklich langfristig funktioniert, ist eine clevere Ernährungsumstellung mit schnellen, praktischen Rezepten ohne Zucker und Gluten. Mit unserem 365-Tage-Plan müssen Sie sich nie wieder mit frustrierenden oder einseitigen Diäten quälen.",
    headline: "Häufig gestellte Fragen (FAQ)",
    subheadline: "Die Antworten auf Ihre wichtigsten Fragen",
    items: [
      { q: "WIE ERHALTE ICH DIE REZEPTE?", a: "Nach der sicheren Bestellung senden wir Ihnen die Zugangsdaten für alle Inhalte direkt und sofort per E-Mail zu." },
      { q: "KANN ICH DAS REZEPTBUCH AUCH AUF DEM HANDY LESEN?", a: "Ja, absolut! Sie können von Ihrem Smartphone, Tablet oder Computer aus jederzeit und von überall auf die Rezepte zugreifen." },
      { q: "WAS IST, WENN ICH FRAGEN HABE?", a: "Sie sind nicht allein. Bei Fragen können Sie sich jederzeit direkt an mich und mein Team wenden." },
      { q: "WIE LANGE HABE ICH ZUGRIFF AUF DIE REZEPTE?", a: "Sie erhalten einen lebenslangen Zugang zu allen Inhalten, inklusive zukünftiger Updates." },
    ],
  },

  closing: {
    kicker: "LETZTE CHANCE! ⚡ Dieses Angebot verschwindet in Kürze",
    headline:
      "Machen Sie heute den entscheidenden Schritt für Ihre Gesundheit – mit unserem fertigen 365-Tage-Speiseplan.",
    subheadline:
      "1000 Rezepte ohne Zucker und Gluten + 8 exklusive Bonus-Geschenke. Und das alles für weniger, als ein einziges Abendessen im Restaurant kosten würde.",
    regularPrice: "99,00 €",
    offerPrice: "11,90 €",
    ctaLabel: "JA, ICH WILL DIE REZEPTE UND BONI JETZT",
    trustRow:
      "🔒 100% sichere Bezahlung • ⚡ Sofortiger Zugang • ✅ 14 Tage Garantie",
  },

  footer: {
    brand: "Crearis",
    copyright: "2026 © Alle Rechte vorbehalten. Bitte lesen Sie unsere Datenschutzerklärung.",
  },
};