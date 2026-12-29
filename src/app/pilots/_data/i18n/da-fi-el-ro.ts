import type { PilotTranslation } from "./types";

export const DA_FI_EL_RO: Record<"da" | "fi" | "el" | "ro", PilotTranslation> = {
  da: {
    meta: {
      title: "Massage til paraglidingpiloter i Roldanillo | Zen Spa",
      description:
        "Afslapnings-, sports- og terapeutisk massage til paraglidingpiloter i Roldanillo, Colombia. Book via WhatsApp og betal online eller i spaen.",
    },
    nav: {
      services: "Massager",
      gallery: "Spaen",
      location: "Placering",
      faq: "FAQ",
      book: "Book",
      languageLabel: "Vælg sprog",
      openMenu: "Åbn menu",
      closeMenu: "Luk menu",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Massage & Restitution",
      h1Line2: "til paraglidingpiloter",
      subheadline:
        "Giv kroppen en pause efter timer i luften. Find din post-flight massage i Roldanillo.",
      primaryCta: "Book på WhatsApp",
      secondaryCta: "Udforsk massager",
      microcopy: "Fra COP 100.000 pr. massage",
      scrollLabel: "Rul ned",
      imageAlt: "Paraglidingpilot ved solnedgang over bjergene og den grønne dal i Roldanillo, Colombia",
      whatsappGeneralMessage:
        "Hej Zen Spa! Jeg er paraglidingpilot i Roldanillo og vil gerne booke en massage. Hvilke tider har I ledige? — Fly & Recover",
    },
    connection: {
      eyebrow: "EFTER FLYVNING",
      title: "Lang flyvning i dag?",
      body: "Timer i seletøjet, gåture med udstyr og dage i solen gør kroppen klar til hvile. Giv skuldre, ryg, ben og hud tid før din næste flyvedag.",
      imageAlt: "Rygmassage i et roligt behandlingsrum hos Zen Spa i Roldanillo",
      areas: {
        neck: "Nakke & skuldre",
        back: "Rygafspænding",
        legs: "Trætte ben",
        facial: "Ansigtsfugt",
      },
    },
    servicesSection: {
      eyebrow: "POST-FLIGHT MENU",
      title: "Vælg din oplevelse efter flyvning",
      subtitle: "Endelige priser i colombianske pesos (COP). Bekræft tid på WhatsApp og betal online eller i spaen.",
      finalPriceNote: "Endelig pris · Ingen ekstra kortgebyrer",
      currencyLabel: "Visningsvaluta",
      approxDisclaimer: "Kun vejledende reference. Endelig betaling sker altid i COP.",
      payByCardCta: "Betal med kort",
      separatePriceLabel: "Separat:",
      saveLabel: "Spar",
      assessmentNotice: "Kræver forudgående vurdering og bekræftelse fra Zen Spa før betaling.",
      alreadyPaidBanner: "Har du allerede betalt via Bold?",
      alreadyPaidCta: "Jeg har allerede betalt",
      items: {
        relaxing: {
          name: "Afslapningsmassage",
          description:
            "En blid helkropsmassage til at koble af efter en lang dag i luften. Rolige bevægelser i en stille atmosfære.",
          primaryCta: "Book på WhatsApp",
          imageAlt: "Afslappende rygmassage hos Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jeg vil gerne booke Afslapningsmassage (Relaxing Massage) for COP 100.000. Hvilke tider har I? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jeg har betalt for Afslapningsmassage (COP 100.000) og sender kvittering til bekræftelse. — Fly & Recover",
        },
        sports: {
          name: "Sportsmassage",
          description:
            "En målrettet massage til de områder, der arbejder hårdest under flyvningen. Fortæl os, hvor du mærker mest spænding.",
          primaryCta: "Book på WhatsApp",
          imageAlt: "Manuel sportsmassage på skuldre og ryg hos Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jeg vil gerne booke Sportsmassage (Sports Massage) for COP 130.000. Hvilke tider er ledige? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jeg har betalt for Sportsmassage (COP 130.000) og sender kvittering til bekræftelse. — Fly & Recover",
        },
        therapeutic: {
          name: "Terapeutisk massage",
          description:
            "En personlig session til specifikke gener. En kort forudgående vurdering hjælper os med at sikre, at massagen passer til dig.",
          badge: "Forudgående vurdering kræves",
          primaryCta: "Anmod om vurdering",
          imageAlt: "Terapeut udfører personlig massage hos Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jeg er interesseret i Terapeutisk massage (COP 150.000) og vil gerne bede om en vurdering før booking. — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Efter vores vurdering har jeg betalt for Terapeutisk massage (COP 150.000) og sender kvittering. — Fly & Recover",
        },
        facial: {
          name: "Ansigtsfugt",
          description:
            "En forfriskende fugtbehandling til ansigtet efter lange dage i sol og vind. Ekstra pleje til huden i flyvesæsonen.",
          primaryCta: "Book på WhatsApp",
          imageAlt: "Forfriskende ansigtsfugtbehandling hos Zen Spa i Roldanillo",
          whatsappMessage:
            "Hej Zen Spa! Jeg vil gerne booke Ansigtsfugt (Facial Hydration) for COP 55.000. Hvilke tider har I? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jeg har betalt for Ansigtsfugt (COP 55.000) og sender kvittering til verifikation. — Fly & Recover",
        },
        combo: {
          name: "Afslapningsmassage + ansigtsfugt",
          description:
            "Slap af med en afslapningsmassage og afslut med ansigtsfugt efter en dag i sol, vind og åben himmel.",
          badge: "Pilotspecial",
          primaryCta: "Book på WhatsApp",
          imageAlt: "Afslappende rygmassage hos Zen Spa Roldanillo",
          secondaryImageAlt: "Ansigtsfugt efter flyvning hos Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jeg vil gerne booke Afslapningsmassage + ansigtsfugt for COP 150.000. Hvilke tider er ledige? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jeg har betalt for Afslapningsmassage + ansigtsfugt (COP 150.000) og sender kvittering. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "ENKEL BOOKING",
      title: "Sådan booker du",
      steps: [
        { number: "01", title: "Vælg din massage", description: "Vælg den oplevelse, der passer til din dag." },
        { number: "02", title: "Bekræft på WhatsApp", description: "Skriv direkte til os for at bekræfte ledig tid." },
        { number: "03", title: "Betal online eller i spaen", description: "Betal kontant eller med kort på stedet eller forud via Bold." },
      ],
      note: "Du kan betale kontant i spaen eller bruge vores sikre betalingslinks, når din tid er bekræftet.",
    },
    payments: {
      eyebrow: "BETALING",
      title: "Fleksible betalingsmuligheder",
      subtitle: "Internationale kort accepteres via Bold.",
      cardsNote: "Kredit- og debetkort behandles sikkert via Bolds officielle betalingsside.",
      issuerNote: "Endelig godkendelse afhænger af din kortudsteder og betalingsudbyderen.",
      cashLabel: "Kontant (COP)",
      cashNote: "Betal i colombianske pesos direkte i spaen.",
      localTransferLabel: "Lokale overførsler i Colombia",
      localTransferNote: "Oplysninger til Nequi og Bancolombia deles på WhatsApp ved forespørgsel.",
      localTransferCta: "Spørg om oplysninger på WhatsApp",
      localTransferWhatsappMessage:
        "Hej Zen Spa! Kan I dele instruktioner for Nequi eller Bancolombia, når min tid er bekræftet? — Fly & Recover",
    },
    modal: {
      closeAria: "Luk betalingsvindue",
      eyebrow: "SIKKER ONLINEBETALING",
      finalAmountLabel: "Endeligt beløb i COP",
      acceptedCardsLabel: "Accepterede kort via Bold",
      standardHeading: "Har du allerede bekræftet din tid?",
      standardBody:
        "Bekræft venligst dato og tid med Zen Spa før betaling. Send derefter et skærmbillede af kvitteringen på WhatsApp.",
      therapeuticHeading: "Vurdering og aftale påkrævet",
      therapeuticBody:
        "Terapeutisk massage kræver forudgående vurdering med Zen Spa. Betal kun efter vurdering og bekræftet tid.",
      therapeuticCheckboxLabel:
        "Jeg bekræfter, at Zen Spa har gennemført min vurdering og bekræftet min tid.",
      confirmWhatsappCta: "Bekræft tilgængelighed på WhatsApp",
      continuePaymentCta: "Tid bekræftet — Fortsæt til betaling",
      continueTherapeuticCta: "Vurdering & tid bekræftet — Betal",
      alreadyPaidHeading: "Færdig med at betale hos Bold?",
      alreadyPaidBody:
        "Tryk nedenfor for at åbne WhatsApp og vedhæft manuelt skærmbilledet af din Bold-kvittering til verifikation.",
      privacyTip: "For dit privatliv, del kun selve kvitteringen og skjul unødvendige betalingsoplysninger.",
      alreadyPaidCta: "Jeg har allerede betalt",
      verificationNote:
        "Bemærk: At åbne betalingslinket bekræfter ikke bookingen automatisk. Zen Spa verificerer betalingen i Bold og bekræfter på WhatsApp.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Inde i Zen Spa",
      subtitle: "Wellnessoplevelser og personlig pleje hos Zen Spa.",
      prevAria: "Forrige foto",
      nextAria: "Næste foto",
      closeLightboxAria: "Luk billedvisning",
      zoomAria: "Forstør foto",
      captions: {
        terapeuta: { alt: "Zen Spa-terapeut giver massage i Roldanillo", caption: "Nærværende, personlig pleje" },
        espalda: { alt: "Ryg- og skuldermassage hos Zen Spa", caption: "Lindring til ryg & skuldre" },
        "cabina-individual": { alt: "Privat enkeltkabine hos Zen Spa", caption: "Privat kabine" },
        "cabina-doble": { alt: "Dobbeltkabine med varmt lys hos Zen Spa", caption: "Varm dobbeltkabine" },
        piedras: { alt: "Afslappende rygmassage hos Zen Spa", caption: "Ro i dit tempo" },
        capilar: { alt: "Beroligende hovedmassage hos Zen Spa", caption: "Ro til hoved & nakke" },
      },
    },
    location: {
      eyebrow: "NY ADRESSE",
      title: "Find os i Roldanillo",
      addressLabel: "Aktuel officiel adresse",
      accessInstructions:
        "Brug det opdaterede Google Maps-link nedenfor. Hvis du har brug for hjælp til at finde indgangen, så skriv til os på WhatsApp.",
      videoCaption: "Brug det opdaterede Google Maps-link nedenfor. Hvis du har brug for hjælp til at finde indgangen, så skriv til os på WhatsApp.",
      videoAria: "Brug det opdaterede Google Maps-link nedenfor. Hvis du har brug for hjælp til at finde indgangen, så skriv til os på WhatsApp.",
      getDirectionsCta: "Få rutevejledning",
      askDirectionsCta: "Spørg om vej på WhatsApp",
      whatsappDirectionsMessage:
        "Hej Zen Spa! Kan I sende vejvisning til jeres nuværende adresse i Roldanillo? — Fly & Recover",
      relocationTitle: "Vi er flyttet!",
      relocationBody:
        "Vi er nu på Carrera 6 # 9-70, Roldanillo. Brug det opdaterede kort, eller kontakt os.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "GODT AT VIDE",
      title: "Ofte stillede spørgsmål",
      subtitle: "Svar på det besøgende piloter oftest spørger om.",
      items: [
        { id: "advance", question: "Skal jeg booke i forvejen?", answer: "Ja, vi anbefaler at skrive på WhatsApp først for at bekræfte ledige tider." },
        { id: "after-flying", question: "Kan jeg booke massage efter flyvning?", answer: "Ja. Send os din ønskede dag og tid på WhatsApp, så tjekker vi tilgængeligheden." },
        { id: "international-card", question: "Kan jeg betale med internationalt kort?", answer: "Ja, kompatible internationale kort (Visa, Mastercard, American Express og Diners Club) accepteres via Bold." },
        { id: "cash", question: "Kan jeg betale kontant?", answer: "Ja, du kan betale kontant i colombianske pesos (COP) i spaen." },
        { id: "pay-in-advance", question: "Kan jeg betale på forhånd?", answer: "Ja. Når din tid er bekræftet på WhatsApp, kan du betale via Bold-linket og sende kvitteringen." },
        { id: "confirm-booking", question: "Hvordan bekræfter jeg min booking?", answer: "Din booking er bekræftet, når vores team bekræfter dato og tid på WhatsApp." },
        { id: "which-massage", question: "Hvilken massage skal jeg vælge?", answer: "Afslapningsmassage til ro, Sportsmassage til hårdtarbejdende muskler, Ansigtsfugt til sol og vind eller Pilotspecial. Ved specifikke gener, anmod om vurdering til Terapeutisk massage." },
        { id: "more-than-one", question: "Kan jeg booke til flere personer?", answer: "Ja, skriv antal personer og ønsket dag på WhatsApp." },
        { id: "where-located", question: "Hvor ligger Zen Spa?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Brug det opdaterede Google Maps-link nedenfor. Hvis du har brug for hjælp til at finde indgangen, så skriv til os på WhatsApp." },
        { id: "rayo-museum", question: "Er I flyttet?", answer: "Vi er nu på Carrera 6 # 9-70, Roldanillo. Brug det opdaterede kort, eller kontakt os." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Klar til endnu en dag i luften?",
      primaryCta: "Book din massage",
      secondaryCta: "Se betalingsmuligheder",
      imageAlt: "Paraglidingpilot i solnedgang over bjergene i Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Zen Spa hovedside",
      privacyLink: "Privatlivspolitik",
      instagramAria: "Zen Spa på Instagram",
      whatsappAria: "Kontakt Zen Spa på WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Fra COP 100.000",
      bookCta: "Book på WhatsApp",
    },
  },

  fi: {
    meta: {
      title: "Hieronta varjoliitopiloteille Roldanillossa | Zen Spa",
      description:
        "Rentouttava, urheilu- ja terapeuttinen hieronta varjoliitopiloteille Roldanillossa, Kolumbiassa. Varaa WhatsAppissa ja maksa verkossa tai spassa.",
    },
    nav: {
      services: "Hieronnat",
      gallery: "Spa",
      location: "Sijainti",
      faq: "UKK",
      book: "Varaa",
      languageLabel: "Valitse kieli",
      openMenu: "Avaa valikko",
      closeMenu: "Sulje valikko",
    },
    hero: {
      eyebrow: "ROLDANILLO · KOLUMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Hieronta & Palautuminen",
      h1Line2: "varjoliitopiloteille",
      subheadline:
        "Anna kehollesi tauko ilmassa vietettyjen tuntien jälkeen. Löydä lennon jälkeinen hieronta Roldanillossa.",
      primaryCta: "Varaa WhatsAppissa",
      secondaryCta: "Tutustu hierontoihin",
      microcopy: "Alkaen COP 100 000 / hieronta",
      scrollLabel: "Vieritä",
      imageAlt: "Varjoliitopilotti auringonlaskussa Roldanillon vuorten ja vihreän laakson yllä Kolumbiassa",
      whatsappGeneralMessage:
        "Hei Zen Spa! Olen varjoliitopilotti Roldanillossa ja haluaisin varata hieronnan. Mitä aikoja teillä on vapaana? — Fly & Recover",
    },
    connection: {
      eyebrow: "LENNON JÄLKEEN",
      title: "Pitkä lento tänään?",
      body: "Tunnit valjaissa, kävelyt varusteiden kanssa ja aurinkoiset päivät tekevät tauosta tarpeellisen. Huolla hartiat, selkä, jalat ja iho ennen seuraavaa lentopäivää.",
      imageAlt: "Selkähieronta rauhallisessa hoitohuoneessa Zen Spassa Roldanillossa",
      areas: {
        neck: "Niska & hartiat",
        back: "Selän rentoutus",
        legs: "Väsyneet jalat",
        facial: "Kasvojen kosteutus",
      },
    },
    servicesSection: {
      eyebrow: "LENNON JÄLKEINEN MENU",
      title: "Valitse kokemuksesi lennon jälkeen",
      subtitle: "Lopulliset hinnat Kolumbian pesoina (COP). Vahvista aika WhatsAppissa ja maksa verkossa tai paikan päällä.",
      finalPriceNote: "Lopullinen hinta · Ei ylimääräisiä korttikuluja",
      currencyLabel: "Viitevaluutta",
      approxDisclaimer: "Vain suuntaa antava arvio. Lopullinen veloitus tapahtuu aina COP-valuutassa.",
      payByCardCta: "Maksa kortilla",
      separatePriceLabel: "Erikseen:",
      saveLabel: "Säästä",
      assessmentNotice: "Edellyttää Zen Span ennakkoarviota ja vahvistusta ennen maksua.",
      alreadyPaidBanner: "Maksoitko jo Boldin kautta?",
      alreadyPaidCta: "Olen jo maksanut",
      items: {
        relaxing: {
          name: "Rentouttava hieronta",
          description:
            "Lempeä koko kehon hieronta pitkän ilmassa vietetyn päivän jälkeen. Hitaat otteet ja rauhallinen tunnelma auttavat hidastamaan.",
          primaryCta: "Varaa WhatsAppissa",
          imageAlt: "Rentouttava selkähieronta Zen Spassa",
          whatsappMessage:
            "Hei Zen Spa! Haluaisin varata Rentouttavan hieronnan (Relaxing Massage) hintaan COP 100 000. Mitä aikoja on vapaana? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Olen maksanut Rentouttavan hieronnan (COP 100 000) ja lähetän maksukuitin tarkistusta varten. — Fly & Recover",
        },
        sports: {
          name: "Urheiluhieronta",
          description:
            "Kohdennettu hieronta alueille, jotka kuormittuvat eniten lentopäivinä. Kerro missä tunnet eniten jännitystä, niin räätälöimme hoidon.",
          primaryCta: "Varaa WhatsAppissa",
          imageAlt: "Hartioihin ja selkään kohdennettu urheiluhieronta Zen Spassa",
          whatsappMessage:
            "Hei Zen Spa! Haluaisin varata Urheiluhieronnan (Sports Massage) hintaan COP 130 000. Mitä aikoja on vapaana? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Olen maksanut Urheiluhieronnan (COP 130 000) ja lähetän maksukuitin tarkistusta varten. — Fly & Recover",
        },
        therapeutic: {
          name: "Terapeuttinen hieronta",
          description:
            "Yksilöllinen hoito tiettyihin vaivoihin. Ennakkoarvio auttaa meitä varmistamaan, sopiiko tämä hieronta sinulle.",
          badge: "Ennakkoarvio vaaditaan",
          primaryCta: "Pyydä arvio",
          imageAlt: "Terapeutti tekee yksilöllistä hierontaa Zen Spassa",
          whatsappMessage:
            "Hei Zen Spa! Olen kiinnostunut Terapeuttisesta hieronnasta (COP 150 000) ja haluaisin pyytää ennakkoarvion ennen varausta. — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Ennakkoarvion jälkeen olen maksanut Terapeuttisen hieronnan (COP 150 000) ja lähetän kuitin. — Fly & Recover",
        },
        facial: {
          name: "Kasvojen kosteutus",
          description:
            "Raikastava kasvojen kosteutushoito aurinkoisen ja tuulisen päivän jälkeen. Pieni lisähuolenpito ihollesi lentokauden aikana.",
          primaryCta: "Varaa WhatsAppissa",
          imageAlt: "Raikastava kasvojen kosteutushoito Zen Spassa Roldanillossa",
          whatsappMessage:
            "Hei Zen Spa! Haluaisin varata Kasvojen kosteutuksen (Facial Hydration) hintaan COP 55 000. Mitä aikoja on vapaana? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Olen maksanut Kasvojen kosteutuksen (COP 55 000) ja lähetän kuitin tarkistusta varten. — Fly & Recover",
        },
        combo: {
          name: "Rentouttava hieronta + kasvojen kosteutus",
          description:
            "Rentoudu hieronnassa ja viimeistele käynti kasvojen kosteutuksella auringon, tuulen ja ulkoilman täyteisen päivän jälkeen.",
          badge: "Pilottien erikoispaketti",
          primaryCta: "Varaa WhatsAppissa",
          imageAlt: "Rentouttava selkähieronta Zen Spa Roldanillossa",
          secondaryImageAlt: "Kasvojen kosteutushoito lennon jälkeen Zen Spassa",
          whatsappMessage:
            "Hei Zen Spa! Haluaisin varata Rentouttava hieronta + kasvojen kosteutus -paketin hintaan COP 150 000. Mitä aikoja on vapaana? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Olen maksanut Rentouttava hieronta + kasvojen kosteutus -paketin (COP 150 000) ja lähetän kuitin. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "YKSINKERTAINEN TAPA",
      title: "Näin varaat",
      steps: [
        { number: "01", title: "Valitse hieronta", description: "Valitse päivääsi parhaiten sopiva hoito." },
        { number: "02", title: "Vahvista WhatsAppissa", description: "Laita meille viesti, niin vahvistamme vapaan ajan." },
        { number: "03", title: "Maksa verkossa tai spassa", description: "Maksa käteisellä tai kortilla paikan päällä tai etukäteen Boldilla." },
      ],
      note: "Voit maksaa käteisellä spassa tai käyttää turvallisia maksulinkkejämme ajan vahvistamisen jälkeen.",
    },
    payments: {
      eyebrow: "MAKSAMINEN",
      title: "Joustavat maksutavat",
      subtitle: "Kansainväliset kortit hyväksytään Boldin kautta.",
      cardsNote: "Korttimaksut käsitellään turvallisesti Boldin virallisella kassasivulla.",
      issuerNote: "Lopullinen varmennus riippuu kortinmyöntäjästä ja maksunvälittäjästä.",
      cashLabel: "Käteinen (COP)",
      cashNote: "Maksa Kolumbian pesoina suoraan spassa.",
      localTransferLabel: "Paikalliset siirrot Kolumbiassa",
      localTransferNote: "Nequi- ja Bancolombia-ohjeet jaetaan pyynnöstä WhatsAppissa.",
      localTransferCta: "Pyydä maksutiedot WhatsAppissa",
      localTransferWhatsappMessage:
        "Hei Zen Spa! Voisitteko jakaa Nequi- tai Bancolombia-maksuohjeet, kun aikani on vahvistettu? — Fly & Recover",
    },
    modal: {
      closeAria: "Sulje maksuikkuna",
      eyebrow: "TURVALLINEN VERKKOMAKSU",
      finalAmountLabel: "Lopullinen summa (COP)",
      acceptedCardsLabel: "Boldin hyväksymät kortit",
      standardHeading: "Oletko jo vahvistanut aikasi?",
      standardBody:
        "Vahvista päivämäärä ja aika Zen Span kanssa ennen maksamista. Lähetä maksun jälkeen kuvakaappaus kuitista WhatsAppissa.",
      therapeuticHeading: "Ennakkoarvio ja ajanvaraus vaaditaan",
      therapeuticBody:
        "Terapeuttinen hieronta edellyttää ennakkoarviota Zen Span kanssa. Jatka maksuun vasta arvion ja ajan vahvistamisen jälkeen.",
      therapeuticCheckboxLabel:
        "Vahvistan, että Zen Spa on tehnyt ennakkoarvion ja vahvistanut aikani.",
      confirmWhatsappCta: "Vahvista saatavuus WhatsAppissa",
      continuePaymentCta: "Aika vahvistettu — Siirry maksamaan",
      continueTherapeuticCta: "Arvio & aika vahvistettu — Maksa",
      alreadyPaidHeading: "Suorititko jo maksun Boldissa?",
      alreadyPaidBody:
        "Avaa WhatsApp alta ja liitä Bold-maksukuitin kuvakaappaus manuaalisesti tarkistusta varten.",
      privacyTip: "Yksityisyytesi vuoksi jaa vain maksukuitti ja peitä tarpeettomat maksutiedot.",
      alreadyPaidCta: "Olen jo maksanut",
      verificationNote:
        "Huomio: Maksulinkin avaaminen ei vahvista varausta automaattisesti. Zen Spa tarkistaa maksun Boldista ja vahvistaa ajan WhatsAppissa.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Zen Span sisällä",
      subtitle: "Hyvinvointielämyksiä ja henkilökohtaista hoitoa Zen Spassa.",
      prevAria: "Edellinen kuva",
      nextAria: "Seuraava kuva",
      closeLightboxAria: "Sulje kuvankatselin",
      zoomAria: "Suurenna kuva",
      captions: {
        terapeuta: { alt: "Zen Span terapeutti hieroo Roldanillossa", caption: "Huomaavainen, henkilökohtainen hoito" },
        espalda: { alt: "Selkä- ja hartiahieronta Zen Spassa", caption: "Helpotusta selälle & hartioille" },
        "cabina-individual": { alt: "Yksityinen yhden hengen huone Zen Spa", caption: "Rauhallinen yksityishuone" },
        "cabina-doble": { alt: "Lämmin kahden hengen huone Zen Spassa", caption: "Lämmin kahden hengen huone" },
        piedras: { alt: "Rentouttava selkähieronta Zen Spassa", caption: "Kiireetöntä lepoa" },
        capilar: { alt: "Rentouttava päähieronta Zen Spassa", caption: "Rauhaa päälle & niskalle" },
      },
    },
    location: {
      eyebrow: "UUSI SIJAINTI",
      title: "Löydä meidät Roldanillosta",
      addressLabel: "Nykyinen virallinen osoite",
      accessInstructions:
        "Käytä alla olevaa päivitettyä Google Maps -linkkiä. Jos tarvitset apua sisäänkäynnin löytämisessä, kirjoita meille WhatsAppissa.",
      videoCaption: "Käytä alla olevaa päivitettyä Google Maps -linkkiä. Jos tarvitset apua sisäänkäynnin löytämisessä, kirjoita meille WhatsAppissa.",
      videoAria: "Käytä alla olevaa päivitettyä Google Maps -linkkiä. Jos tarvitset apua sisäänkäynnin löytämisessä, kirjoita meille WhatsAppissa.",
      getDirectionsCta: "Reittiohjeet",
      askDirectionsCta: "Kysy ajo-ohjeet WhatsAppissa",
      whatsappDirectionsMessage:
        "Hei Zen Spa! Voisitteko lähettää reittiohjeet nykyiseen osoitteeseenne Roldanillossa? — Fly & Recover",
      relocationTitle: "Olemme muuttaneet!",
      relocationBody:
        "Olemme nyt osoitteessa Carrera 6 # 9-70, Roldanillo. Käytä päivitettyä karttaa tai ota meihin yhteyttä.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "HYVÄ TIETÄÄ",
      title: "Usein kysytyt kysymykset",
      subtitle: "Yleisimmät kysymykset ennen varausta.",
      items: [
        { id: "advance", question: "Pitääkö aika varata etukäteen?", answer: "Kyllä, suosittelemme varmistamaan vapaat ajat WhatsAppissa ennen tuloa tai verkkomaksua." },
        { id: "after-flying", question: "Voinko varata hieronnan lennon jälkeen?", answer: "Kyllä. Lähetä toivomasi päivä ja aika WhatsAppissa, niin kerromme vapaat ajat." },
        { id: "international-card", question: "Voinko maksaa kansainvälisellä kortilla?", answer: "Kyllä, yhteensopivat kansainväliset kortit (Visa, Mastercard, American Express ja Diners Club) käyvät Boldin kautta." },
        { id: "cash", question: "Voinko maksaa käteisellä?", answer: "Kyllä, voit maksaa käteisellä Kolumbian pesoina (COP) suoraan spassa." },
        { id: "pay-in-advance", question: "Voinko maksaa etukäteen?", answer: "Kyllä. Kun aikasi on vahvistettu WhatsAppissa, voit maksaa Bold-linkin kautta ja lähettää kuitin." },
        { id: "confirm-booking", question: "Miten vahvistan varaukseni?", answer: "Varaus vahvistuu, kun tiimimme vahvistaa päivän ja kellonajan WhatsAppissa." },
        { id: "which-massage", question: "Minkä hieronnan valitsisin?", answer: "Rentouttava rauhoittumiseen, Urheiluhieronta rasittuneille lihaksille, Kasvojen kosteutus auringon ja tuulen jälkeen tai Pilottien erikoispaketti. Tiettyyn vaivaan pyydä arvio Terapeuttista hierontaa varten." },
        { id: "more-than-one", question: "Voinko varata useammalle henkilölle?", answer: "Kyllä, kerro henkilömäärä ja toivottu päivä WhatsAppissa." },
        { id: "where-located", question: "Missä Zen Spa sijaitsee?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Käytä alla olevaa päivitettyä Google Maps -linkkiä. Jos tarvitset apua sisäänkäynnin löytämisessä, kirjoita meille WhatsAppissa." },
        { id: "rayo-museum", question: "Oletteko muuttaneet?", answer: "Olemme nyt osoitteessa Carrera 6 # 9-70, Roldanillo. Käytä päivitettyä karttaa tai ota meihin yhteyttä." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Valmiina seuraavaan päivään taivaalla?",
      primaryCta: "Varaa hierontasi",
      secondaryCta: "Katso maksutavat",
      imageAlt: "Varjoliitopilotti auringonlaskussa Roldanillon vuorten yllä",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Kolumbia",
      mainSiteLink: "Zen Span pääsivusto",
      privacyLink: "Tietosuojakäytäntö",
      instagramAria: "Zen Spa Instagramissa",
      whatsappAria: "Ota yhteyttä Zen Spahan WhatsAppissa",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Alk. COP 100 000",
      bookCta: "Varaa WhatsAppissa",
    },
  },

  el: {
    meta: {
      title: "Μασάζ για πιλότους αλεξίπτωτου πλαγιάς στο Roldanillo | Zen Spa",
      description:
        "Χαλαρωτικό, αθλητικό και θεραπευτικό μασάζ για πιλότους αλεξίπτωτου πλαγιάς στο Roldanillo της Κολομβίας. Κράτηση στο WhatsApp, πληρωμή online ή στο spa.",
    },
    nav: {
      services: "Μασάζ",
      gallery: "Ο χώρος",
      location: "Τοποθεσία",
      faq: "Ερωτήσεις",
      book: "Κράτηση",
      languageLabel: "Επιλογή γλώσσας",
      openMenu: "Άνοιγμα μενού",
      closeMenu: "Κλείσιμο μενού",
    },
    hero: {
      eyebrow: "ROLDANILLO · ΚΟΛΟΜΒΙΑ",
      identity: "FLY & RECOVER",
      h1Line1: "Μασάζ & Αποκατάσταση",
      h1Line2: "για πιλότους αλεξίπτωτου πλαγιάς",
      subheadline:
        "Μετά από ώρες στον αέρα, χαρίστε στο σώμα σας ένα διάλειμμα. Βρείτε το μασάζ σας μετά την πτήση στο Roldanillo.",
      primaryCta: "Κράτηση στο WhatsApp",
      secondaryCta: "Δείτε τα μασάζ",
      microcopy: "Από COP 100.000 ανά μασάζ",
      scrollLabel: "Κύλιση",
      imageAlt: "Πιλότος αλεξίπτωτου πλαγιάς στο ηλιοβασίλεμα πάνω από τα βουνά του Roldanillo, Κολομβία",
      whatsappGeneralMessage:
        "Γεια σας Zen Spa! Είμαι πιλότος αλεξίπτωτου πλαγιάς στο Roldanillo και θα ήθελα να κλείσω ένα μασάζ. Ποιες ώρες έχετε διαθέσιμες; — Fly & Recover",
    },
    connection: {
      eyebrow: "ΦΡΟΝΤΙΔΑ ΜΕΤΑ ΤΗΝ ΠΤΗΣΗ",
      title: "Μεγάλη πτήση σήμερα;",
      body: "Ώρες στο κάθισμα, περπάτημα με τον εξοπλισμό και μέρες στον ήλιο φέρνουν την ανάγκη για ένα διάλειμμα. Αφιερώστε χρόνο στους ώμους, την πλάτη, τα πόδια και το δέρμα σας πριν την επόμενη πτήση.",
      imageAlt: "Συνεδρία μασάζ πλάτης σε ήρεμο δωμάτιο του Zen Spa στο Roldanillo",
      areas: {
        neck: "Αυχένας & ώμοι",
        back: "Χαλάρωση πλάτης",
        legs: "Κουρασμένα πόδια",
        facial: "Ενυδάτωση προσώπου",
      },
    },
    servicesSection: {
      eyebrow: "ΜΕΝΟΥ ΜΕΤΑ ΤΗΝ ΠΤΗΣΗ",
      title: "Επιλέξτε την εμπειρία σας",
      subtitle: "Τελικές τιμές σε πέσος Κολομβίας (COP). Επιβεβαιώστε την ώρα στο WhatsApp και πληρώστε online ή στο spa.",
      finalPriceNote: "Τελική τιμή · Χωρίς επιπλέον χρεώσεις κάρτας",
      currencyLabel: "Ενδεικτικό νόμισμα",
      approxDisclaimer: "Μόνο ενδεικτική ισοτιμία. Η τελική χρέωση γίνεται πάντα σε COP.",
      payByCardCta: "Πληρωμή με κάρτα",
      separatePriceLabel: "Ξεχωριστά:",
      saveLabel: "Εξοικονόμηση",
      assessmentNotice: "Απαιτείται προηγούμενη αξιολόγηση και επιβεβαίωση από το Zen Spa πριν την πληρωμή.",
      alreadyPaidBanner: "Ολοκληρώσατε την πληρωμή στο Bold;",
      alreadyPaidCta: "Έχω ήδη πληρώσει",
      items: {
        relaxing: {
          name: "Χαλαρωτικό Μασάζ",
          description:
            "Απαλό μασάζ ολόκληρου του σώματος για χαλάρωση μετά από μια μεγάλη μέρα στον αέρα. Αργές κινήσεις και ήρεμη ατμόσφαιρα.",
          primaryCta: "Κράτηση στο WhatsApp",
          imageAlt: "Χαλαρωτικό μασάζ πλάτης σε ήρεμη αίθουσα του Zen Spa",
          whatsappMessage:
            "Γεια σας Zen Spa! Θα ήθελα να κλείσω Χαλαρωτικό Μασάζ (Relaxing Massage) για COP 100.000. Ποιες ώρες έχετε διαθέσιμες; — Fly & Recover",
          paidConfirmationMessage:
            "Γεια σας Zen Spa! Ολοκλήρωσα την πληρωμή για το Χαλαρωτικό Μασάζ (COP 100.000) και στέλνω το αποδεικτικό για επιβεβαίωση. — Fly & Recover",
        },
        sports: {
          name: "Αθλητικό Μασάζ",
          description:
            "Στοχευμένο μασάζ για τις περιοχές που καταπονούνται περισσότερο στις πτήσεις. Πείτε μας πού νιώθετε ένταση για να προσαρμόσουμε τη συνεδρία.",
          primaryCta: "Κράτηση στο WhatsApp",
          imageAlt: "Χειρωνακτικό αθλητικό μασάζ σε ώμους και πλάτη στο Zen Spa",
          whatsappMessage:
            "Γεια σας Zen Spa! Θα ήθελα να κλείσω Αθλητικό Μασάζ (Sports Massage) για COP 130.000. Ποιες ώρες είναι διαθέσιμες; — Fly & Recover",
          paidConfirmationMessage:
            "Γεια σας Zen Spa! Ολοκλήρωσα την πληρωμή για το Αθλητικό Μασάζ (COP 130.000) και στέλνω το αποδεικτικό για επιβεβαίωση. — Fly & Recover",
        },
        therapeutic: {
          name: "Θεραπευτικό Μασάζ",
          description:
            "Εξατομικευμένη συνεδρία για συγκεκριμένες ενοχλήσεις. Μια προηγούμενη αξιολόγηση μάς βοηθά να δούμε αν σας ταιριάζει.",
          badge: "Απαιτείται προηγούμενη αξιολόγηση",
          primaryCta: "Ζητήστε αξιολόγηση",
          imageAlt: "Θεραπεύτρια του Zen Spa σε εξατομικευμένη συνεδρία μασάζ",
          whatsappMessage:
            "Γεια σας Zen Spa! Ενδιαφέρομαι για το Θεραπευτικό Μασάζ (COP 150.000) και θα ήθελα προηγούμενη αξιολόγηση πριν την κράτηση. — Fly & Recover",
          paidConfirmationMessage:
            "Γεια σας Zen Spa! Μετά την αξιολόγησή μας, πλήρωσα για το Θεραπευτικό Μασάζ (COP 150.000) και στέλνω το αποδεικτικό. — Fly & Recover",
        },
        facial: {
          name: "Ενυδάτωση Προσώπου",
          description:
            "Αναζωογονητική ενυδάτωση προσώπου μετά από μέρες στον ήλιο και τον άνεμο. Επιπλέον φροντίδα για το δέρμα σας.",
          primaryCta: "Κράτηση στο WhatsApp",
          imageAlt: "Αναζωογονητική ενυδάτωση προσώπου στο Zen Spa στο Roldanillo",
          whatsappMessage:
            "Γεια σας Zen Spa! Θα ήθελα να κλείσω Ενυδάτωση Προσώπου (Facial Hydration) για COP 55.000. Ποιες ώρες έχετε; — Fly & Recover",
          paidConfirmationMessage:
            "Γεια σας Zen Spa! Ολοκλήρωσα την πληρωμή για Ενυδάτωση Προσώπου (COP 55.000) και στέλνω το αποδεικτικό. — Fly & Recover",
        },
        combo: {
          name: "Χαλαρωτικό Μασάζ + Ενυδάτωση Προσώπου",
          description:
            "Χαλαρώστε με ένα απαλό μασάζ και ολοκληρώστε με ενυδάτωση προσώπου μετά από μια μέρα στον ήλιο, τον άνεμο και τον ουρανό.",
          badge: "Ειδικό πακέτο πιλότων",
          primaryCta: "Κράτηση στο WhatsApp",
          imageAlt: "Χαλαρωτικό μασάζ πλάτης στο Zen Spa Roldanillo",
          secondaryImageAlt: "Ενυδάτωση προσώπου μετά την πτήση στο Zen Spa",
          whatsappMessage:
            "Γεια σας Zen Spa! Θα ήθελα να κλείσω το πακέτο Χαλαρωτικό Μασάζ + Ενυδάτωση Προσώπου για COP 150.000. Ποιες ώρες έχετε; — Fly & Recover",
          paidConfirmationMessage:
            "Γεια σας Zen Spa! Ολοκλήρωσα την πληρωμή για Χαλαρωτικό Μασάζ + Ενυδάτωση Προσώπου (COP 150.000) και στέλνω το αποδεικτικό. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "ΑΠΛΗ ΔΙΑΔΙΚΑΣΙΑ",
      title: "Πώς να κάνετε κράτηση",
      steps: [
        { number: "01", title: "Επιλέξτε το μασάζ σας", description: "Διαλέξτε τη συνεδρία που ταιριάζει στη μέρα σας." },
        { number: "02", title: "Επιβεβαίωση στο WhatsApp", description: "Στείλτε μας μήνυμα για να επιβεβαιώσουμε διαθέσιμη ώρα." },
        { number: "03", title: "Πληρώστε online ή στο spa", description: "Πληρώστε με μετρητά ή κάρτα στο spa ή online μέσω Bold." },
      ],
      note: "Μπορείτε να πληρώσετε με μετρητά στο spa ή με τους ασφαλείς συνδέσμους πληρωμής αφού επιβεβαιώσετε το ραντεβού σας.",
    },
    payments: {
      eyebrow: "ΠΛΗΡΩΜΕΣ",
      title: "Ευέλικτες επιλογές πληρωμής",
      subtitle: "Διεθνείς κάρτες δεκτές μέσω Bold.",
      cardsNote: "Οι κάρτες επεξεργάζονται με ασφάλεια αποκλειστικά μέσω της επίσημης σελίδας Bold.",
      issuerNote: "Η τελική έγκριση εξαρτάται από την εκδότρια τράπεζα και τον πάροχο πληρωμών.",
      cashLabel: "Μετρητά (COP)",
      cashNote: "Πληρωμή σε πέσος Κολομβίας απευθείας στο spa.",
      localTransferLabel: "Τοπικές μεταφορές στην Κολομβία",
      localTransferNote: "Οι οδηγίες για Nequi και Bancolombia δίνονται μέσω WhatsApp κατόπιν αιτήματος.",
      localTransferCta: "Ζητήστε στοιχεία στο WhatsApp",
      localTransferWhatsappMessage:
        "Γεια σας Zen Spa! Μπορείτε να μου στείλετε οδηγίες πληρωμής Nequi ή Bancolombia μόλις επιβεβαιώσουμε την ώρα; — Fly & Recover",
    },
    modal: {
      closeAria: "Κλείσιμο παραθύρου πληρωμής",
      eyebrow: "ΑΣΦΑΛΗΣ ONLINE ΠΛΗΡΩΜΗ",
      finalAmountLabel: "Τελικό ποσό σε COP",
      acceptedCardsLabel: "Αποδεκτές κάρτες μέσω Bold",
      standardHeading: "Έχετε ήδη επιβεβαιώσει το ραντεβού σας;",
      standardBody:
        "Επιβεβαιώστε πρώτα ημερομηνία και ώρα με το Zen Spa πριν πληρώσετε. Μετά την πληρωμή στείλτε μας στιγμιότυπο απόδειξης στο WhatsApp.",
      therapeuticHeading: "Απαιτείται αξιολόγηση και ραντεβού",
      therapeuticBody:
        "Το Θεραπευτικό Μασάζ απαιτεί προηγούμενη αξιολόγηση με το Zen Spa. Προχωρήστε στην πληρωμή μόνο μετά την επιβεβαίωση.",
      therapeuticCheckboxLabel:
        "Επιβεβαιώνω ότι το Zen Spa ολοκλήρωσε την αξιολόγηση και επιβεβαίωσε την ώρα του ραντεβού μου.",
      confirmWhatsappCta: "Επιβεβαίωση διαθεσιμότητας στο WhatsApp",
      continuePaymentCta: "Επιβεβαιωμένο ραντεβού — Συνέχεια στην πληρωμή",
      continueTherapeuticCta: "Αξιολόγηση & ώρα επιβεβαιωμένες — Πληρωμή",
      alreadyPaidHeading: "Ολοκληρώσατε την πληρωμή στο Bold;",
      alreadyPaidBody:
        "Πατήστε παρακάτω για να ανοίξει το WhatsApp και επισυνάψτε χειροκίνητα το στιγμιότυπο της απόδειξης Bold.",
      privacyTip: "Για την ιδιωτικότητά σας, μοιραστείτε μόνο την απόδειξη και καλύψτε τυχόν περιττά στοιχεία.",
      alreadyPaidCta: "Έχω ήδη πληρώσει",
      verificationNote:
        "Σημείωση: Το άνοιγμα του συνδέσμου δεν επιβεβαιώνει αυτόματα το ραντεβού. Το Zen Spa επαληθεύει κάθε πληρωμή στο Bold και επιβεβαιώνει στο WhatsApp.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Μέσα στο Zen Spa",
      subtitle: "Εμπειρίες ευεξίας και εξατομικευμένη φροντίδα στο Zen Spa.",
      prevAria: "Προηγούμενη φωτογραφία",
      nextAria: "Επόμενη φωτογραφία",
      closeLightboxAria: "Κλείσιμο προβολής",
      zoomAria: "Μεγέθυνση φωτογραφίας",
      captions: {
        terapeuta: { alt: "Θεραπεύτρια του Zen Spa στο Roldanillo", caption: "Προσεγμένη προσωπική φροντίδα" },
        espalda: { alt: "Μασάζ πλάτης και ώμων στο Zen Spa", caption: "Ανακούφιση πλάτης & ώμων" },
        "cabina-individual": { alt: "Ιδιωτική καμπίνα στο Zen Spa", caption: "Ήσυχη ατομική καμπίνα" },
        "cabina-doble": { alt: "Διπλή καμπίνα με ζεστό φωτισμό στο Zen Spa", caption: "Ζεστή διπλή αίθουσα" },
        piedras: { alt: "Χαλαρωτικό μασάζ πλάτης στο Zen Spa", caption: "Ξεκούραση χωρίς βιασύνη" },
        capilar: { alt: "Χαλαρωτικό μασάζ κεφαλής στο Zen Spa", caption: "Ηρεμία κεφαλής & αυχένα" },
      },
    },
    location: {
      eyebrow: "ΝΕΑ ΤΟΠΟΘΕΣΙΑ",
      title: "Βρείτε μας στο Roldanillo",
      addressLabel: "Τρέχουσα επίσημη διεύθυνση",
      accessInstructions:
        "Χρησιμοποιήστε τον ενημερωμένο σύνδεσμο Google Maps παρακάτω. Αν χρειάζεστε βοήθεια για την είσοδο, γράψτε μας στο WhatsApp.",
      videoCaption: "Χρησιμοποιήστε τον ενημερωμένο σύνδεσμο Google Maps παρακάτω. Αν χρειάζεστε βοήθεια για την είσοδο, γράψτε μας στο WhatsApp.",
      videoAria: "Χρησιμοποιήστε τον ενημερωμένο σύνδεσμο Google Maps παρακάτω. Αν χρειάζεστε βοήθεια για την είσοδο, γράψτε μας στο WhatsApp.",
      getDirectionsCta: "Οδηγίες διαδρομής",
      askDirectionsCta: "Ζητήστε οδηγίες στο WhatsApp",
      whatsappDirectionsMessage:
        "Γεια σας Zen Spa! Μπορείτε να μου στείλετε οδηγίες για την τρέχουσα διεύθυνσή σας στο Roldanillo; — Fly & Recover",
      relocationTitle: "Μετακομίσαμε!",
      relocationBody:
        "Βρισκόμαστε τώρα στη διεύθυνση Carrera 6 # 9-70, Roldanillo. Χρησιμοποιήστε τον ενημερωμένο χάρτη ή επικοινωνήστε μαζί μας.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "ΧΡΗΣΙΜΕΣ ΠΛΗΡΟΦΟΡΙΕΣ",
      title: "Συχνές ερωτήσεις",
      subtitle: "Όσα ρωτούν συνήθως οι επισκέπτες πιλότοι πριν την κράτηση.",
      items: [
        { id: "advance", question: "Χρειάζεται να κάνω κράτηση εκ των προτέρων;", answer: "Ναι, προτείνουμε να μας στείλετε πρώτα μήνυμα στο WhatsApp για να επιβεβαιώσουμε τη διαθεσιμότητα." },
        { id: "after-flying", question: "Μπορώ να κλείσω μασάζ μετά την πτήση;", answer: "Ναι. Στείλτε μας στο WhatsApp τη μέρα και την ώρα που επιθυμείτε." },
        { id: "international-card", question: "Μπορώ να πληρώσω με διεθνή κάρτα;", answer: "Ναι, συμβατές διεθνείς κάρτες (Visa, Mastercard, American Express και Diners Club) γίνονται δεκτές μέσω Bold." },
        { id: "cash", question: "Μπορώ να πληρώσω με μετρητά;", answer: "Ναι, μπορείτε να πληρώσετε με μετρητά σε πέσος Κολομβίας (COP) στο spa." },
        { id: "pay-in-advance", question: "Μπορώ να πληρώσω προκαταβολικά;", answer: "Ναι. Αφού επιβεβαιωθεί η ώρα στο WhatsApp, πληρώνετε μέσω του συνδέσμου Bold και στέλνετε την απόδειξη." },
        { id: "confirm-booking", question: "Πώς επιβεβαιώνεται η κράτησή μου;", answer: "Η κράτηση επιβεβαιώνεται μόλις η ομάδα μας επιβεβαιώσει ημερομηνία και ώρα στο WhatsApp." },
        { id: "which-massage", question: "Ποιο μασάζ να επιλέξω;", answer: "Χαλαρωτικό για ξεκούραση, Αθλητικό για καταπονημένους μυς, Ενυδάτωση Προσώπου για ήλιο και άνεμο ή το Ειδικό πακέτο πιλότων. Για συγκεκριμένη ενόχληση ζητήστε αξιολόγηση για Θεραπευτικό Μασάζ." },
        { id: "more-than-one", question: "Μπορώ να κλείσω για περισσότερα από ένα άτομα;", answer: "Ναι, στείλτε μας στο WhatsApp πόσα άτομα είστε και ποια μέρα προτιμάτε." },
        { id: "where-located", question: "Πού βρίσκεται το Zen Spa;", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Χρησιμοποιήστε τον ενημερωμένο σύνδεσμο Google Maps παρακάτω. Αν χρειάζεστε βοήθεια για την είσοδο, γράψτε μας στο WhatsApp." },
        { id: "rayo-museum", question: "Έχετε μετακομίσει;", answer: "Βρισκόμαστε τώρα στη διεύθυνση Carrera 6 # 9-70, Roldanillo. Χρησιμοποιήστε τον ενημερωμένο χάρτη ή επικοινωνήστε μαζί μας." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Έτοιμοι για άλλη μια μέρα στον ουρανό;",
      primaryCta: "Κλείστε το μασάζ σας",
      secondaryCta: "Δείτε τρόπους πληρωμής",
      imageAlt: "Πιλότος αλεξίπτωτου πλαγιάς στο ηλιοβασίλεμα πάνω από το Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Κολομβία",
      mainSiteLink: "Κύρια ιστοσελίδα Zen Spa",
      privacyLink: "Πολιτική απορρήτου",
      instagramAria: "Zen Spa στο Instagram",
      whatsappAria: "Επικοινωνία με το Zen Spa στο WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Από COP 100.000",
      bookCta: "Κράτηση WhatsApp",
    },
  },

  ro: {
    meta: {
      title: "Masaj pentru piloți de parapantă în Roldanillo | Zen Spa",
      description:
        "Masaje de relaxare, sportive și terapeutice pentru piloți de parapantă în Roldanillo, Columbia. Rezervă pe WhatsApp și plătește online sau la spa.",
    },
    nav: {
      services: "Masaje",
      gallery: "Spa-ul",
      location: "Locație",
      faq: "Întrebări",
      book: "Rezervă",
      languageLabel: "Alege limba",
      openMenu: "Deschide meniul",
      closeMenu: "Închide meniul",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLUMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Masaj & Recuperare",
      h1Line2: "pentru piloți de parapantă",
      subheadline:
        "După ore în aer, oferă-i corpului tău o pauză. Descoperă masajul tău post-zbor în Roldanillo.",
      primaryCta: "Rezervă pe WhatsApp",
      secondaryCta: "Vezi masajele",
      microcopy: "De la COP 100.000 pe ședință",
      scrollLabel: "Derulează",
      imageAlt: "Pilot de parapantă zburând la apus deasupra munților și văii verzi din Roldanillo, Columbia",
      whatsappGeneralMessage:
        "Salut Zen Spa! Sunt pilot de parapantă în Roldanillo și aș dori să rezerv un masaj. Ce intervale aveți disponibile? — Fly & Recover",
    },
    connection: {
      eyebrow: "ÎNGRIJIRE POST-ZBOR",
      title: "Zbor lung azi?",
      body: "Orele în selete, drumurile cu echipamentul și zilele la soare cer o pauză. Acordă timp umerilor, spatelui, picioarelor și pielii tale înainte de următoarea zi de zbor.",
      imageAlt: "Ședință de masaj al spatelui într-o cameră liniștită la Zen Spa Roldanillo",
      areas: {
        neck: "Gât și umeri",
        back: "Relaxarea spatelui",
        legs: "Picioare obosite",
        facial: "Hidratare facială",
      },
    },
    servicesSection: {
      eyebrow: "MENIU POST-ZBOR",
      title: "Alege experiența ta după zbor",
      subtitle: "Prețuri finale în pesos columbieni (COP). Confirmă ora pe WhatsApp, apoi plătește online sau la spa.",
      finalPriceNote: "Preț final · Fără comisioane suplimentare pentru card",
      currencyLabel: "Monedă orientativă",
      approxDisclaimer: "Doar referință estimativă. Plata finală se procesează întotdeauna în COP.",
      payByCardCta: "Plătește cu cardul",
      separatePriceLabel: "Separat:",
      saveLabel: "Economisești",
      assessmentNotice: "Necesită evaluare și confirmare prealabilă din partea Zen Spa înainte de plată.",
      alreadyPaidBanner: "Ai finalizat deja plata pe Bold?",
      alreadyPaidCta: "Am plătit deja",
      items: {
        relaxing: {
          name: "Masaj de relaxare",
          description:
            "Un masaj blând pentru tot corpul, ideal pentru destindere după o zi lungă în aer. Mișcări lente și o atmosferă liniștită.",
          primaryCta: "Rezervă pe WhatsApp",
          imageAlt: "Masaj de relaxare a spatelui într-o cameră liniștită Zen Spa",
          whatsappMessage:
            "Salut Zen Spa! Aș dori să rezerv un Masaj de relaxare (Relaxing Massage) la COP 100.000. Ce ore aveți disponibile? — Fly & Recover",
          paidConfirmationMessage:
            "Salut Zen Spa! Am finalizat plata pentru Masajul de relaxare (COP 100.000) și trimit captura dovezii pentru verificare. — Fly & Recover",
        },
        sports: {
          name: "Masaj sportiv",
          description:
            "Un masaj concentrat pe zonele solicitate cel mai mult în zilele de zbor. Spune-ne unde simți cea mai mare tensiune pentru a adapta ședința.",
          primaryCta: "Rezervă pe WhatsApp",
          imageAlt: "Masaj sportiv manual pe umeri și spate la Zen Spa",
          whatsappMessage:
            "Salut Zen Spa! Aș dori să rezerv un Masaj sportiv (Sports Massage) la COP 130.000. Ce ore aveți disponibile? — Fly & Recover",
          paidConfirmationMessage:
            "Salut Zen Spa! Am finalizat plata pentru Masajul sportiv (COP 130.000) și trimit dovada plății pentru verificare. — Fly & Recover",
        },
        therapeutic: {
          name: "Masaj terapeutic",
          description:
            "O ședință personalizată pentru zone specifice de disconfort. O evaluare prealabilă ne ajută să stabilim dacă acest masaj ți se potrivește.",
          badge: "Necesită evaluare prealabilă",
          primaryCta: "Solicită o evaluare",
          imageAlt: "Terapeut Zen Spa oferind un masaj personalizat",
          whatsappMessage:
            "Salut Zen Spa! Mă interesează Masajul terapeutic (COP 150.000) și aș dori să solicit o evaluare prealabilă înainte de rezervare. — Fly & Recover",
          paidConfirmationMessage:
            "Salut Zen Spa! După evaluarea prealabilă, am achitat Masajul terapeutic (COP 150.000) și trimit dovada plății. — Fly & Recover",
        },
        facial: {
          name: "Hidratare facială",
          description:
            "O ședință revigorantă de hidratare facială după zile lungi petrecute la soare și în vânt. Un plus de grijă pentru pielea ta.",
          primaryCta: "Rezervă pe WhatsApp",
          imageAlt: "Tratament revigorant de hidratare facială la Zen Spa Roldanillo",
          whatsappMessage:
            "Salut Zen Spa! Aș dori să rezerv o ședință de Hidratare facială (Facial Hydration) la COP 55.000. Ce ore aveți libere? — Fly & Recover",
          paidConfirmationMessage:
            "Salut Zen Spa! Am achitat Hidratarea facială (COP 55.000) și trimit dovada plății pentru verificare. — Fly & Recover",
        },
        combo: {
          name: "Masaj de relaxare + hidratare facială",
          description:
            "Relaxează-te cu un masaj blând și încheie cu o ședință de hidratare facială după o zi în soare, vânt și aer liber.",
          badge: "Special pentru piloți",
          primaryCta: "Rezervă pe WhatsApp",
          imageAlt: "Masaj de relaxare pentru spate la Zen Spa Roldanillo",
          secondaryImageAlt: "Tratament de hidratare facială post-zbor la Zen Spa",
          whatsappMessage:
            "Salut Zen Spa! Aș dori să rezerv pachetul Masaj de relaxare + hidratare facială la COP 150.000. Ce ore sunt disponibile? — Fly & Recover",
          paidConfirmationMessage:
            "Salut Zen Spa! Am achitat pachetul Masaj de relaxare + hidratare facială (COP 150.000) și trimit dovada pentru verificare. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "PAȘI SIMPLI",
      title: "Cum rezervi",
      steps: [
        { number: "01", title: "Alege masajul", description: "Selectează experiența potrivită pentru ziua ta." },
        { number: "02", title: "Confirmă pe WhatsApp", description: "Scrie-ne direct pentru a confirma ora disponibilă." },
        { number: "03", title: "Plătește online sau la spa", description: "După confirmare, plătește numerar sau cu cardul la spa ori online prin Bold." },
      ],
      note: "Poți plăti numerar la spa sau poți folosi linkurile noastre securizate de plată online după confirmarea programării.",
    },
    payments: {
      eyebrow: "PLĂȚI",
      title: "Opțiuni flexibile de plată",
      subtitle: "Carduri internaționale acceptate prin Bold.",
      cardsNote: "Cardurile de credit și debit sunt procesate în siguranță prin checkout-ul oficial Bold.",
      issuerNote: "Autorizarea finală depinde de banca emitentă a cardului și de procesatorul de plăți.",
      cashLabel: "Numerar (COP)",
      cashNote: "Plătește în pesos columbieni direct la spa.",
      localTransferLabel: "Transferuri locale în Columbia",
      localTransferNote: "Instrucțiunile Nequi și Bancolombia sunt trimise pe WhatsApp la cerere.",
      localTransferCta: "Cere detaliile pe WhatsApp",
      localTransferWhatsappMessage:
        "Salut Zen Spa! Îmi puteți trimite instrucțiunile Nequi sau Bancolombia după ce confirmăm programarea? — Fly & Recover",
    },
    modal: {
      closeAria: "Închide fereastra de plată",
      eyebrow: "PLATĂ ONLINE SECURIZATĂ",
      finalAmountLabel: "Sumă finală în COP",
      acceptedCardsLabel: "Carduri acceptate prin Bold",
      standardHeading: "Ai confirmat deja programarea?",
      standardBody:
        "Te rugăm să confirmi data și ora cu Zen Spa înainte de plată. După plată, trimite-ne o captură a confirmării pe WhatsApp.",
      therapeuticHeading: "Evaluare și programare obligatorii",
      therapeuticBody:
        "Masajul terapeutic necesită o evaluare prealabilă cu Zen Spa. Continuă spre plată doar după evaluare și confirmarea orei.",
      therapeuticCheckboxLabel:
        "Confirm că Zen Spa a efectuat evaluarea mea prealabilă și mi-a confirmat ora programării.",
      confirmWhatsappCta: "Confirmă disponibilitatea pe WhatsApp",
      continuePaymentCta: "Programare confirmată — Continuă la plată",
      continueTherapeuticCta: "Evaluare & oră confirmate — Plătește",
      alreadyPaidHeading: "Ai finalizat plata pe Bold?",
      alreadyPaidBody:
        "Apasă mai jos pentru a deschide WhatsApp și atașează manual captura dovezii de plată Bold pentru verificare.",
      privacyTip: "Pentru confidențialitate, trimite doar dovada plății și ascunde datele financiare inutile.",
      alreadyPaidCta: "Am plătit deja",
      verificationNote:
        "Notă: Deschiderea linkului nu confirmă automat programarea. Zen Spa verifică fiecare plată direct în Bold și confirmă pe WhatsApp.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "În interiorul Zen Spa",
      subtitle: "Experiențe de wellness și îngrijire personalizată la Zen Spa.",
      prevAria: "Fotografia anterioară",
      nextAria: "Fotografia următoare",
      closeLightboxAria: "Închide galeria",
      zoomAria: "Mărește fotografia",
      captions: {
        terapeuta: { alt: "Terapeut Zen Spa oferind masaj în Roldanillo", caption: "Îngrijire atentă, personalizată" },
        espalda: { alt: "Masaj pentru spate și umeri la Zen Spa", caption: "Relaxare pentru spate & umeri" },
        "cabina-individual": { alt: "Cabină individuală privată la Zen Spa", caption: "Cabină individuală liniștită" },
        "cabina-doble": { alt: "Cabină dublă cu lumină caldă la Zen Spa", caption: "Cameră dublă primitoare" },
        piedras: { alt: "Masaj relaxant de spate la Zen Spa", caption: "Odihnă fără grabă" },
        capilar: { alt: "Masaj relaxant al scalpului la Zen Spa", caption: "Calm pentru cap & gât" },
      },
    },
    location: {
      eyebrow: "LOCAȚIE NOUĂ",
      title: "Găsește-ne în Roldanillo",
      addressLabel: "Adresa oficială actuală",
      accessInstructions:
        "Folosește linkul Google Maps actualizat de mai jos. Dacă ai nevoie de ajutor pentru a găsi intrarea, scrie-ne pe WhatsApp.",
      videoCaption: "Folosește linkul Google Maps actualizat de mai jos. Dacă ai nevoie de ajutor pentru a găsi intrarea, scrie-ne pe WhatsApp.",
      videoAria: "Folosește linkul Google Maps actualizat de mai jos. Dacă ai nevoie de ajutor pentru a găsi intrarea, scrie-ne pe WhatsApp.",
      getDirectionsCta: "Indicații de orientare",
      askDirectionsCta: "Cere indicații pe WhatsApp",
      whatsappDirectionsMessage:
        "Salut, Zen Spa! Îmi puteți trimite indicații către adresa actuală din Roldanillo? — Fly & Recover",
      relocationTitle: "Ne-am mutat!",
      relocationBody:
        "Acum suntem la Carrera 6 # 9-70, Roldanillo. Folosește harta actualizată sau contactează-ne.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "BINE DE ȘTIUT",
      title: "Întrebări frecvente",
      subtitle: "Răspunsuri la cele mai comune întrebări ale piloților.",
      items: [
        { id: "advance", question: "Trebuie să rezerv din timp?", answer: "Da, recomandăm să ne scrii mai întâi pe WhatsApp pentru a confirma orele disponibile." },
        { id: "after-flying", question: "Pot programa un masaj după zbor?", answer: "Da. Trimite-ne pe WhatsApp ziua și ora dorită și îți comunicăm disponibilitatea." },
        { id: "international-card", question: "Pot plăti cu un card internațional?", answer: "Da, cardurile internaționale compatibile (Visa, Mastercard, American Express și Diners Club) sunt acceptate prin Bold." },
        { id: "cash", question: "Pot plăti numerar?", answer: "Da, poți plăti numerar în pesos columbieni (COP) direct la spa." },
        { id: "pay-in-advance", question: "Pot plăti în avans?", answer: "Da. După ce confirmăm ora pe WhatsApp, poți plăti prin linkul Bold și să ne trimiți dovada." },
        { id: "confirm-booking", question: "Cum confirm rezervarea?", answer: "Rezervarea este confirmată atunci când echipa noastră confirmă data și ora pe WhatsApp." },
        { id: "which-massage", question: "Ce masaj ar trebui să aleg?", answer: "Relaxare pentru destindere, Sportiv pentru mușchii solicitați, Hidratare facială după soare și vânt sau pachetul Special pentru piloți. Pentru disconfort punctual, solicită evaluare pentru Masaj terapeutic." },
        { id: "more-than-one", question: "Pot rezerva pentru mai multe persoane?", answer: "Da, scrie-ne pe WhatsApp numărul de persoane și ziua dorită." },
        { id: "where-located", question: "Unde este situat Zen Spa?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Folosește linkul Google Maps actualizat de mai jos. Dacă ai nevoie de ajutor pentru a găsi intrarea, scrie-ne pe WhatsApp." },
        { id: "rayo-museum", question: "V-ați mutat?", answer: "Acum suntem la Carrera 6 # 9-70, Roldanillo. Folosește harta actualizată sau contactează-ne." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Pregătit pentru o nouă zi în zbor?",
      primaryCta: "Rezervă-ți masajul",
      secondaryCta: "Vezi opțiunile de plată",
      imageAlt: "Pilot de parapantă la apus deasupra munților din Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Columbia",
      mainSiteLink: "Site-ul principal Zen Spa",
      privacyLink: "Politica de confidențialitate",
      instagramAria: "Zen Spa pe Instagram",
      whatsappAria: "Contactează Zen Spa pe WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "De la COP 100.000",
      bookCta: "Rezervă pe WhatsApp",
    },
  },
};
