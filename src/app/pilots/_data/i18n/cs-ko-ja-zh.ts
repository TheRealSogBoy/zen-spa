import type { PilotTranslation } from "./types";

export const CS_KO_JA_ZH: Record<"cs" | "ko" | "ja" | "zh-CN", PilotTranslation> = {
  cs: {
    meta: {
      title: "Masáže pro piloty paraglidingu v Roldanillo | Zen Spa",
      description:
        "Relaxační, sportovní a terapeutické masáže pro piloty paraglidingu v Roldanillo v Kolumbii. Rezervace přes WhatsApp, platba online nebo ve spa.",
    },
    nav: {
      services: "Masáže",
      gallery: "Prostředí",
      location: "Kde nás najdete",
      faq: "FAQ",
      book: "Rezervovat",
      languageLabel: "Vybrat jazyk",
      openMenu: "Otevřít menu",
      closeMenu: "Zavřít menu",
    },
    hero: {
      eyebrow: "ROLDANILLO · KOLUMBIE",
      identity: "FLY & RECOVER",
      h1Line1: "Masáž a regenerace",
      h1Line2: "pro piloty paraglidingu",
      subheadline:
        "Po hodinách ve vzduchu dopřejte svému tělu pauzu. Najděte svou masáž po létání v Roldanillo.",
      primaryCta: "Rezervovat přes WhatsApp",
      secondaryCta: "Prohlédnout masáže",
      microcopy: "Od COP 100 000 za masáž",
      scrollLabel: "Posunout",
      imageAlt: "Pilot paraglidingu letící při západu slunce nad horami a zeleným údolím Roldanillo v Kolumbii",
      whatsappGeneralMessage:
        "Dobrý den Zen Spa! Jsem pilot paraglidingu v Roldanillo a rád bych si rezervoval masáž. Jaké časy máte volné? — Fly & Recover",
    },
    connection: {
      eyebrow: "PÉČE PO LETU",
      title: "Dlouhý let dnes?",
      body: "Hodiny v sedačce, chůze s výbavou a dny na slunci si zaslouží odpočinek. Dopřejte péči svým ramenům, zádům, nohám a pleti před dalším letovým dnem.",
      imageAlt: "Masáž zad v klidné místnosti Zen Spa v Roldanillo",
      areas: {
        neck: "Krk a ramena",
        back: "Uvolnění zad",
        legs: "Unavené nohy",
        facial: "Hydratace obličeje",
      },
    },
    servicesSection: {
      eyebrow: "NABÍDKA PO LETU",
      title: "Vyberte si svůj zážitek po létání",
      subtitle: "Konečné ceny v kolumbijských pesos (COP). Potvrďte termín přes WhatsApp a zaplaťte online nebo ve spa.",
      finalPriceNote: "Konečná cena · Žádné poplatky za kartu navíc",
      currencyLabel: "Orientační měna",
      approxDisclaimer: "Pouze orientační přepočet. Konečná platba probíhá vždy v COP.",
      payByCardCta: "Zaplatit kartou",
      separatePriceLabel: "Zvlášť:",
      saveLabel: "Ušetříte",
      assessmentNotice: "Před platbou vyžaduje předchozí konzultaci a potvrzení ze strany Zen Spa.",
      alreadyPaidBanner: "Už jste zaplatili přes Bold?",
      alreadyPaidCta: "Už jsem zaplatil",
      items: {
        relaxing: {
          name: "Relaxační masáž",
          description:
            "Jemná celotělová masáž pro uvolnění po dlouhém dni ve vzduchu. Pomalé pohyby a klidná atmosféra vám pomohou zpomalit.",
          primaryCta: "Rezervovat přes WhatsApp",
          imageAlt: "Relaxační masáž zad v klidné místnosti Zen Spa",
          whatsappMessage:
            "Dobrý den Zen Spa! Rád bych si rezervoval Relaxační masáž (Relaxing Massage) za COP 100 000. Jaké časy máte volné? — Fly & Recover",
          paidConfirmationMessage:
            "Dobrý den Zen Spa! Dokončil jsem platbu za Relaxační masáž (COP 100 000) a posílám potvrzení k ověření rezervace. — Fly & Recover",
        },
        sports: {
          name: "Sportovní masáž",
          description:
            "Cílená masáž partií, které během létání pracují nejvíce. Řekněte nám, kde cítíte největší napětí, a přizpůsobíme sezení.",
          primaryCta: "Rezervovat přes WhatsApp",
          imageAlt: "Manuální sportovní masáž ramen a zad v Zen Spa",
          whatsappMessage:
            "Dobrý den Zen Spa! Rád bych si rezervoval Sportovní masáž (Sports Massage) za COP 130 000. Jaké termíny máte volné? — Fly & Recover",
          paidConfirmationMessage:
            "Dobrý den Zen Spa! Dokončil jsem platbu za Sportovní masáž (COP 130 000) a posílám potvrzení k ověření rezervace. — Fly & Recover",
        },
        therapeutic: {
          name: "Terapeutická masáž",
          description:
            "Individuální sezení pro konkrétní potíže. Krátká předchozí konzultace pomůže určit, zda je tato masáž vhodná právě pro vás.",
          badge: "Vyžaduje předchozí konzultaci",
          primaryCta: "Požádat o konzultaci",
          imageAlt: "Terapeutka během individuální masáže v Zen Spa",
          whatsappMessage:
            "Dobrý den Zen Spa! Zajímá mě Terapeutická masáž (COP 150 000) a chtěl bych před rezervací požádat o konzultaci. — Fly & Recover",
          paidConfirmationMessage:
            "Dobrý den Zen Spa! Po předchozí konzultaci jsem uhradil Terapeutickou masáž (COP 150 000) a posílám potvrzení k ověření. — Fly & Recover",
        },
        facial: {
          name: "Hydratace obličeje",
          description:
            "Osvěžující hydratace obličeje po dlouhých dnech na slunci a ve větru. Příjemná péče navíc pro vaši pleť během letové sezóny.",
          primaryCta: "Rezervovat přes WhatsApp",
          imageAlt: "Osvěžující hydratační ošetření obličeje v Zen Spa v Roldanillo",
          whatsappMessage:
            "Dobrý den Zen Spa! Rád bych si rezervoval Hydrataci obličeje (Facial Hydration) za COP 55 000. Jaké časy máte volné? — Fly & Recover",
          paidConfirmationMessage:
            "Dobrý den Zen Spa! Uhradil jsem Hydrataci obličeje (COP 55 000) a posílám potvrzení k ověření rezervace. — Fly & Recover",
        },
        combo: {
          name: "Relaxační masáž + hydratace obličeje",
          description:
            "Uvolněte se při relaxační masáži a zakončete návštěvu hydratací obličeje po dni stráveném na slunci, ve větru a v oblacích.",
          badge: "Speciální nabídka pro piloty",
          primaryCta: "Rezervovat přes WhatsApp",
          imageAlt: "Relaxační masáž zad v Zen Spa Roldanillo",
          secondaryImageAlt: "Hydratace obličeje po létání v Zen Spa",
          whatsappMessage:
            "Dobrý den Zen Spa! Rád bych si rezervoval balíček Relaxační masáž + hydratace obličeje za COP 150 000. Jaké časy máte volné? — Fly & Recover",
          paidConfirmationMessage:
            "Dobrý den Zen Spa! Uhradil jsem balíček Relaxační masáž + hydratace obličeje (COP 150 000) a posílám potvrzení k ověření. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "JEDNODUCHÝ POSTUP",
      title: "Jak rezervovat",
      steps: [
        { number: "01", title: "Vyberte si masáž", description: "Zvolte službu, která nejlépe odpovídá vašemu dni." },
        { number: "02", title: "Potvrďte termín přes WhatsApp", description: "Napište nám přímo pro potvrzení dostupných časů." },
        { number: "03", title: "Zaplaťte online nebo ve spa", description: "Po potvrzení zaplaťte hotově či kartou na místě nebo online přes Bold." },
      ],
      note: "Můžete zaplatit v hotovosti ve spa nebo po potvrzení termínu využít naše zabezpečené online platební odkazy.",
    },
    payments: {
      eyebrow: "PLATBY",
      title: "Flexibilní možnosti platby",
      subtitle: "Mezinárodní karty přijímány prostřednictvím Bold.",
      cardsNote: "Kreditní a debetní karty jsou zpracovány výhradně přes oficiální platební bránu Bold.",
      issuerNote: "Konečné schválení závisí na bance vydávající kartu a platebním procesoru.",
      cashLabel: "Hotovost (COP)",
      cashNote: "Platba v kolumbijských pesos přímo ve spa.",
      localTransferLabel: "Místní převody v Kolumbii",
      localTransferNote: "Pokyny pro Nequi a Bancolombia zašleme na vyžádání přes WhatsApp.",
      localTransferCta: "Vyžádat údaje přes WhatsApp",
      localTransferWhatsappMessage:
        "Dobrý den Zen Spa! Mohli byste mi prosím po potvrzení termínu poslat pokyny k platbě přes Nequi nebo Bancolombia? — Fly & Recover",
    },
    modal: {
      closeAria: "Zavřít platební okno",
      eyebrow: "BEZPEČNÁ ONLINE PLATBA",
      finalAmountLabel: "Konečná částka v COP",
      acceptedCardsLabel: "Přijímané karty přes Bold",
      standardHeading: "Máte již potvrzený termín?",
      standardBody:
        "Před platbou si prosím potvrďte datum a čas se Zen Spa. Po zaplacení nám pošlete snímek potvrzení přes WhatsApp.",
      therapeuticHeading: "Vyžadována konzultace a potvrzený termín",
      therapeuticBody:
        "Terapeutická masáž vyžaduje předchozí konzultaci se Zen Spa. Pokračujte k platbě až po jejím dokončení a potvrzení času.",
      therapeuticCheckboxLabel:
        "Potvrzuji, že Zen Spa provedlo předchozí konzultaci a potvrdilo můj termín.",
      confirmWhatsappCta: "Potvrdit dostupnost na WhatsApp",
      continuePaymentCta: "Termín potvrzen — Pokračovat k platbě",
      continueTherapeuticCta: "Konzultace i termín potvrzeny — Zaplatit",
      alreadyPaidHeading: "Platba na Bold dokončena?",
      alreadyPaidBody:
        "Klepněte níže pro otevření WhatsAppu a ručně přiložte snímek obrazovky s potvrzením platby Bold.",
      privacyTip: "Kvůli ochraně soukromí sdílejte pouze potvrzení o platbě a zakryjte nepotřebné finanční údaje.",
      alreadyPaidCta: "Už jsem zaplatil",
      verificationNote:
        "Poznámka: Otevření odkazu nepotvrzuje rezervaci automaticky. Zen Spa každou platbu ověřuje přímo v Bold a potvrzuje přes WhatsApp.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Uvnitř Zen Spa",
      subtitle: "Wellness zážitky a profesionální péče v Zen Spa.",
      prevAria: "Předchozí fotografie",
      nextAria: "Další fotografie",
      closeLightboxAria: "Zavřít prohlížeč fotek",
      zoomAria: "Zvětšit fotografii",
      captions: {
        terapeuta: { alt: "Terapeutka Zen Spa během masáže v Roldanillo", caption: "Pozorná individuální péče" },
        espalda: { alt: "Masáž zad a ramen v Zen Spa", caption: "Úleva pro záda a ramena" },
        "cabina-individual": { alt: "Soukromý pokoj pro jednoho v Zen Spa", caption: "Soukromá individuální kabina" },
        "cabina-doble": { alt: "Dvoulůžková místnost s teplým světlem v Zen Spa", caption: "Útulná místnost pro dva" },
        piedras: { alt: "Relaxační masáž zad v Zen Spa", caption: "Klidný odpočinek" },
        capilar: { alt: "Uklidňující masáž hlavy v Zen Spa", caption: "Uvolnění hlavy a šíje" },
      },
    },
    location: {
      eyebrow: "NOVÁ ADRESA",
      title: "Najdete nás v Roldanillo",
      addressLabel: "Aktuální oficiální adresa",
      accessInstructions:
        "Použijte aktualizovaný odkaz na Mapy Google níže. Pokud potřebujete pomoci s nalezením vchodu, napište nám na WhatsApp.",
      videoCaption: "Použijte aktualizovaný odkaz na Mapy Google níže. Pokud potřebujete pomoci s nalezením vchodu, napište nám na WhatsApp.",
      videoAria: "Použijte aktualizovaný odkaz na Mapy Google níže. Pokud potřebujete pomoci s nalezením vchodu, napište nám na WhatsApp.",
      getDirectionsCta: "Získat trasu",
      askDirectionsCta: "Zeptat se na cestu přes WhatsApp",
      whatsappDirectionsMessage:
        "Dobrý den, Zen Spa! Můžete mi prosím poslat cestu na vaši aktuální adresu v Roldanillo? — Fly & Recover",
      relocationTitle: "Přestěhovali jsme se!",
      relocationBody:
        "Nyní jsme na adrese Carrera 6 # 9-70, Roldanillo. Použijte aktuální mapu nebo nás kontaktujte.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "DOBRÉ VĚDĚT",
      title: "Často kladené otázky",
      subtitle: "Nejčastější dotazy pilotů před rezervací.",
      items: [
        { id: "advance", question: "Musím si rezervovat termín předem?", answer: "Ano, doporučujeme nejprve napsat na WhatsApp a potvrdit volné časy." },
        { id: "after-flying", question: "Mohu si objednat masáž po létání?", answer: "Ano. Napište nám přes WhatsApp den a čas, kdy byste chtěli přijít, a ověříme dostupnost." },
        { id: "international-card", question: "Mohu platit mezinárodní kartou?", answer: "Ano, kompatibilní mezinárodní karty (Visa, Mastercard, American Express a Diners Club) přijímáme přes Bold." },
        { id: "cash", question: "Mohu platit v hotovosti?", answer: "Ano, přímo ve spa lze platit v hotovosti v kolumbijských pesos (COP)." },
        { id: "pay-in-advance", question: "Mohu zaplatit předem?", answer: "Ano. Po potvrzení termínu přes WhatsApp můžete zaplatit přes odkaz Bold a poslat nám snímek potvrzení." },
        { id: "confirm-booking", question: "Jak potvrdím svou rezervaci?", answer: "Rezervace je potvrzena po potvrzení data a času naším týmem přes WhatsApp." },
        { id: "which-massage", question: "Jakou masáž si vybrat?", answer: "Relaxační pro zklidnění, Sportovní pro nejvíce namáhané partie, Hydrataci obličeje po slunci a větru, nebo balíček pro piloty. Při konkrétních potížích požádejte o konzultaci k Terapeutické masáži." },
        { id: "more-than-one", question: "Mohu rezervovat pro více osob?", answer: "Ano, napište nám přes WhatsApp počet osob a preferovaný den." },
        { id: "where-located", question: "Kde se Zen Spa nachází?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Použijte aktualizovaný odkaz na Mapy Google níže. Pokud potřebujete pomoci s nalezením vchodu, napište nám na WhatsApp." },
        { id: "rayo-museum", question: "Přestěhovali jste se?", answer: "Nyní jsme na adrese Carrera 6 # 9-70, Roldanillo. Použijte aktuální mapu nebo nás kontaktujte." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Připraveni na další den ve vzduchu?",
      primaryCta: "Rezervovat masáž",
      secondaryCta: "Možnosti platby",
      imageAlt: "Pilot paraglidingu při západu slunce nad horami Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Kolumbie",
      mainSiteLink: "Hlavní web Zen Spa",
      privacyLink: "Zásady ochrany soukromí",
      instagramAria: "Zen Spa na Instagramu",
      whatsappAria: "Kontaktovat Zen Spa přes WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Od COP 100 000",
      bookCta: "Rezervovat přes WhatsApp",
    },
  },

  ko: {
    meta: {
      title: "롤다니요 패러글라이딩 파일럿 마사지 | Zen Spa",
      description:
        "콜롬비아 롤다니요 패러글라이딩 파일럿을 위한 릴랙싱·스포츠·테라퓨틱 마사지. WhatsApp으로 예약하고 온라인 또는 현장에서 결제하세요.",
    },
    nav: {
      services: "마사지",
      gallery: "공간",
      location: "위치",
      faq: "FAQ",
      book: "예약",
      languageLabel: "언어 선택",
      openMenu: "메뉴 열기",
      closeMenu: "메뉴 닫기",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "비행 후 마사지 & 회복",
      h1Line2: "패러글라이딩 파일럿을 위한 케어",
      subheadline:
        "오랜 비행 후 몸에 충분한 휴식을 선물하세요. 롤다니요에서 나에게 맞는 비행 후 마사지를 찾아보세요.",
      primaryCta: "WhatsApp으로 예약",
      secondaryCta: "마사지 보기",
      microcopy: "마사지 COP 100,000부터",
      scrollLabel: "아래로",
      imageAlt: "콜롬비아 롤다니요 산맥과 푸른 계곡 위 노을 속을 비행하는 패러글라이딩 파일럿",
      whatsappGeneralMessage:
        "안녕하세요 Zen Spa! 롤다니요에 방문한 패러글라이딩 파일럿입니다. 마사지를 예약하고 싶은데 가능한 시간이 언제인가요? — Fly & Recover",
    },
    connection: {
      eyebrow: "비행 후 케어",
      title: "오늘 긴 비행을 하셨나요?",
      body: "하네스에서의 긴 시간, 장비를 메고 걷는 이동, 강한 햇볕 아래 보낸 하루는 몸의 휴식을 필요로 합니다. 다음 비행 전 어깨, 등, 다리, 피부를 돌보는 시간을 가져보세요.",
      imageAlt: "롤다니요 Zen Spa의 조용한 관리실에서 진행되는 등 마사지",
      areas: {
        neck: "목 & 어깨",
        back: "등 이완",
        legs: "지친 다리",
        facial: "페이셜 수분 케어",
      },
    },
    servicesSection: {
      eyebrow: "비행 후 메뉴",
      title: "비행 후 나에게 맞는 케어 선택",
      subtitle: "콜롬비아 페소(COP) 기준 최종 가격입니다. WhatsApp으로 시간을 확인한 뒤 온라인 또는 현장에서 결제하세요.",
      finalPriceNote: "최종 가격 · 카드 추가 수수료 없음",
      currencyLabel: "참고 통화",
      approxDisclaimer: "참고용 근사치입니다. 최종 결제는 항상 COP로 진행됩니다.",
      payByCardCta: "카드로 결제",
      separatePriceLabel: "개별 이용 시:",
      saveLabel: "할인",
      assessmentNotice: "결제 전 Zen Spa의 사전 상담 및 예약 확인이 필요합니다.",
      alreadyPaidBanner: "Bold 결제를 이미 완료하셨나요?",
      alreadyPaidCta: "이미 결제했습니다",
      items: {
        relaxing: {
          name: "릴랙싱 마사지",
          description:
            "하늘에서 긴 하루를 보낸 뒤 부드럽게 긴장을 푸는 전신 마사지입니다. 느긋한 터치와 차분한 분위기가 편안한 휴식을 돕습니다.",
          primaryCta: "WhatsApp으로 예약",
          imageAlt: "Zen Spa 조용한 룸에서의 릴랙싱 등 마사지",
          whatsappMessage:
            "안녕하세요 Zen Spa! 릴랙싱 마사지(Relaxing Massage, COP 100,000)를 예약하고 싶습니다. 가능한 시간을 알려주세요. — Fly & Recover",
          paidConfirmationMessage:
            "안녕하세요 Zen Spa! 릴랙싱 마사지(COP 100,000) 결제를 완료했습니다. 예약 확인을 위해 결제 영수증 스크린샷을 보냅니다. — Fly & Recover",
        },
        sports: {
          name: "스포츠 마사지",
          description:
            "비행 중 가장 많이 사용한 부위에 집중하는 마사지입니다. 근육 긴장이 가장 많이 느껴지는 부위를 알려주시면 맞춤으로 진행합니다.",
          primaryCta: "WhatsApp으로 예약",
          imageAlt: "Zen Spa에서 어깨와 등에 집중하는 수기 스포츠 마사지",
          whatsappMessage:
            "안녕하세요 Zen Spa! 스포츠 마사지(Sports Massage, COP 130,000)를 예약하고 싶습니다. 가능한 시간을 알려주세요. — Fly & Recover",
          paidConfirmationMessage:
            "안녕하세요 Zen Spa! 스포츠 마사지(COP 130,000) 결제를 완료했습니다. 예약 확인을 위해 결제 영수증 스크린샷을 보냅니다. — Fly & Recover",
        },
        therapeutic: {
          name: "테라퓨틱 마사지",
          description:
            "특정 불편 부위를 위한 맞춤형 세션입니다. 사전 상담을 통해 이 마사지가 적합한지 먼저 확인합니다.",
          badge: "사전 상담 필요",
          primaryCta: "사전 상담 요청",
          imageAlt: "Zen Spa에서 맞춤 마사지를 제공하는 테라피스트",
          whatsappMessage:
            "안녕하세요 Zen Spa! 테라퓨틱 마사지(Therapeutic Massage, COP 150,000)에 관심이 있어 예약 전 사전 상담을 요청드립니다. — Fly & Recover",
          paidConfirmationMessage:
            "안녕하세요 Zen Spa! 사전 상담 후 테라퓨틱 마사지(COP 150,000) 결제를 완료했습니다. 확인을 위해 영수증을 보냅니다. — Fly & Recover",
        },
        facial: {
          name: "페이셜 수분 케어",
          description:
            "강한 햇빛과 바람에 노출된 하루 뒤 피부를 상쾌하게 진정시키는 수분 케어입니다. 비행 시즌 동안 피부를 위한 작은 여유를 더해보세요.",
          primaryCta: "WhatsApp으로 예약",
          imageAlt: "롤다니요 Zen Spa의 상쾌한 페이셜 수분 마스크 케어",
          whatsappMessage:
            "안녕하세요 Zen Spa! 페이셜 수분 케어(Facial Hydration, COP 55,000)를 예약하고 싶습니다. 가능한 시간을 알려주세요. — Fly & Recover",
          paidConfirmationMessage:
            "안녕하세요 Zen Spa! 페이셜 수분 케어(COP 55,000) 결제를 완료했습니다. 확인을 위해 결제 영수증을 보냅니다. — Fly & Recover",
        },
        combo: {
          name: "릴랙싱 마사지 + 페이셜 수분 케어",
          description:
            "햇볕과 바람 속에서 비행한 하루 뒤, 릴랙싱 마사지로 몸을 풀고 페이셜 수분 케어로 마무리하는 특별한 조합입니다.",
          badge: "파일럿 스페셜",
          primaryCta: "WhatsApp으로 예약",
          imageAlt: "롤다니요 Zen Spa의 릴랙싱 등 마사지",
          secondaryImageAlt: "비행 후 Zen Spa 페이셜 수분 케어",
          whatsappMessage:
            "안녕하세요 Zen Spa! 릴랙싱 마사지 + 페이셜 수분 케어(COP 150,000)를 예약하고 싶습니다. 가능한 시간을 알려주세요. — Fly & Recover",
          paidConfirmationMessage:
            "안녕하세요 Zen Spa! 릴랙싱 마사지 + 페이셜 수분 케어(COP 150,000) 결제를 완료했습니다. 확인을 위해 영수증 스크린샷을 보냅니다. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "간단한 예약",
      title: "예약 방법",
      steps: [
        { number: "01", title: "마사지 선택", description: "오늘 비행 컨디션에 맞는 케어를 고르세요." },
        { number: "02", title: "WhatsApp으로 시간 확인", description: "직접 메시지를 보내 가능한 시간을 확인하세요." },
        { number: "03", title: "온라인 또는 현장 결제", description: "시간이 확정되면 스파에서 현금/카드 또는 Bold 링크로 결제할 수 있습니다." },
      ],
      note: "예약 시간을 확인한 뒤 스파에서 현금으로 결제하거나 안전한 온라인 결제 링크를 이용하실 수 있습니다.",
    },
    payments: {
      eyebrow: "결제 수단",
      title: "유연한 결제 옵션",
      subtitle: "Bold를 통해 해외 카드 결제 가능.",
      cardsNote: "신용·체크카드는 Bold 공식 결제 페이지를 통해 안전하게 처리됩니다.",
      issuerNote: "최종 승인 여부는 카드 발급사와 결제 처리사에 따라 달라질 수 있습니다.",
      cashLabel: "현금 (COP)",
      cashNote: "스파에서 콜롬비아 페소 현금으로 직접 결제할 수 있습니다.",
      localTransferLabel: "콜롬비아 현지 이체",
      localTransferNote: "Nequi 및 Bancolombia 안내 정보는 요청 시 WhatsApp으로 전해드립니다.",
      localTransferCta: "WhatsApp으로 이체 안내 받기",
      localTransferWhatsappMessage:
        "안녕하세요 Zen Spa! 예약 시간 확정 후 Nequi 또는 Bancolombia 결제 안내를 받을 수 있을까요? — Fly & Recover",
    },
    modal: {
      closeAria: "결제 창 닫기",
      eyebrow: "안전한 온라인 결제",
      finalAmountLabel: "최종 결제 금액 (COP)",
      acceptedCardsLabel: "Bold 지원 카드",
      standardHeading: "예약 시간을 이미 확인하셨나요?",
      standardBody:
        "결제 전 Zen Spa와 원하는 날짜 및 시간을 먼저 확인해 주세요. 결제 완료 후 확인 화면 스크린샷을 WhatsApp으로 보내주시면 됩니다.",
      therapeuticHeading: "사전 상담 및 예약 확정 필수",
      therapeuticBody:
        "테라퓨틱 마사지는 진행 가능 여부와 시간을 확인하는 사전 상담이 필요합니다. 상담과 예약이 확정된 후에만 결제를 진행해 주세요.",
      therapeuticCheckboxLabel:
        "Zen Spa와 사전 상담을 완료했고 예약 시간이 확정되었음을 확인합니다.",
      confirmWhatsappCta: "WhatsApp에서 예약 가능 시간 확인",
      continuePaymentCta: "예약 확인 완료 — 결제로 이동",
      continueTherapeuticCta: "상담 및 시간 확정 — 결제로 이동",
      alreadyPaidHeading: "Bold 결제를 완료하셨나요?",
      alreadyPaidBody:
        "아래 버튼을 눌러 WhatsApp을 연 뒤 Bold 결제 확인 스크린샷을 직접 첨부해 보내주세요.",
      privacyTip: "개인정보 보호를 위해 결제 영수증만 공유하고 불필요한 금융 정보는 가려주세요.",
      alreadyPaidCta: "이미 결제했습니다",
      verificationNote:
        "안내: 결제 링크를 여는 것만으로 예약이 자동 확정되지 않습니다. Zen Spa가 Bold에서 결제를 직접 확인한 후 WhatsApp으로 확정 안내를 드립니다.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Zen Spa 내부 둘러보기",
      subtitle: "Zen Spa의 웰니스 경험과 세심한 맞춤 케어를 만나보세요.",
      prevAria: "이전 사진",
      nextAria: "다음 사진",
      closeLightboxAria: "사진 뷰어 닫기",
      zoomAria: "사진 크게 보기",
      captions: {
        terapeuta: { alt: "롤다니요 Zen Spa 테라피스트의 마사지 케어", caption: "세심한 맞춤 케어" },
        espalda: { alt: "Zen Spa 등 및 어깨 마사지", caption: "등과 어깨 이완" },
        "cabina-individual": { alt: "Zen Spa 프라이빗 1인실", caption: "조용한 1인 프라이빗 룸" },
        "cabina-doble": { alt: "따뜻한 조명의 Zen Spa 2인실", caption: "포근한 2인 관리실" },
        piedras: { alt: "Zen Spa 릴랙싱 등 마사지", caption: "여유로운 휴식" },
        capilar: { alt: "Zen Spa 두피 릴랙싱 마사지", caption: "두피와 목의 휴식" },
      },
    },
    location: {
      eyebrow: "새 위치 안내",
      title: "롤다니요에서 찾아오시는 길",
      addressLabel: "현재 공식 주소",
      accessInstructions:
        "아래의 최신 Google 지도 링크를 이용해 주세요. 입구를 찾기 어려우시면 WhatsApp으로 문의해 주세요.",
      videoCaption: "아래의 최신 Google 지도 링크를 이용해 주세요. 입구를 찾기 어려우시면 WhatsApp으로 문의해 주세요.",
      videoAria: "아래의 최신 Google 지도 링크를 이용해 주세요. 입구를 찾기 어려우시면 WhatsApp으로 문의해 주세요.",
      getDirectionsCta: "길찾기 열기",
      askDirectionsCta: "WhatsApp으로 길 문의",
      whatsappDirectionsMessage:
        "안녕하세요 Zen Spa! 롤다니요의 현재 주소로 가는 길을 알려주실 수 있나요? — Fly & Recover",
      relocationTitle: "이전했습니다!",
      relocationBody:
        "현재 주소는 Carrera 6 # 9-70, Roldanillo입니다. 최신 지도를 이용하거나 문의해 주세요.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "자주 묻는 질문",
      title: "FAQ",
      subtitle: "방문 파일럿분들이 예약 전 자주 묻는 질문입니다.",
      items: [
        { id: "advance", question: "사전 예약이 필요한가요?", answer: "네, 방문이나 온라인 결제 전 먼저 WhatsApp으로 가능한 시간을 확인해 주시는 것을 권장합니다." },
        { id: "after-flying", question: "비행 후에 마사지 예약이 가능한가요?", answer: "네. 원하시는 날짜와 시간을 WhatsApp으로 보내주시면 가능한 일정을 안내해 드립니다." },
        { id: "international-card", question: "해외 카드로 결제할 수 있나요?", answer: "네, Bold를 통해 호환되는 해외 카드(Visa, Mastercard, American Express, Diners Club)를 이용하실 수 있습니다." },
        { id: "cash", question: "현금 결제도 가능한가요?", answer: "네, 스파에서 콜롬비아 페소(COP) 현금으로 직접 결제 가능합니다." },
        { id: "pay-in-advance", question: "미리 결제할 수 있나요?", answer: "네. WhatsApp에서 예약 시간이 확정된 후 Bold 링크로 결제하시고 확인 스크린샷을 보내주시면 됩니다." },
        { id: "confirm-booking", question: "예약 확정은 어떻게 되나요?", answer: "우리 팀이 WhatsApp으로 날짜와 시간을 확정해 드리면 예약이 완료됩니다. Bold 결제 시 내역을 직접 확인합니다." },
        { id: "which-massage", question: "어떤 마사지를 선택하면 좋을까요?", answer: "편안한 휴식에는 릴랙싱 마사지, 비행 중 많이 쓴 근육에는 스포츠 마사지, 햇볕과 바람 케어에는 페이셜 수분 케어 또는 파일럿 스페셜을 추천합니다. 특정 불편 부위가 있다면 테라퓨틱 마사지 상담을 요청하세요." },
        { id: "more-than-one", question: "2명 이상 함께 예약할 수 있나요?", answer: "네, 인원과 희망 날짜를 WhatsApp으로 보내주시면 가능 여부를 확인해 드립니다." },
        { id: "where-located", question: "Zen Spa 위치는 어디인가요?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. 아래의 최신 Google 지도 링크를 이용해 주세요. 입구를 찾기 어려우시면 WhatsApp으로 문의해 주세요." },
        { id: "rayo-museum", question: "이전하셨나요?", answer: "현재 주소는 Carrera 6 # 9-70, Roldanillo입니다. 최신 지도를 이용하거나 문의해 주세요." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "내일의 비행을 위한 준비가 되셨나요?",
      primaryCta: "마사지 예약하기",
      secondaryCta: "결제 방법 보기",
      imageAlt: "롤다니요 산맥 위 노을 속 패러글라이딩 파일럿",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Zen Spa 공식 웹사이트",
      privacyLink: "개인정보 처리방침",
      instagramAria: "Zen Spa 인스타그램",
      whatsappAria: "WhatsApp으로 Zen Spa 문의",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "COP 100,000부터",
      bookCta: "WhatsApp 예약",
    },
  },

  ja: {
    meta: {
      title: "ロルダニージョのパラグライダーパイロット向けマッサージ | Zen Spa",
      description:
        "コロンビア・ロルダニージョのパラグライダーパイロット向けリラックス、スポーツ、セラピューティックマッサージ。WhatsApp予約、オンラインまたは店頭決済対応。",
    },
    nav: {
      services: "メニュー",
      gallery: "店内",
      location: "アクセス",
      faq: "よくある質問",
      book: "予約する",
      languageLabel: "言語を選択",
      openMenu: "メニューを開く",
      closeMenu: "メニューを閉じる",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "フライト後のマッサージ＆回復",
      h1Line2: "パラグライダーパイロットのために",
      subheadline:
        "長時間のフライトのあと、身体をゆったり休めましょう。ロルダニージョであなたに合うフライト後のマッサージを。",
      primaryCta: "WhatsAppで予約",
      secondaryCta: "マッサージを見る",
      microcopy: "COP 100,000〜",
      scrollLabel: "スクロール",
      imageAlt: "コロンビア・ロルダニージョの山々と夕焼けの谷の上を飛ぶパラグライダーパイロット",
      whatsappGeneralMessage:
        "こんにちは、Zen Spa！ロルダニージョに滞在中のパラグライダーパイロットです。マッサージを予約したいのですが、空き時間はありますか？ — Fly & Recover",
    },
    connection: {
      eyebrow: "フライト後のケア",
      title: "今日は長いフライトでしたか？",
      body: "ハーネスでの長時間フライト、機材を持っての移動、強い日差しの下での一日は、身体に休息のサインを出します。次のフライトの前に、肩・背中・脚・お肌を労わる時間を。",
      imageAlt: "ロルダニージョZen Spaの落ち着いた個室での背中マッサージ",
      areas: {
        neck: "首・肩",
        back: "背中のリラックス",
        legs: "疲れた脚",
        facial: "フェイシャル保湿",
      },
    },
    servicesSection: {
      eyebrow: "フライト後メニュー",
      title: "フライト後の体験を選ぶ",
      subtitle: "コロンビアペソ（COP）での最終価格です。WhatsAppで日時を確認のうえ、オンラインまたは店頭でお支払いいただけます。",
      finalPriceNote: "最終価格・カード手数料の上乗せなし",
      currencyLabel: "参考通貨",
      approxDisclaimer: "参考換算額です。最終決済は常にCOPで処理されます。",
      payByCardCta: "カードで支払う",
      separatePriceLabel: "個別合計：",
      saveLabel: "お得",
      assessmentNotice: "お支払い前にZen Spaでの事前確認と予約確定が必要です。",
      alreadyPaidBanner: "Boldでのお支払いはお済みですか？",
      alreadyPaidCta: "支払い済みです",
      items: {
        relaxing: {
          name: "リラクシングマッサージ",
          description:
            "空での長い一日のあとに全身をやさしくゆるめるマッサージ。ゆったりとした手技と落ち着いた空間でペースを整えます。",
          primaryCta: "WhatsAppで予約",
          imageAlt: "Zen Spaの静かな個室でのリラクシング背中マッサージ",
          whatsappMessage:
            "こんにちは、Zen Spa！リラクシングマッサージ（Relaxing Massage / COP 100,000）を予約したいです。空き時間を教えてください。 — Fly & Recover",
          paidConfirmationMessage:
            "こんにちは、Zen Spa！リラクシングマッサージ（COP 100,000）の支払いを完了しました。予約確認のため決済画面のスクリーンショットをお送りします。 — Fly & Recover",
        },
        sports: {
          name: "スポーツマッサージ",
          description:
            "フライト中に負担がかかりやすい部位に集中するマッサージ。張りを感じる場所をお伝えいただければ合わせて施術します。",
          primaryCta: "WhatsAppで予約",
          imageAlt: "Zen Spaでの肩と背中に集中したハンドスポーツマッサージ",
          whatsappMessage:
            "こんにちは、Zen Spa！スポーツマッサージ（Sports Massage / COP 130,000）を予約したいです。空き時間を教えてください。 — Fly & Recover",
          paidConfirmationMessage:
            "こんにちは、Zen Spa！スポーツマッサージ（COP 130,000）の支払いを完了しました。確認用のスクリーンショットをお送りします。 — Fly & Recover",
        },
        therapeutic: {
          name: "セラピューティックマッサージ",
          description:
            "特定の違和感に合わせたパーソナルセッション。この施術が適しているか事前に確認いたします。",
          badge: "事前確認が必要",
          primaryCta: "事前確認を依頼",
          imageAlt: "Zen Spa で個別のマッサージを提供するセラピスト",
          whatsappMessage:
            "こんにちは、Zen Spa！セラピューティックマッサージ（COP 150,000）に興味があり、予約前に事前確認をお願いしたいです。 — Fly & Recover",
          paidConfirmationMessage:
            "こんにちは、Zen Spa！事前確認のうえ、セラピューティックマッサージ（COP 150,000）の支払いを完了しました。確認画面をお送りします。 — Fly & Recover",
        },
        facial: {
          name: "フェイシャル保湿ケア",
          description:
            "強い日差しと風にさらされた一日のあとに心地よいフェイシャル保湿。フライトシーズン中のお肌をやさしくケアします。",
          primaryCta: "WhatsAppで予約",
          imageAlt: "ロルダニージョZen Spaでの心地よいフェイシャル保湿ケア",
          whatsappMessage:
            "こんにちは、Zen Spa！フェイシャル保湿ケア（Facial Hydration / COP 55,000）を予約したいです。空き時間を教えてください。 — Fly & Recover",
          paidConfirmationMessage:
            "こんにちは、Zen Spa！フェイシャル保湿ケア（COP 55,000）の支払いを完了しました。確認用のスクリーンショットをお送りします。 — Fly & Recover",
        },
        combo: {
          name: "リラクシングマッサージ＋フェイシャル保湿",
          description:
            "太陽と風の下で飛んだ一日の締めくくりに、リラクシングマッサージとフェイシャル保湿を組み合わせた特別な体験。",
          badge: "パイロット特別セット",
          primaryCta: "WhatsAppで予約",
          imageAlt: "ロルダニージョZen Spaでのリラクシング背中マッサージ",
          secondaryImageAlt: "フライト後のZen Spaフェイシャル保湿ケア",
          whatsappMessage:
            "こんにちは、Zen Spa！リラクシングマッサージ＋フェイシャル保湿（COP 150,000）を予約したいです。空き時間を教えてください。 — Fly & Recover",
          paidConfirmationMessage:
            "こんにちは、Zen Spa！リラクシングマッサージ＋フェイシャル保湿（COP 150,000）の支払いを完了しました。確認用スクリーンショットをお送りします。 — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "シンプルな手順",
      title: "ご予約の流れ",
      steps: [
        { number: "01", title: "マッサージを選ぶ", description: "その日のコンディションに合うメニューをお選びください。" },
        { number: "02", title: "WhatsAppで日時確認", description: "直接メッセージをお送りいただければ空き時間をご案内します。" },
        { number: "03", title: "オンラインまたは店頭で決済", description: "予約確定後、店頭（現金・カード）またはBoldリンクでお支払いください。" },
      ],
      note: "日時確定後、店頭での現金払い、または安全なオンライン決済リンクをご利用いただけます。",
    },
    payments: {
      eyebrow: "お支払い方法",
      title: "柔軟なお支払いオプション",
      subtitle: "Bold経由で国際カードに対応。",
      cardsNote: "クレジットカード・デビットカードはBold公式決済ページで安全に処理されます。",
      issuerNote: "最終的な承認はカード発行会社および決済処理会社に依存します。",
      cashLabel: "現金（COP）",
      cashNote: "店頭にてコロンビアペソ現金でお支払いいただけます。",
      localTransferLabel: "コロンビア国内送金",
      localTransferNote: "NequiおよびBancolombiaの送金方法はWhatsAppでご案内します。",
      localTransferCta: "WhatsAppで案内を聞く",
      localTransferWhatsappMessage:
        "こんにちは、Zen Spa！予約確定後にNequiまたはBancolombiaでの支払い案内をいただけますか？ — Fly & Recover",
    },
    modal: {
      closeAria: "決済ウィンドウを閉じる",
      eyebrow: "安全なオンライン決済",
      finalAmountLabel: "最終お支払い額（COP）",
      acceptedCardsLabel: "Bold対応カード",
      standardHeading: "ご予約日時はすでに確定していますか？",
      standardBody:
        "お支払い前にZen Spaとご希望日時をご確認ください。決済完了後、確認画面のスクリーンショットをWhatsAppでお送りください。",
      therapeuticHeading: "事前確認と日時確定が必要です",
      therapeuticBody:
        "セラピューティックマッサージは事前確認が必要です。チームとの確認と日時確定が完了してから決済へお進みください。",
      therapeuticCheckboxLabel:
        "Zen Spaとの事前確認および予約日時の確定が完了していることを確認します。",
      confirmWhatsappCta: "WhatsAppで空き状況を確認",
      continuePaymentCta: "予約確認済み — 決済へ進む",
      continueTherapeuticCta: "確認＆日時確定済み — 決済へ進む",
      alreadyPaidHeading: "Boldでのお支払いが完了しましたか？",
      alreadyPaidBody:
        "下のボタンからWhatsAppを開き、Boldの決済確認スクリーンショットを手動で添付してお送りください。",
      privacyTip: "プライバシー保護のため、決済レシートのみを共有し不要な金融情報は隠してください。",
      alreadyPaidCta: "支払い済みです",
      verificationNote:
        "ご注意：決済リンクを開くだけでは予約は自動確定されません。Zen SpaがBold上で入金を確認し、WhatsAppでご予約を確定いたします。",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Zen Spaの空間",
      subtitle: "Zen Spa のウェルネス体験と丁寧なケア。",
      prevAria: "前の写真",
      nextAria: "次の写真",
      closeLightboxAria: "写真ビューアーを閉じる",
      zoomAria: "写真を拡大",
      captions: {
        terapeuta: { alt: "ロルダニージョZen Spaセラピストの丁寧な施術", caption: "心を込めたパーソナルケア" },
        espalda: { alt: "Zen Spaでの背中・肩マッサージ", caption: "背中と肩のくつろぎ" },
        "cabina-individual": { alt: "Zen Spa店のプライベート個室", caption: "静かなプライベート個室" },
        "cabina-doble": { alt: "温かな照明のZen Spaダブルルーム", caption: "温もりのある2名用ルーム" },
        piedras: { alt: "Zen Spaでのリラクシング背中マッサージ", caption: "ゆったりとした休息" },
        capilar: { alt: "Zen Spaでの心地よいヘッドマッサージ", caption: "頭と首のやすらぎ" },
      },
    },
    location: {
      eyebrow: "新店舗のご案内",
      title: "ロルダニージョでのアクセス",
      addressLabel: "現在の公式住所",
      accessInstructions:
        "下の更新済み Google マップをご利用ください。入口が分からない場合は WhatsApp でお問い合わせください。",
      videoCaption: "下の更新済み Google マップをご利用ください。入口が分からない場合は WhatsApp でお問い合わせください。",
      videoAria: "下の更新済み Google マップをご利用ください。入口が分からない場合は WhatsApp でお問い合わせください。",
      getDirectionsCta: "ルートを見る",
      askDirectionsCta: "WhatsAppで道を聞く",
      whatsappDirectionsMessage:
        "こんにちは、Zen Spa！ロルダニージョの現在の住所までの行き方を教えていただけますか？ — Fly & Recover",
      relocationTitle: "移転のお知らせ",
      relocationBody:
        "現在の住所は Carrera 6 # 9-70, Roldanillo です。更新済みの地図をご利用いただくか、お問い合わせください。",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "ご案内",
      title: "よくある質問",
      subtitle: "パイロットの皆様からよくいただくご質問です。",
      items: [
        { id: "advance", question: "事前予約は必要ですか？", answer: "はい、ご来店やお支払いの前にWhatsAppで空き状況をご確認いただくことをおすすめします。" },
        { id: "after-flying", question: "フライト後にマッサージを予約できますか？", answer: "はい。ご希望の日時をWhatsAppでお知らせいただければ空き状況をご案内します。" },
        { id: "international-card", question: "海外発行のカードは使えますか？", answer: "はい、Bold経由で対応する国際カード（Visa、Mastercard、American Express、Diners Club）をご利用いただけます。" },
        { id: "cash", question: "現金で支払えますか？", answer: "はい、店頭でコロンビアペソ（COP）の現金でお支払いいただけます。" },
        { id: "pay-in-advance", question: "事前決済はできますか？", answer: "はい。WhatsAppで日時確定後、対象サービスのBoldリンクからお支払いいただき確認画面をお送りください。" },
        { id: "confirm-booking", question: "予約はどのように確定しますか？", answer: "スタッフがWhatsAppで日時を確定した時点で予約完了となります。Bold決済は店舗で直接確認します。" },
        { id: "which-massage", question: "どのマッサージを選べばよいですか？", answer: "リラックスにはリラクシング、負荷のかかった筋肉にはスポーツ、日差し・風対策にはフェイシャル保湿、両方楽しむなら特別セットがおすすめです。特定の不調にはセラピューティックの事前確認をご利用ください。" },
        { id: "more-than-one", question: "複数名での予約はできますか？", answer: "はい、人数とご希望日をWhatsAppでお知らせください。" },
        { id: "where-located", question: "Zen Spaの場所はどこですか？", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. 下の更新済み Google マップをご利用ください。入口が分からない場合は WhatsApp でお問い合わせください。" },
        { id: "rayo-museum", question: "移転しましたか？", answer: "現在の住所は Carrera 6 # 9-70, Roldanillo です。更新済みの地図をご利用いただくか、お問い合わせください。" },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "次のフライトに向けて準備はできていますか？",
      primaryCta: "マッサージを予約",
      secondaryCta: "お支払い方法を見る",
      imageAlt: "ロルダニージョの山々の上を夕暮れに飛ぶパラグライダーパイロット",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Zen Spa 公式サイト",
      privacyLink: "プライバシーポリシー",
      instagramAria: "Zen Spa Instagram",
      whatsappAria: "WhatsAppでZen Spaに連絡",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "COP 100,000〜",
      bookCta: "WhatsAppで予約",
    },
  },

  "zh-CN": {
    meta: {
      title: "罗尔达尼约滑翔伞飞行员按摩 | Zen Spa",
      description:
        "哥伦比亚罗尔达尼约专为滑翔伞飞行员打造的放松、运动及理疗按摩。WhatsApp便捷预约，支持线上或到店支付。",
    },
    nav: {
      services: "按摩项目",
      gallery: "环境",
      location: "位置",
      faq: "常见问题",
      book: "预约",
      languageLabel: "选择语言",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "飞行后按摩与放松",
      h1Line2: "专为滑翔伞飞行员打造",
      subheadline:
        "在空中飞行数小时后，让身体好好休息一下。在罗尔达尼约享受您的飞行后按摩体验。",
      primaryCta: "WhatsApp 预约",
      secondaryCta: "查看按摩项目",
      microcopy: "按摩起价 COP 100,000",
      scrollLabel: "向下滑动",
      imageAlt: "日落时分在哥伦比亚罗尔达尼约群山与绿色山谷上空飞行的滑翔伞飞行员",
      whatsappGeneralMessage:
        "你好 Zen Spa！我是在罗尔达尼约飞行的滑翔伞飞行员，想预约一次按摩，请问有哪些可用时段？ — Fly & Recover",
    },
    connection: {
      eyebrow: "飞行后护理",
      title: "今天飞了很久吗？",
      body: "长时间坐在座袋中、背着装备徒步以及整日风吹日晒，都值得一次舒缓放松。在下一个飞行日之前，好好照顾您的肩颈、背部、双腿和肌肤。",
      imageAlt: "罗尔达尼约 Zen Spa 安静理疗室内的背部按摩",
      areas: {
        neck: "肩颈舒缓",
        back: "背部放松",
        legs: "腿部舒缓",
        facial: "面部补水",
      },
    },
    servicesSection: {
      eyebrow: "飞行后项目",
      title: "选择您的飞行后体验",
      subtitle: "价格均为哥伦比亚比索（COP）最终价格。先通过 WhatsApp 确认时间，再选择线上或到店付款。",
      finalPriceNote: "最终价格 · 无额外刷卡手续费",
      currencyLabel: "参考货币",
      approxDisclaimer: "仅供参考换算，最终结算货币始终为 COP。",
      payByCardCta: "刷卡支付",
      separatePriceLabel: "单独预约：",
      saveLabel: "立省",
      assessmentNotice: "付款前需先由 Zen Spa 进行评估并确认时间。",
      alreadyPaidBanner: "已在 Bold 完成付款？",
      alreadyPaidCta: "我已完成付款",
      items: {
        relaxing: {
          name: "放松按摩",
          description:
            "温和的全身放松按摩，帮助您在漫长的飞行日后放慢节奏。舒缓的手法与宁静的氛围让身心彻底放松。",
          primaryCta: "WhatsApp 预约",
          imageAlt: "Zen Spa 宁静房间内的背部放松按摩",
          whatsappMessage:
            "你好 Zen Spa！我想预约放松按摩（Relaxing Massage，COP 100,000），请问有哪些可用时间？ — Fly & Recover",
          paidConfirmationMessage:
            "你好 Zen Spa！我已完成放松按摩（COP 100,000）的付款，现发送付款确认截图以便核实预约。 — Fly & Recover",
        },
        sports: {
          name: "运动按摩",
          description:
            "针对飞行期间负荷最重部位的专注按摩。告诉我们您肌肉最紧张的区域，我们将为您定制护理重点。",
          primaryCta: "WhatsApp 预约",
          imageAlt: "Zen Spa 针对肩背部的专业手法运动按摩",
          whatsappMessage:
            "你好 Zen Spa！我想预约运动按摩（Sports Massage，COP 130,000），请问有哪些可用时间？ — Fly & Recover",
          paidConfirmationMessage:
            "你好 Zen Spa！我已完成运动按摩（COP 130,000）的付款，现发送付款确认截图以便核实预约。 — Fly & Recover",
        },
        therapeutic: {
          name: "理疗按摩",
          description:
            "针对特定不适部位的个性化护理。预约前的沟通评估将帮助我们确认此项目是否适合您。",
          badge: "需提前评估",
          primaryCta: "申请评估",
          imageAlt: "Zen Spa 理疗师提供个性化按摩",
          whatsappMessage:
            "你好 Zen Spa！我对理疗按摩（Therapeutic Massage，COP 150,000）感兴趣，想在预约前申请一次评估。 — Fly & Recover",
          paidConfirmationMessage:
            "你好 Zen Spa！在提前评估之后，我已完成理疗按摩（COP 150,000）的付款，现发送截图核实。 — Fly & Recover",
        },
        facial: {
          name: "面部补水护理",
          description:
            "在长时间经历日晒与强风后，为肌肤带来清爽补水体验。飞行季期间给皮肤多一点细心呵护。",
          primaryCta: "WhatsApp 预约",
          imageAlt: "罗尔达尼约 Zen Spa 清爽面部补水护理",
          whatsappMessage:
            "你好 Zen Spa！我想预约面部补水护理（Facial Hydration，COP 55,000），请问有哪些可用时段？ — Fly & Recover",
          paidConfirmationMessage:
            "你好 Zen Spa！我已完成面部补水护理（COP 55,000）的付款，现发送确认截图核实预约。 — Fly & Recover",
        },
        combo: {
          name: "放松按摩 + 面部补水",
          description:
            "在阳光、微风与长空之下度过一天后，先以放松按摩舒缓身体，再以面部补水焕新收尾。",
          badge: "飞行员特选",
          primaryCta: "WhatsApp 预约",
          imageAlt: "罗尔达尼约 Zen Spa 全背放松按摩",
          secondaryImageAlt: "Zen Spa 飞行后面部补水护理",
          whatsappMessage:
            "你好 Zen Spa！我想预约放松按摩 + 面部补水套餐（COP 150,000），请问有哪些可用时段？ — Fly & Recover",
          paidConfirmationMessage:
            "你好 Zen Spa！我已完成放松按摩 + 面部补水套餐（COP 150,000）的付款，现发送截图核实。 — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "简单三步",
      title: "如何预约",
      steps: [
        { number: "01", title: "选择您的按摩", description: "根据当天飞行状态挑选适合的放松或运动护理。" },
        { number: "02", title: "WhatsApp 确认预约", description: "直接联系我们确认可用时段并解答任何问题。" },
        { number: "03", title: "线上或到店付款", description: "时间确认后，可到店支付现金/刷卡，或通过 Bold 链接线上支付。" },
      ],
      note: "确认预约后，您可以选择到店付现，或使用我们的安全线上支付链接付款。",
    },
    payments: {
      eyebrow: "支付方式",
      title: "灵活的支付选项",
      subtitle: "通过 Bold 支持国际银行卡。",
      cardsNote: "信用卡和借记卡均通过 Bold 官方安全结账页面处理，Zen Spa 不存储任何卡号信息。",
      issuerNote: "最终扣款授权取决于您的发卡行及支付处理机构。",
      cashLabel: "现金 (COP)",
      cashNote: "可直接在店使用哥伦比亚比索现金支付。",
      localTransferLabel: "哥伦比亚本地转账",
      localTransferNote: "Nequi 与 Bancolombia 转账指引可通过 WhatsApp 索取。",
      localTransferCta: "通过 WhatsApp 获取转账方式",
      localTransferWhatsappMessage:
        "你好 Zen Spa！确认预约时间后，可以发一下 Nequi 或 Bancolombia 的付款指引吗？ — Fly & Recover",
    },
    modal: {
      closeAria: "关闭支付窗口",
      eyebrow: "安全线上支付",
      finalAmountLabel: "最终金额 (COP)",
      acceptedCardsLabel: "Bold 支持的银行卡",
      standardHeading: "您是否已确认预约时间？",
      standardBody:
        "付款前请先与 Zen Spa 确认日期和时间。付款完成后，请将付款确认截图通过 WhatsApp 发给我们。",
      therapeuticHeading: "需先完成评估并确认时间",
      therapeuticBody:
        "理疗按摩需要先与 Zen Spa 完成前置评估并确认预约时间，确认后再继续付款。",
      therapeuticCheckboxLabel:
        "我确认 Zen Spa 已完成我的前置评估并确认了预约时间。",
      confirmWhatsappCta: "通过 WhatsApp 确认可用时间",
      continuePaymentCta: "已确认预约 — 继续前往支付",
      continueTherapeuticCta: "评估与时间已确认 — 继续支付",
      alreadyPaidHeading: "已在 Bold 完成付款？",
      alreadyPaidBody:
        "点击下方打开 WhatsApp，并手动附上您的 Bold 付款确认截图，方便我们核对。",
      privacyTip: "为保护隐私，请仅分享付款凭证，并遮盖不必要的金融信息。",
      alreadyPaidCta: "我已完成付款",
      verificationNote:
        "提示：打开付款链接不会自动确认预约。Zen Spa 将直接在 Bold 核实每一笔付款，并通过 WhatsApp 正式确认您的预约。",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "走进 Zen Spa",
      subtitle: "Zen Spa 的放松体验与细心的个性化护理。",
      prevAria: "上一张照片",
      nextAria: "下一张照片",
      closeLightboxAria: "关闭图片查看器",
      zoomAria: "查看大图",
      captions: {
        terapeuta: { alt: "罗尔达尼约 Zen Spa 理疗师细心服务", caption: "专注且贴心的护理" },
        espalda: { alt: "Zen Spa 背部与肩部按摩", caption: "肩背舒缓放松" },
        "cabina-individual": { alt: "Zen Spa 独立单人房", caption: "私密单人护理间" },
        "cabina-doble": { alt: "灯光温暖的 Zen Spa 双人房", caption: "温馨双人空间" },
        piedras: { alt: "Zen Spa 背部放松体验", caption: "从容放松时光" },
        capilar: { alt: "Zen Spa 头部舒缓按摩", caption: "头颈宁静放松" },
      },
    },
    location: {
      eyebrow: "全新门店位置",
      title: "在罗尔达尼约找到我们",
      addressLabel: "当前官方地址",
      accessInstructions:
        "请使用下方更新后的 Google 地图链接。如果找不到入口，请通过 WhatsApp 联系我们。",
      videoCaption: "请使用下方更新后的 Google 地图链接。如果找不到入口，请通过 WhatsApp 联系我们。",
      videoAria: "请使用下方更新后的 Google 地图链接。如果找不到入口，请通过 WhatsApp 联系我们。",
      getDirectionsCta: "获取路线",
      askDirectionsCta: "WhatsApp 询问路线",
      whatsappDirectionsMessage:
        "你好 Zen Spa！请问可以发送前往罗尔达尼约现址的路线吗？ — Fly & Recover",
      relocationTitle: "我们搬迁新址了！",
      relocationBody:
        "我们的现址为 Carrera 6 # 9-70, Roldanillo。请使用更新后的地图或联系我们。",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "实用信息",
      title: "常见问题",
      subtitle: "来访飞行员在预约前常问的问题。",
      items: [
        { id: "advance", question: "需要提前预约吗？", answer: "是的，建议先通过 WhatsApp 联系我们确认可用时段，再前往或线上支付。" },
        { id: "after-flying", question: "飞行结束后可以预约按摩吗？", answer: "可以。请通过 WhatsApp 告知您想来的日期和时间，我们会告知当前可约时段。" },
        { id: "international-card", question: "可以使用国际银行卡付款吗？", answer: "可以，支持通过 Bold 使用兼容的国际卡（Visa、Mastercard、American Express 和 Diners Club）。" },
        { id: "cash", question: "可以用现金支付吗？", answer: "可以，支持在店内直接使用哥伦比亚比索（COP）现金支付。" },
        { id: "pay-in-advance", question: "可以提前在线支付吗？", answer: "可以。通过 WhatsApp 确认预约时间后，可使用对应项目的 Bold 链接付款并发送确认截图。" },
        { id: "confirm-booking", question: "如何确认我的预约？", answer: "当我们的团队在 WhatsApp 回复确认日期和时间后，预约即告成立。线上付款将由门店在 Bold 中直接核实。" },
        { id: "which-massage", question: "我应该选择哪款按摩？", answer: "想要温和放松选放松按摩，针对高负荷肌群选运动按摩，日晒风吹护理选面部补水，或选飞行员特选组合；如有特定不适请先咨询理疗按摩评估。" },
        { id: "more-than-one", question: "可以同时为多人预约吗？", answer: "可以，请通过 WhatsApp 告知人数和首选日期，我们会为您协调安排。" },
        { id: "where-located", question: "Zen Spa 在哪里？", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. 请使用下方更新后的 Google 地图链接。如果找不到入口，请通过 WhatsApp 联系我们。" },
        { id: "rayo-museum", question: "你们搬迁了吗？", answer: "我们的现址为 Carrera 6 # 9-70, Roldanillo。请使用更新后的地图或联系我们。" },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "准备好迎接下一个飞行日了吗？",
      primaryCta: "预约您的按摩",
      secondaryCta: "查看支付方式",
      imageAlt: "日落时分在罗尔达尼约山谷上空飞行的滑翔伞飞行员",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Zen Spa 官方网站",
      privacyLink: "隐私政策",
      instagramAria: "Zen Spa Instagram",
      whatsappAria: "通过 WhatsApp 联系 Zen Spa",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "起价 COP 100,000",
      bookCta: "WhatsApp 预约",
    },
  },
};
