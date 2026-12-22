import type { PilotTranslation } from "./types";

export const IT_PT_PL_NL: Record<"it" | "pt" | "pl" | "nl", PilotTranslation> = {
  it: {
    meta: {
      title: "Massaggi per piloti di parapendio a Roldanillo | Zen Spa",
      description:
        "Massaggi rilassanti, sportivi e terapeutici per piloti di parapendio a Roldanillo, Colombia. Prenota su WhatsApp e paga online o in spa.",
    },
    nav: {
      services: "Massaggi",
      gallery: "La spa",
      location: "Dove siamo",
      faq: "FAQ",
      book: "Prenota",
      languageLabel: "Seleziona lingua",
      openMenu: "Apri menu",
      closeMenu: "Chiudi menu",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Massaggi & Recupero",
      h1Line2: "per piloti di parapendio",
      subheadline:
        "Dopo ore in volo, concedi una pausa al tuo corpo. Trova il tuo massaggio post-volo a Roldanillo.",
      primaryCta: "Prenota su WhatsApp",
      secondaryCta: "Esplora i massaggi",
      microcopy: "Da COP 100.000 a massaggio",
      scrollLabel: "Scorri",
      imageAlt: "Pilota di parapendio in volo al tramonto sopra le montagne di Roldanillo, Colombia",
      whatsappGeneralMessage:
        "Ciao Zen Spa! Sono un pilota di parapendio a Roldanillo e vorrei prenotare un massaggio. Quali orari avete disponibili? — Fly & Recover",
    },
    connection: {
      eyebrow: "CURA POST-VOLO",
      title: "Volo lungo oggi?",
      body: "Ore nell'imbrago, camminate con l'attrezzatura e giornate al sole ti lasciano pronto per una pausa. Dedica tempo a spalle, schiena, gambe e pelle prima del prossimo giorno di volo.",
      imageAlt: "Seduta di massaggio alla schiena in una cabina tranquilla di Zen Spa a Roldanillo",
      areas: {
        neck: "Collo e spalle",
        back: "Relax schiena",
        legs: "Gambe affaticate",
        facial: "Idratazione viso",
      },
    },
    servicesSection: {
      eyebrow: "MENU POST-VOLO",
      title: "Scegli la tua esperienza post-volo",
      subtitle: "Prezzi finali in pesos colombiani (COP). Conferma l'orario su WhatsApp e paga online o in spa.",
      finalPriceNote: "Prezzo finale · Nessuna commissione extra",
      currencyLabel: "Valuta indicativa",
      approxDisclaimer: "Solo riferimento approssimativo. L'addebito finale è sempre in COP.",
      payByCardCta: "Paga con carta",
      separatePriceLabel: "Separatamente:",
      saveLabel: "Risparmi",
      assessmentNotice: "Richiede valutazione e conferma preventiva di Zen Spa prima del pagamento.",
      alreadyPaidBanner: "Hai già completato il pagamento su Bold?",
      alreadyPaidCta: "Ho già pagato",
      items: {
        relaxing: {
          name: "Massaggio rilassante",
          description:
            "Un massaggio delicato su tutto il corpo per staccare dopo una lunga giornata in aria. Movimenti lenti e atmosfera calma per ritrovare il tuo ritmo.",
          primaryCta: "Prenota su WhatsApp",
          imageAlt: "Massaggio rilassante alla schiena nella sala calma di Zen Spa",
          whatsappMessage:
            "Ciao Zen Spa! Vorrei prenotare un Massaggio rilassante da COP 100.000. Quali orari avete disponibili? — Fly & Recover",
          paidConfirmationMessage:
            "Ciao Zen Spa! Ho completato il pagamento per il Massaggio rilassante (COP 100.000). Invio lo screenshot della ricevuta per verificare la prenotazione. — Fly & Recover",
        },
        sports: {
          name: "Massaggio sportivo",
          description:
            "Un massaggio mirato sulle zone che lavorano di più durante le giornate di volo. Dicci dove avverti maggiore tensione muscolare per personalizzare la seduta.",
          primaryCta: "Prenota su WhatsApp",
          imageAlt: "Massaggio sportivo manuale su spalle e schiena presso Zen Spa",
          whatsappMessage:
            "Ciao Zen Spa! Vorrei prenotare un Massaggio sportivo da COP 130.000. Quali orari avete disponibili? — Fly & Recover",
          paidConfirmationMessage:
            "Ciao Zen Spa! Ho completato il pagamento per il Massaggio sportivo (COP 130.000). Invio lo screenshot della ricevuta per verificare la prenotazione. — Fly & Recover",
        },
        therapeutic: {
          name: "Massaggio terapeutico",
          description:
            "Una seduta personalizzata per fastidi specifici. Una valutazione preliminare ci aiuta a capire se questo trattamento è adatto a te.",
          badge: "Valutazione preliminare richiesta",
          primaryCta: "Richiedi valutazione",
          imageAlt: "Operatrice di Zen Spa durante un trattamento personalizzato a San Esteban",
          whatsappMessage:
            "Ciao Zen Spa! Mi interessa il Massaggio terapeutico da COP 150.000. Vorrei richiedere una valutazione preliminare prima di prenotare. — Fly & Recover",
          paidConfirmationMessage:
            "Ciao Zen Spa! Dopo la valutazione preliminare ho completato il pagamento per il Massaggio terapeutico (COP 150.000). Invio la ricevuta per verifica. — Fly & Recover",
        },
        facial: {
          name: "Idratazione viso",
          description:
            "Una seduta rinfrescante di idratazione viso dopo lunghe giornate al sole e al vento. Una cura extra per la tua pelle durante la stagione di volo.",
          primaryCta: "Prenota su WhatsApp",
          imageAlt: "Trattamento rinfrescante di idratazione viso a Zen Spa Roldanillo",
          whatsappMessage:
            "Ciao Zen Spa! Vorrei prenotare una seduta di Idratazione viso da COP 55.000. Quali orari avete disponibili? — Fly & Recover",
          paidConfirmationMessage:
            "Ciao Zen Spa! Ho completato il pagamento per l'Idratazione viso (COP 55.000). Invio lo screenshot della ricevuta per verificare la prenotazione. — Fly & Recover",
        },
        combo: {
          name: "Massaggio rilassante + idratazione viso",
          description:
            "Rilassati con un massaggio distensivo e concludi con una seduta di idratazione viso dopo una giornata tra sole, vento e cielo aperto.",
          badge: "Speciale piloti",
          primaryCta: "Prenota su WhatsApp",
          imageAlt: "Massaggio rilassante completo alla schiena presso Zen Spa Roldanillo",
          secondaryImageAlt: "Trattamento di idratazione viso post-volo a Zen Spa",
          whatsappMessage:
            "Ciao Zen Spa! Vorrei prenotare l'esperienza Massaggio rilassante + idratazione viso a COP 150.000. Che orari avete disponibili? — Fly & Recover",
          paidConfirmationMessage:
            "Ciao Zen Spa! Ho completato il pagamento per Massaggio rilassante + idratazione viso (COP 150.000). Invio la ricevuta per verificare la prenotazione. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "FLUSSO SEMPLICE",
      title: "Come prenotare",
      steps: [
        { number: "01", title: "Scegli il tuo massaggio", description: "Seleziona l'esperienza ideale per la tua giornata di volo." },
        { number: "02", title: "Conferma su WhatsApp", description: "Scrivici direttamente per confermare gli orari disponibili." },
        { number: "03", title: "Paga online o in spa", description: "Dopo la conferma, paga in contanti o carta in spa, oppure online con Bold." },
      ],
      note: "Puoi pagare in contanti in spa oppure usare i nostri link sicuri online dopo aver confermato l'appuntamento.",
    },
    payments: {
      eyebrow: "PAGAMENTI",
      title: "Opzioni di pagamento flessibili",
      subtitle: "Carte internazionali accettate tramite Bold.",
      cardsNote: "Pagamenti con carte di credito e debito elaborati sul checkout ufficiale Bold.",
      issuerNote: "L'autorizzazione finale dipende dalla banca emittente della carta e dal processore di pagamento.",
      cashLabel: "Contanti (COP)",
      cashNote: "Paga in pesos colombiani direttamente in spa.",
      localTransferLabel: "Trasferimenti locali in Colombia",
      localTransferNote: "Le istruzioni Nequi e Bancolombia vengono inviate su WhatsApp su richiesta.",
      localTransferCta: "Richiedi dettagli su WhatsApp",
      localTransferWhatsappMessage:
        "Ciao Zen Spa! Potete inviarmi le istruzioni per Nequi o Bancolombia dopo aver confermato l'orario? — Fly & Recover",
    },
    modal: {
      closeAria: "Chiudi finestra pagamento",
      eyebrow: "PAGAMENTO ONLINE SICURO",
      finalAmountLabel: "Importo finale in COP",
      acceptedCardsLabel: "Carte accettate via Bold",
      standardHeading: "Hai già confermato il tuo appuntamento?",
      standardBody:
        "Conferma data e orario con Zen Spa prima di pagare. Dopo il pagamento, inviaci su WhatsApp uno screenshot della conferma.",
      therapeuticHeading: "Valutazione e appuntamento richiesti",
      therapeuticBody:
        "Il Massaggio terapeutico richiede valutazione preliminare con Zen Spa. Procedi al pagamento solo dopo la valutazione e la conferma dell'orario.",
      therapeuticCheckboxLabel:
        "Confermo che Zen Spa ha già effettuato la valutazione e confermato l'orario.",
      confirmWhatsappCta: "Conferma disponibilità su WhatsApp",
      continuePaymentCta: "Appuntamento confermato — Vai al pagamento",
      continueTherapeuticCta: "Valutazione e orario confermati — Vai al pagamento",
      alreadyPaidHeading: "Hai completato il pagamento su Bold?",
      alreadyPaidBody:
        "Tocca qui sotto per aprire WhatsApp e allega manualmente lo screenshot della ricevuta Bold per la verifica.",
      privacyTip: "Per la tua privacy, condividi solo la ricevuta e nascondi eventuali dati finanziari non necessari.",
      alreadyPaidCta: "Ho già pagato",
      verificationNote:
        "Nota: Aprire il link di pagamento non conferma automaticamente la prenotazione. Zen Spa verifica ogni pagamento in Bold e conferma su WhatsApp.",
    },
    gallery: {
      eyebrow: "SEDE SAN ESTEBAN",
      title: "Dentro Zen Spa",
      subtitle: "Ambienti reali e cura professionale nella nostra nuova sede di San Esteban a Roldanillo.",
      prevAria: "Foto precedente",
      nextAria: "Foto successiva",
      closeLightboxAria: "Chiudi galleria",
      zoomAria: "Ingrandisci foto",
      captions: {
        terapeuta: { alt: "Operatrice Zen Spa durante un massaggio a Roldanillo", caption: "Cura attenta e personalizzata" },
        espalda: { alt: "Massaggio schiena e spalle da Zen Spa", caption: "Sollievo per schiena e spalle" },
        "cabina-individual": { alt: "Cabina individuale privata a Zen Spa San Esteban", caption: "Cabina individuale riservata" },
        "cabina-doble": { alt: "Cabina doppia con luce calda a Zen Spa", caption: "Sala doppia accogliente" },
        piedras: { alt: "Massaggio rilassante schiena a Zen Spa", caption: "Relax senza fretta" },
        capilar: { alt: "Massaggio rilassante al cuoio capelluto a Zen Spa", caption: "Calma per testa e collo" },
      },
    },
    location: {
      eyebrow: "NUOVA SEDE",
      title: "Trovaci a Roldanillo",
      addressLabel: "Indirizzo ufficiale attuale",
      accessInstructions:
        "Cerca l'insegna rosa Zen Spa e il cartello rotondo nero. Entra dalla porta bianca sotto l'insegna e sali le scale fino al secondo piano.",
      videoCaption: "Come riconoscere l'ingresso dalla strada",
      videoAria: "Breve video verticale con l'insegna rotonda Zen Spa, la porta bianca e le scale per il secondo piano",
      getDirectionsCta: "Indicazioni stradali",
      askDirectionsCta: "Chiedi indicazioni su WhatsApp",
      whatsappDirectionsMessage:
        "Ciao Zen Spa! Potete mandarmi le indicazioni per la sede di San Esteban a Roldanillo? — Fly & Recover",
      relocationTitle: "Ci siamo trasferiti!",
      relocationBody:
        "Se ci avevi già visitato in Calle 8 vicino al Museo Rayo, dopo il terremoto ci siamo trasferiti nella nostra nuova sede a San Esteban. Ti aspettiamo con piacere!",
      mapTitle: "Mappa di Zen Spa Bienestar a Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "UTILE DA SAPERE",
      title: "Domande frequenti",
      subtitle: "Le domande più comuni dei piloti in visita a Roldanillo.",
      items: [
        { id: "advance", question: "Devo prenotare in anticipo?", answer: "Sì, consigliamo di scriverci prima su WhatsApp per confermare la disponibilità prima di venire o pagare online." },
        { id: "after-flying", question: "Posso prenotare un massaggio dopo il volo?", answer: "Sì. Inviaci un messaggio su WhatsApp con il giorno e l'orario desiderato per verificare la disponibilità." },
        { id: "international-card", question: "Posso pagare con carta internazionale?", answer: "Sì, le carte internazionali compatibili (Visa, Mastercard, American Express e Diners Club) sono accettate tramite Bold. L'autorizzazione dipende dalla banca emittente." },
        { id: "cash", question: "Posso pagare in contanti?", answer: "Sì, puoi pagare in contanti in pesos colombiani (COP) direttamente in spa." },
        { id: "pay-in-advance", question: "Posso pagare in anticipo?", answer: "Sì. Dopo la conferma dell'orario su WhatsApp puoi pagare dal link Bold del servizio scelto e inviarci la ricevuta." },
        { id: "confirm-booking", question: "Come confermo la prenotazione?", answer: "La prenotazione è confermata quando il nostro team ti conferma data e ora su WhatsApp. Se paghi con Bold, invia la ricevuta per verifica." },
        { id: "which-massage", question: "Quale massaggio scegliere?", answer: "Rilassante per staccare dolcemente, Sportivo per le aree più sollecitate in volo, Idratazione viso per sole e vento, oppure lo Speciale piloti. Per fastidi specifici richiedi una valutazione per il Massaggio terapeutico." },
        { id: "more-than-one", question: "Posso prenotare per più persone?", answer: "Sì, verifichiamo volentieri la disponibilità per due o più piloti: scrivici su WhatsApp indicando quante persone siete." },
        { id: "where-located", question: "Dove si trova Zen Spa?", answer: "Carrera 15 B # 6-59, Urbanización San Esteban, secondo piano, Roldanillo, Valle del Cauca, Colombia. Cerca l'insegna rotonda Zen Spa e sali dalla porta bianca." },
        { id: "rayo-museum", question: "Siete ancora vicino al Museo Rayo?", answer: "No, dopo il terremoto ci siamo trasferiti da Calle 8 alla nuova sede di Urbanización San Esteban. Usa 'Indicazioni stradali' per il pin aggiornato." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Pronto per un altro giorno in cielo?",
      primaryCta: "Prenota il tuo massaggio",
      secondaryCta: "Vedi opzioni di pagamento",
      imageAlt: "Pilota di parapendio al tramonto sulle montagne di Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Sito principale Zen Spa",
      privacyLink: "Privacy Policy",
      instagramAria: "Zen Spa su Instagram",
      whatsappAria: "Contatta Zen Spa su WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Da COP 100.000",
      bookCta: "Prenota su WhatsApp",
    },
  },

  pt: {
    meta: {
      title: "Massagem para pilotos de parapente em Roldanillo | Zen Spa",
      description:
        "Massagens relaxantes, esportivas e terapêuticas para pilotos de parapente em Roldanillo, Colômbia. Reserve pelo WhatsApp e pague online ou no spa.",
    },
    nav: {
      services: "Massagens",
      gallery: "O spa",
      location: "Localização",
      faq: "Dúvidas",
      book: "Reservar",
      languageLabel: "Selecionar idioma",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLÔMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Massagem & Recuperação",
      h1Line2: "para pilotos de parapente",
      subheadline:
        "Depois de horas no ar, dê uma pausa ao seu corpo. Encontre sua massagem pós-voo em Roldanillo.",
      primaryCta: "Reservar no WhatsApp",
      secondaryCta: "Ver massagens",
      microcopy: "A partir de COP 100.000 por massagem",
      scrollLabel: "Explorar",
      imageAlt: "Piloto de parapente voando ao pôr do sol sobre as montanhas e o vale verde de Roldanillo, Colômbia",
      whatsappGeneralMessage:
        "Olá Zen Spa! Sou piloto de parapente em Roldanillo e gostaria de agendar uma massagem. Quais horários vocês têm disponíveis? — Fly & Recover",
    },
    connection: {
      eyebrow: "CUIDADO PÓS-VOO",
      title: "Voo longo hoje?",
      body: "Horas na selete, caminhadas com o equipamento e dias ao sol pedem uma pausa. Reserve um tempo para seus ombros, costas, pernas e pele antes do próximo dia de voo.",
      imageAlt: "Sessão de massagem nas costas em sala tranquila no Zen Spa em Roldanillo",
      areas: {
        neck: "Pescoço e ombros",
        back: "Alívio nas costas",
        legs: "Pernas cansadas",
        facial: "Hidratação facial",
      },
    },
    servicesSection: {
      eyebrow: "MENU PÓS-VOO",
      title: "Escolha sua experiência pós-voo",
      subtitle: "Valores finais em pesos colombianos (COP). Confirme seu horário no WhatsApp e pague online ou no spa.",
      finalPriceNote: "Preço final · Sem taxas extras de cartão",
      currencyLabel: "Moeda de referência",
      approxDisclaimer: "Apenas referência aproximada. A cobrança final é sempre processada em COP.",
      payByCardCta: "Pagar com cartão",
      separatePriceLabel: "Separadamente:",
      saveLabel: "Economize",
      assessmentNotice: "Requer avaliação e confirmação prévia do Zen Spa antes do pagamento.",
      alreadyPaidBanner: "Já concluiu seu pagamento na Bold?",
      alreadyPaidCta: "Já efetuei o pagamento",
      items: {
        relaxing: {
          name: "Massagem relaxante",
          description:
            "Uma massagem suave de corpo inteiro para desacelerar após um longo dia no ar. Movimentos lentos e ambiente sereno para descansar de verdade.",
          primaryCta: "Reservar no WhatsApp",
          imageAlt: "Massagem relaxante nas costas em sala tranquila do Zen Spa",
          whatsappMessage:
            "Olá Zen Spa! Gostaria de agendar uma Massagem relaxante por COP 100.000. Quais horários estão disponíveis? — Fly & Recover",
          paidConfirmationMessage:
            "Olá Zen Spa! Concluí o pagamento da Massagem relaxante (COP 100.000). Vou enviar o comprovante para verificar minha reserva. — Fly & Recover",
        },
        sports: {
          name: "Massagem esportiva",
          description:
            "Uma massagem focada nas regiões que mais trabalham durante os dias de voo. Conte-nos onde sente mais tensão muscular para adaptarmos a sessão.",
          primaryCta: "Reservar no WhatsApp",
          imageAlt: "Massagem esportiva manual focada em ombros e costas no Zen Spa",
          whatsappMessage:
            "Olá Zen Spa! Gostaria de agendar uma Massagem esportiva por COP 130.000. Quais horários estão disponíveis? — Fly & Recover",
          paidConfirmationMessage:
            "Olá Zen Spa! Concluí o pagamento da Massagem esportiva (COP 130.000). Estou enviando o comprovante para verificar minha reserva. — Fly & Recover",
        },
        therapeutic: {
          name: "Massagem terapêutica",
          description:
            "Uma sessão personalizada para desconfortos específicos. Uma avaliação prévia nos ajuda a definir se esta massagem é a ideal para você.",
          badge: "Avaliação prévia obrigatória",
          primaryCta: "Solicitar avaliação",
          imageAlt: "Terapeuta realizando atendimento personalizado no Zen Spa San Esteban",
          whatsappMessage:
            "Olá Zen Spa! Tenho interesse na Massagem terapêutica de COP 150.000. Gostaria de solicitar uma avaliação prévia antes de reservar. — Fly & Recover",
          paidConfirmationMessage:
            "Olá Zen Spa! Após nossa avaliação prévia, concluí o pagamento da Massagem terapêutica (COP 150.000). Envio o comprovante para verificação. — Fly & Recover",
        },
        facial: {
          name: "Hidratação facial",
          description:
            "Uma sessão refrescante de hidratação facial após longos dias expostos ao sol e ao vento. Um cuidado extra para sua pele durante a temporada.",
          primaryCta: "Reservar no WhatsApp",
          imageAlt: "Sessão refrescante de hidratação facial no Zen Spa em Roldanillo",
          whatsappMessage:
            "Olá Zen Spa! Gostaria de agendar uma Hidratação facial por COP 55.000. Quais horários estão disponíveis? — Fly & Recover",
          paidConfirmationMessage:
            "Olá Zen Spa! Concluí o pagamento da Hidratação facial (COP 55.000). Estou enviando o comprovante para verificar minha reserva. — Fly & Recover",
        },
        combo: {
          name: "Massagem relaxante + hidratação facial",
          description:
            "Relaxe com uma massagem corporal e finalize com uma hidratação facial após um dia intenso de sol, vento e céu aberto.",
          badge: "Especial para pilotos",
          primaryCta: "Reservar no WhatsApp",
          imageAlt: "Massagem relaxante nas costas no Zen Spa Roldanillo",
          secondaryImageAlt: "Hidratação facial pós-voo no Zen Spa",
          whatsappMessage:
            "Olá Zen Spa! Gostaria de agendar a experiência Massagem relaxante + hidratação facial por COP 150.000. Quais horários estão disponíveis? — Fly & Recover",
          paidConfirmationMessage:
            "Olá Zen Spa! Concluí o pagamento de Massagem relaxante + hidratação facial (COP 150.000). Envio o comprovante para verificar minha reserva. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "FLUXO SIMPLES",
      title: "Como reservar",
      steps: [
        { number: "01", title: "Escolha sua massagem", description: "Selecione a experiência que melhor combina com o seu dia." },
        { number: "02", title: "Confirme no WhatsApp", description: "Fale conosco diretamente para confirmar data e horário." },
        { number: "03", title: "Pague online ou no spa", description: "Com o horário confirmado, pague em dinheiro ou cartão no spa, ou online pela Bold." },
      ],
      note: "Você pode pagar em dinheiro no spa ou usar nossos links seguros de pagamento online após confirmar o horário.",
    },
    payments: {
      eyebrow: "PAGAMENTOS",
      title: "Opções flexíveis de pagamento",
      subtitle: "Cartões internacionais aceitos via Bold.",
      cardsNote: "Cartões de crédito e débito processados no checkout oficial da Bold.",
      issuerNote: "A autorização final depende do banco emissor do cartão e do processador de pagamentos.",
      cashLabel: "Dinheiro (COP)",
      cashNote: "Pague em pesos colombianos diretamente no spa.",
      localTransferLabel: "Transferências locais na Colômbia",
      localTransferNote: "Os dados para Nequi e Bancolombia são informados pelo WhatsApp sob solicitação.",
      localTransferCta: "Solicitar dados no WhatsApp",
      localTransferWhatsappMessage:
        "Olá Zen Spa! Podem enviar as instruções de Nequi ou Bancolombia após confirmarmos meu horário? — Fly & Recover",
    },
    modal: {
      closeAria: "Fechar janela de pagamento",
      eyebrow: "PAGAMENTO ONLINE SEGURO",
      finalAmountLabel: "Valor final em COP",
      acceptedCardsLabel: "Cartões aceitos via Bold",
      standardHeading: "Você já confirmou seu horário?",
      standardBody:
        "Confirme a data e o horário com o Zen Spa antes de pagar. Após o pagamento, envie o print do comprovante no WhatsApp.",
      therapeuticHeading: "Avaliação prévia e horário obrigatórios",
      therapeuticBody:
        "A Massagem terapêutica exige avaliação prévia com o Zen Spa. Só prossiga para o pagamento após a avaliação e a confirmação do horário.",
      therapeuticCheckboxLabel:
        "Confirmo que o Zen Spa já realizou minha avaliação prévia e confirmou o horário.",
      confirmWhatsappCta: "Confirmar disponibilidade no WhatsApp",
      continuePaymentCta: "Horário confirmado — Ir para o pagamento",
      continueTherapeuticCta: "Avaliação e horário confirmados — Ir ao pagamento",
      alreadyPaidHeading: "Já concluiu o pagamento na Bold?",
      alreadyPaidBody:
        "Toque abaixo para abrir o WhatsApp e anexe manualmente a captura de tela do comprovante Bold para verificação.",
      privacyTip: "Para sua privacidade, compartilhe apenas o comprovante e oculte dados financeiros desnecessários.",
      alreadyPaidCta: "Já efetuei o pagamento",
      verificationNote:
        "Importante: Abrir o link de pagamento não confirma a reserva automaticamente. O Zen Spa verifica cada transação na Bold e confirma no WhatsApp.",
    },
    gallery: {
      eyebrow: "UNIDADE SAN ESTEBAN",
      title: "Por dentro do Zen Spa",
      subtitle: "Espaços reais e cuidado dedicado na nossa nova unidade em San Esteban, Roldanillo.",
      prevAria: "Foto anterior",
      nextAria: "Próxima foto",
      closeLightboxAria: "Fechar galeria",
      zoomAria: "Ampliar foto",
      captions: {
        terapeuta: { alt: "Terapeuta do Zen Spa realizando massagem em Roldanillo", caption: "Atendimento atencioso" },
        espalda: { alt: "Massagem nas costas e ombros no Zen Spa", caption: "Alívio para costas e ombros" },
        "cabina-individual": { alt: "Cabine individual privada no Zen Spa San Esteban", caption: "Cabine individual privativa" },
        "cabina-doble": { alt: "Cabine dupla com luz acolhedora no Zen Spa", caption: "Sala dupla acolhedora" },
        piedras: { alt: "Massagem relaxante nas costas no Zen Spa", caption: "Descanso sem pressa" },
        capilar: { alt: "Massagem capilar relaxante no Zen Spa", caption: "Calma para cabeça e pescoço" },
      },
    },
    location: {
      eyebrow: "NOVA LOCALIZAÇÃO",
      title: "Encontre-nos em Roldanillo",
      addressLabel: "Endereço oficial atual",
      accessInstructions:
        "Procure a placa rosa do Zen Spa e o letreiro redondo preto. Entre pela porta branca logo abaixo da placa e suba as escadas até o segundo andar.",
      videoCaption: "Como identificar a entrada na rua",
      videoAria: "Vídeo vertical mostrando a placa redonda do Zen Spa, a porta branca e as escadas para o segundo andar",
      getDirectionsCta: "Como chegar",
      askDirectionsCta: "Pedir indicações no WhatsApp",
      whatsappDirectionsMessage:
        "Olá Zen Spa! Podem enviar as indicações para chegar à unidade de San Esteban em Roldanillo? — Fly & Recover",
      relocationTitle: "Mudamos de endereço!",
      relocationBody:
        "Se você já nos visitou antes na Calle 8, perto do Museo Rayo, informamos que nos mudamos para San Esteban após o terremoto. Será um prazer receber você novamente no novo espaço.",
      mapTitle: "Mapa do Zen Spa Bienestar em Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "INFORMAÇÕES ÚTEIS",
      title: "Perguntas frequentes",
      subtitle: "Tudo o que pilotos visitantes costumam perguntar antes de agendar.",
      items: [
        { id: "advance", question: "Preciso agendar com antecedência?", answer: "Sim, recomendamos falar conosco pelo WhatsApp antes de vir ou pagar online para confirmar os horários disponíveis." },
        { id: "after-flying", question: "Posso agendar uma massagem depois de voar?", answer: "Sim. Envie uma mensagem no WhatsApp com o dia e horário desejados e verificaremos a disponibilidade." },
        { id: "international-card", question: "Posso pagar com cartão internacional?", answer: "Sim, cartões internacionais compatíveis (Visa, Mastercard, American Express e Diners Club) são aceitos via Bold. A aprovação depende do emissor do cartão." },
        { id: "cash", question: "Posso pagar em dinheiro?", answer: "Sim, você pode pagar em dinheiro em pesos colombianos (COP) diretamente no spa." },
        { id: "pay-in-advance", question: "Posso pagar antecipadamente?", answer: "Sim. Após confirmar seu horário no WhatsApp, utilize o link da Bold do serviço escolhido e envie o comprovante." },
        { id: "confirm-booking", question: "Como confirmo minha reserva?", answer: "A reserva é confirmada quando nossa equipe confirma a data e o horário pelo WhatsApp. Em pagamentos via Bold, envie o comprovante para conferência." },
        { id: "which-massage", question: "Qual massagem devo escolher?", answer: "Relaxante para desacelerar, Esportiva para focar nas áreas mais exigidas no voo, Hidratação facial para sol e vento, ou o combo Especial para pilotos. Para desconfortos pontuais, solicite avaliação para a Massagem terapêutica." },
        { id: "more-than-one", question: "Posso agendar para mais de uma pessoa?", answer: "Sim, verificamos a disponibilidade para dois ou mais pilotos. Chame no WhatsApp informando quantas pessoas são." },
        { id: "where-located", question: "Onde fica o Zen Spa?", answer: "Carrera 15 B # 6-59, Urbanización San Esteban, segundo andar, Roldanillo, Valle del Cauca, Colômbia. Procure a placa redonda, entre pela porta branca e suba as escadas." },
        { id: "rayo-museum", question: "Vocês ainda ficam perto do Museo Rayo?", answer: "Não — após o terremoto nos mudamos da Calle 8 para nossa nova sede em Urbanización San Esteban. Use 'Como chegar' para o pin atualizado." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Pronto para mais um dia no céu?",
      primaryCta: "Agende sua massagem",
      secondaryCta: "Ver opções de pagamento",
      imageAlt: "Piloto de parapente voando ao pôr do sol sobre as montanhas de Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colômbia",
      mainSiteLink: "Site principal Zen Spa",
      privacyLink: "Política de Privacidade",
      instagramAria: "Zen Spa no Instagram",
      whatsappAria: "Falar com o Zen Spa no WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "A partir de COP 100.000",
      bookCta: "Reservar no WhatsApp",
    },
  },

  pl: {
    meta: {
      title: "Masaż dla pilotów paralotni w Roldanillo | Zen Spa",
      description:
        "Masaże relaksacyjne, sportowe i terapeutyczne dla pilotów paralotni w Roldanillo w Kolumbii. Rezerwacja przez WhatsApp, płatność online lub na miejscu.",
    },
    nav: {
      services: "Masaże",
      gallery: "Wnętrza",
      location: "Lokalizacja",
      faq: "FAQ",
      book: "Rezerwuj",
      languageLabel: "Wybierz język",
      openMenu: "Otwórz menu",
      closeMenu: "Zamknij menu",
    },
    hero: {
      eyebrow: "ROLDANILLO · KOLUMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Masaż i Regeneracja",
      h1Line2: "dla pilotów paralotni",
      subheadline:
        "Po godzinach w powietrzu daj swojemu ciału chwilę wytchnienia. Zarezerwuj masaż po locie w Roldanillo.",
      primaryCta: "Rezerwuj na WhatsApp",
      secondaryCta: "Zobacz masaże",
      microcopy: "Od COP 100 000 za masaż",
      scrollLabel: "Przewiń",
      imageAlt: "Pilot paralotni lecący o zachodzie słońca nad górami i doliną Roldanillo w Kolumbii",
      whatsappGeneralMessage:
        "Cześć Zen Spa! Jestem pilotem paralotni w Roldanillo i chciałbym zarezerwować masaż. Jakie terminy są dostępne? — Fly & Recover",
    },
    connection: {
      eyebrow: "PO LOCIE",
      title: "Długi lot dzisiaj?",
      body: "Godziny w uprzęży, marsze ze sprzętem i dni na słońcu sprawiają, że ciało zasługuje na przerwę. Zadbaj o barki, plecy, nogi i skórę przed kolejnym dniem latania.",
      imageAlt: "Sesja masażu pleców w spokojnym gabinecie Zen Spa w Roldanillo",
      areas: {
        neck: "Szyja i barki",
        back: "Rozluźnienie pleców",
        legs: "Zmęczone nogi",
        facial: "Nawilżenie twarzy",
      },
    },
    servicesSection: {
      eyebrow: "OFERTA PO LOCIE",
      title: "Wybierz doświadczenie po locie",
      subtitle: "Ostateczne ceny w peso kolumbijskich (COP). Potwierdź termin na WhatsApp i zapłać online lub w spa.",
      finalPriceNote: "Cena końcowa · Bez dodatkowych opłat za kartę",
      currencyLabel: "Waluta podglądowa",
      approxDisclaimer: "Wartość orientacyjna. Ostateczna płatność zawsze odbywa się w COP.",
      payByCardCta: "Zapłać kartą",
      separatePriceLabel: "Osobno:",
      saveLabel: "Oszczędzasz",
      assessmentNotice: "Wymaga wcześniejszej konsultacji i potwierdzenia przez Zen Spa przed płatnością.",
      alreadyPaidBanner: "Płatność w Bold już opłacona?",
      alreadyPaidCta: "Już zapłaciłem",
      items: {
        relaxing: {
          name: "Masaż relaksacyjny",
          description:
            "Łagodny masaż całego ciała na wyciszenie po długim dniu w powietrzu. Spokojne ruchy i cicha atmosfera pomagają zwolnić tempo.",
          primaryCta: "Rezerwuj na WhatsApp",
          imageAlt: "Relaksacyjny masaż pleców w cichym gabinecie Zen Spa",
          whatsappMessage:
            "Cześć Zen Spa! Chcę zarezerwować Masaż relaksacyjny (Relaxing Massage) za COP 100 000. Jakie godziny są wolne? — Fly & Recover",
          paidConfirmationMessage:
            "Cześć Zen Spa! Opłaciłem Masaż relaksacyjny (COP 100 000). Wysyłam zrzut ekranu potwierdzenia do weryfikacji rezerwacji. — Fly & Recover",
        },
        sports: {
          name: "Masaż sportowy",
          description:
            "Skoncentrowany masaż partii pracujących najciężej podczas latania. Powiedz nam, gdzie czujesz największe napięcie, abyśmy dopasowali sesję.",
          primaryCta: "Rezerwuj na WhatsApp",
          imageAlt: "Manualny masaż sportowy barków i pleców w Zen Spa",
          whatsappMessage:
            "Cześć Zen Spa! Chcę zarezerwować Masaż sportowy (Sports Massage) za COP 130 000. Jakie terminy są dostępne? — Fly & Recover",
          paidConfirmationMessage:
            "Cześć Zen Spa! Opłaciłem Masaż sportowy (COP 130 000). Wysyłam zrzut ekranu potwierdzenia do weryfikacji rezerwacji. — Fly & Recover",
        },
        therapeutic: {
          name: "Masaż terapeutyczny",
          description:
            "Indywidualna sesja przy konkretnych dolegliwościach. Wstępna konsultacja pomaga określić, czy ten masaż będzie odpowiedni.",
          badge: "Wymagana wstępna konsultacja",
          primaryCta: "Poproś o konsultację",
          imageAlt: "Terapeutka podczas indywidualnej sesji w Zen Spa San Esteban",
          whatsappMessage:
            "Cześć Zen Spa! Interesuje mnie Masaż terapeutyczny (COP 150 000). Chciałbym poprosić o wstępną konsultację przed rezerwacją. — Fly & Recover",
          paidConfirmationMessage:
            "Cześć Zen Spa! Po wstępnej konsultacji opłaciłem Masaż terapeutyczny (COP 150 000). Wysyłam zrzut potwierdzenia do weryfikacji. — Fly & Recover",
        },
        facial: {
          name: "Nawilżenie twarzy",
          description:
            "Odświeżający zabieg nawilżający po dniach spędzonych na słońcu i wietrze. Dodatkowa troska o skórę w trakcie sezonu lotniczego.",
          primaryCta: "Rezerwuj na WhatsApp",
          imageAlt: "Odświeżający zabieg nawilżenia twarzy w Zen Spa w Roldanillo",
          whatsappMessage:
            "Cześć Zen Spa! Chcę zarezerwować Nawilżenie twarzy (Facial Hydration) za COP 55 000. Jakie terminy są wolne? — Fly & Recover",
          paidConfirmationMessage:
            "Cześć Zen Spa! Opłaciłem Nawilżenie twarzy (COP 55 000). Wysyłam zrzut potwierdzenia do weryfikacji rezerwacji. — Fly & Recover",
        },
        combo: {
          name: "Masaż relaksacyjny + nawilżenie twarzy",
          description:
            "Odpręż się podczas masażu relaksacyjnego i zakończ sesję nawilżeniem twarzy po dniu na słońcu, wietrze i świeżym powietrzu.",
          badge: "Oferta dla pilotów",
          primaryCta: "Rezerwuj na WhatsApp",
          imageAlt: "Relaksacyjny masaż pleców w Zen Spa Roldanillo",
          secondaryImageAlt: "Zabieg nawilżenia twarzy po locie w Zen Spa",
          whatsappMessage:
            "Cześć Zen Spa! Chcę zarezerwować pakiet Masaż relaksacyjny + nawilżenie twarzy za COP 150 000. Jakie godziny są dostępne? — Fly & Recover",
          paidConfirmationMessage:
            "Cześć Zen Spa! Opłaciłem pakiet Masaż relaksacyjny + nawilżenie twarzy (COP 150 000). Wysyłam potwierdzenie płatności do weryfikacji. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "PROSTA REZERWACJA",
      title: "Jak zarezerwować",
      steps: [
        { number: "01", title: "Wybierz masaż", description: "Wybierz zabieg najlepiej dopasowany do Twojego dnia." },
        { number: "02", title: "Potwierdź na WhatsApp", description: "Napisz do nas bezpośrednio, aby potwierdzić wolny termin." },
        { number: "03", title: "Zapłać online lub w spa", description: "Po potwierdzeniu zapłać gotówką lub kartą na miejscu albo online przez Bold." },
      ],
      note: "Możesz zapłacić gotówką w spa lub skorzystać z naszych bezpiecznych linków płatniczych po potwierdzeniu terminu.",
    },
    payments: {
      eyebrow: "PŁATNOŚCI",
      title: "Elastyczne formy płatności",
      subtitle: "Karty międzynarodowe akceptowane przez Bold.",
      cardsNote: "Karty kredytowe i debetowe obsługiwane wyłącznie przez oficjalny checkout Bold.",
      issuerNote: "Ostateczna autoryzacja zależy od banku wydającego kartę oraz operatora płatności.",
      cashLabel: "Gotówka (COP)",
      cashNote: "Płatność w peso kolumbijskich bezpośrednio w spa.",
      localTransferLabel: "Przelewy lokalne w Kolumbii",
      localTransferNote: "Instrukcje dla Nequi i Bancolombia udostępniamy na WhatsApp po zapytaniu.",
      localTransferCta: "Poproś o dane na WhatsApp",
      localTransferWhatsappMessage:
        "Cześć Zen Spa! Czy możecie wysłać dane do płatności Nequi lub Bancolombia po potwierdzeniu terminu? — Fly & Recover",
    },
    modal: {
      closeAria: "Zamknij okno płatności",
      eyebrow: "BEZPIECZNA PŁATNOŚĆ ONLINE",
      finalAmountLabel: "Kwota końcowa w COP",
      acceptedCardsLabel: "Akceptowane karty w Bold",
      standardHeading: "Czy potwierdziłeś już termin wizyty?",
      standardBody:
        "Przed płatnością potwierdź preferowany dzień i godzinę z Zen Spa. Po opłaceniu wyślij nam zrzut ekranu potwierdzenia na WhatsApp.",
      therapeuticHeading: "Wymagana wcześniejsza konsultacja i termin",
      therapeuticBody:
        "Masaż terapeutyczny wymaga wstępnej konsultacji z Zen Spa. Przejdź do płatności dopiero po konsultacji i potwierdzeniu godziny.",
      therapeuticCheckboxLabel:
        "Potwierdzam, że Zen Spa przeprowadziło konsultację i potwierdziło mój termin.",
      confirmWhatsappCta: "Potwierdź dostępność na WhatsApp",
      continuePaymentCta: "Termin potwierdzony — Przejdź do płatności",
      continueTherapeuticCta: "Konsultacja i termin potwierdzone — Zapłać",
      alreadyPaidHeading: "Płatność w Bold zakończona?",
      alreadyPaidBody:
        "Kliknij poniżej, aby otworzyć WhatsApp i ręcznie załącz zrzut ekranu potwierdzenia płatności Bold do weryfikacji.",
      privacyTip: "Dla swojej prywatności udostępnij wyłącznie potwierdzenie płatności i ukryj zbędne dane finansowe.",
      alreadyPaidCta: "Już zapłaciłem",
      verificationNote:
        "Uwaga: Otwarcie linku nie potwierdza wizyty automatycznie. Zen Spa weryfikuje każdą płatność bezpośrednio w Bold i potwierdza ją na WhatsApp.",
    },
    gallery: {
      eyebrow: "LOKALIZACJA SAN ESTEBAN",
      title: "Wewnątrz Zen Spa",
      subtitle: "Prawdziwe wnętrza i profesjonalna opieka w naszej nowej siedzibie w San Esteban w Roldanillo.",
      prevAria: "Poprzednie zdjęcie",
      nextAria: "Następne zdjęcie",
      closeLightboxAria: "Zamknij podgląd zdjęcia",
      zoomAria: "Powiększ zdjęcie",
      captions: {
        terapeuta: { alt: "Terapeutka Zen Spa podczas masażu w Roldanillo", caption: "Uważna, indywidualna opieka" },
        espalda: { alt: "Masaż pleców i barków w Zen Spa", caption: "Ulga dla pleców i barków" },
        "cabina-individual": { alt: "Prywatny gabinet jednoosobowy w Zen Spa San Esteban", caption: "Prywatny gabinet" },
        "cabina-doble": { alt: "Gabinet dwuosobowy z ciepłym światłem w Zen Spa", caption: "Przytulny gabinet dla dwojga" },
        piedras: { alt: "Relaksacyjny masaż pleców w Zen Spa", caption: "Spokojny wypoczynek" },
        capilar: { alt: "Relaksujący masaż głowy w Zen Spa", caption: "Wyciszenie głowy i karku" },
      },
    },
    location: {
      eyebrow: "NOWA LOKALIZACJA",
      title: "Znajdź nas w Roldanillo",
      addressLabel: "Aktualny oficjalny adres",
      accessInstructions:
        "Szukaj różowego szyldu Zen Spa oraz okrągłego czarnego znaku. Wejdź przez białe drzwi pod szyldem i wejdź schodami na drugie piętro.",
      videoCaption: "Jak rozpoznać wejście od ulicy",
      videoAria: "Pionowe wideo pokazujące okrągły szyld Zen Spa, białe drzwi i schody na drugie piętro",
      getDirectionsCta: "Wyznacz trasę",
      askDirectionsCta: "Zapytaj o dojazd na WhatsApp",
      whatsappDirectionsMessage:
        "Cześć Zen Spa! Czy możecie przesłać wskazówki dojazdu do nowej siedziby w San Esteban w Roldanillo? — Fly & Recover",
      relocationTitle: "Przenieśliśmy się!",
      relocationBody:
        "Jeśli odwiedzałeś nas wcześniej przy Calle 8 obok Museo Rayo, po trzęsieniu ziemi przenieśliśmy się do nowej lokalizacji w San Esteban. Zapraszamy serdecznie!",
      mapTitle: "Mapa lokalizacji Zen Spa Bienestar w Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "WARTO WIEDZIEĆ",
      title: "Najczęstsze pytania",
      subtitle: "Odpowiedzi na pytania, które piloci zadają przed rezerwacją.",
      items: [
        { id: "advance", question: "Czy muszę rezerwować z wyprzedzeniem?", answer: "Tak, najlepiej najpierw napisać na WhatsApp, aby potwierdzić dostępność przed wizytą lub płatnością online." },
        { id: "after-flying", question: "Czy mogę umówić masaż po lataniu?", answer: "Tak. Napisz do nas na WhatsApp, podając preferowany dzień i godzinę, a sprawdzimy wolne terminy." },
        { id: "international-card", question: "Czy mogę zapłacić kartą międzynarodową?", answer: "Tak, kompatybilne karty międzynarodowe (Visa, Mastercard, American Express i Diners Club) są akceptowane przez Bold. Autoryzacja zależy od banku wydającego kartę." },
        { id: "cash", question: "Czy mogę zapłacić gotówką?", answer: "Tak, przyjmujemy gotówkę w peso kolumbijskich (COP) bezpośrednio w spa." },
        { id: "pay-in-advance", question: "Czy mogę zapłacić z góry?", answer: "Tak. Po potwierdzeniu terminu na WhatsApp możesz zapłacić linkiem Bold i wysłać zrzut potwierdzenia." },
        { id: "confirm-booking", question: "Jak potwierdzić rezerwację?", answer: "Rezerwacja jest potwierdzona, gdy nasz zespół potwierdzi datę i godzinę na WhatsApp. Przy płatności Bold wyślij zrzut do weryfikacji." },
        { id: "which-massage", question: "Który masaż wybrać?", answer: "Masaż relaksacyjny na wyciszenie, Masaż sportowy na najbardziej obciążone mięśnie, Nawilżenie twarzy po słońcu i wietrze lub pakiet dla pilotów. Przy konkretnych dolegliwościach poproś o konsultację przed Masażem terapeutycznym." },
        { id: "more-than-one", question: "Czy mogę zarezerwować dla więcej niż jednej osoby?", answer: "Tak, sprawdzimy dostępność dla dwóch lub więcej osób. Napisz na WhatsApp, ile osób planuje wizytę." },
        { id: "where-located", question: "Gdzie znajduje się Zen Spa?", answer: "Carrera 15 B # 6-59, Urbanización San Esteban, drugie piętro, Roldanillo, Valle del Cauca, Kolumbia. Okrągły szyld Zen Spa, białe drzwi, schody na górę." },
        { id: "rayo-museum", question: "Czy nadal jesteście obok Museo Rayo?", answer: "Nie — po trzęsieniu ziemi przenieśliśmy się z Calle 8 do Urbanización San Esteban. Kliknij 'Wyznacz trasę', aby otworzyć aktualną pinezkę." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Gotowy na kolejny dzień w powietrzu?",
      primaryCta: "Zarezerwuj masaż",
      secondaryCta: "Zobacz metody płatności",
      imageAlt: "Pilot paralotni o zachodzie słońca nad górami Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Kolumbia",
      mainSiteLink: "Strona główna Zen Spa",
      privacyLink: "Polityka prywatności",
      instagramAria: "Zen Spa na Instagramie",
      whatsappAria: "Kontakt z Zen Spa przez WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Od COP 100 000",
      bookCta: "Rezerwuj na WhatsApp",
    },
  },

  nl: {
    meta: {
      title: "Massage voor paraglidingpiloten in Roldanillo | Zen Spa",
      description:
        "Ontspannings-, sport- en therapeutische massages voor paraglidingpiloten in Roldanillo, Colombia. Boek via WhatsApp en betaal online of in de spa.",
    },
    nav: {
      services: "Massages",
      gallery: "De spa",
      location: "Locatie",
      faq: "FAQ",
      book: "Boeken",
      languageLabel: "Kies taal",
      openMenu: "Menu openen",
      closeMenu: "Menu sluiten",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Massage & Herstel",
      h1Line2: "voor paraglidingpiloten",
      subheadline:
        "Geef je lichaam na uren in de lucht een rustmoment. Boek jouw post-flight massage in Roldanillo.",
      primaryCta: "Boek via WhatsApp",
      secondaryCta: "Bekijk massages",
      microcopy: "Vanaf COP 100.000 per massage",
      scrollLabel: "Scroll",
      imageAlt: "Paraglidingpiloot bij zonsondergang boven de bergen en groene vallei van Roldanillo, Colombia",
      whatsappGeneralMessage:
        "Hoi Zen Spa! Ik ben een paraglidingpiloot in Roldanillo en wil graag een massage boeken. Welke tijden zijn beschikbaar? — Fly & Recover",
    },
    connection: {
      eyebrow: "NA DE VLUCHT",
      title: "Lange vlucht gehad vandaag?",
      body: "Uren in je harnas, lopen met je uitrusting en dagen in de zon maken je klaar voor een pauze. Geef je schouders, rug, benen en huid aandacht voor je volgende vliegdag.",
      imageAlt: "Rugmassage in een rustige behandelkamer bij Zen Spa in Roldanillo",
      areas: {
        neck: "Nek & schouders",
        back: "Rugontspanning",
        legs: "Vermoeide benen",
        facial: "Gezichtshydratatie",
      },
    },
    servicesSection: {
      eyebrow: "POST-FLIGHT MENU",
      title: "Kies jouw ervaring na het vliegen",
      subtitle: "Eindprijzen in Colombiaanse pesos (COP). Bevestig je tijd via WhatsApp en betaal online of in de spa.",
      finalPriceNote: "Eindprijs · Geen extra kaartkosten",
      currencyLabel: "Weergavevaluta",
      approxDisclaimer: "Alleen als indicatie. De uiteindelijke betaling is altijd in COP.",
      payByCardCta: "Betaal met kaart",
      separatePriceLabel: "Los geboekt:",
      saveLabel: "Bespaar",
      assessmentNotice: "Voorafgaande beoordeling en bevestiging door Zen Spa vereist vóór betaling.",
      alreadyPaidBanner: "Al betaald via Bold?",
      alreadyPaidCta: "Ik heb al betaald",
      items: {
        relaxing: {
          name: "Ontspanningsmassage",
          description:
            "Een rustige full-body massage om te ontspannen na een lange dag in de lucht. Langzame bewegingen in een serene omgeving.",
          primaryCta: "Boek via WhatsApp",
          imageAlt: "Ontspannende rugmassage in een rustige ruimte van Zen Spa",
          whatsappMessage:
            "Hoi Zen Spa! Ik wil graag een Ontspanningsmassage (Relaxing Massage) boeken voor COP 100.000. Welke tijden zijn vrij? — Fly & Recover",
          paidConfirmationMessage:
            "Hoi Zen Spa! Ik heb betaald voor de Ontspanningsmassage (COP 100.000) en stuur mijn betalingsbevestiging om mijn boeking te verifiëren. — Fly & Recover",
        },
        sports: {
          name: "Sportmassage",
          description:
            "Een gerichte massage voor de spiergroepen die tijdens het vliegen het hardst werken. Laat ons weten waar je de meeste spanning voelt.",
          primaryCta: "Boek via WhatsApp",
          imageAlt: "Gerichte manuele sportmassage op schouders en rug bij Zen Spa",
          whatsappMessage:
            "Hoi Zen Spa! Ik wil graag een Sportmassage (Sports Massage) boeken voor COP 130.000. Welke tijden zijn beschikbaar? — Fly & Recover",
          paidConfirmationMessage:
            "Hoi Zen Spa! Ik heb betaald voor de Sportmassage (COP 130.000) en stuur mijn betalingsbevestiging om mijn boeking te verifiëren. — Fly & Recover",
        },
        therapeutic: {
          name: "Therapeutische massage",
          description:
            "Een persoonlijke sessie voor specifieke klachten. Met een korte voorafgaande beoordeling bekijken we of deze massage bij je past.",
          badge: "Voorafgaande beoordeling vereist",
          primaryCta: "Vraag beoordeling aan",
          imageAlt: "Therapeute geeft een persoonlijke massage bij Zen Spa San Esteban",
          whatsappMessage:
            "Hoi Zen Spa! Ik ben geïnteresseerd in de Therapeutische massage (COP 150.000) en wil graag eerst een beoordeling aanvragen. — Fly & Recover",
          paidConfirmationMessage:
            "Hoi Zen Spa! Na onze beoordeling heb ik betaald voor de Therapeutische massage (COP 150.000) en stuur mijn betaalbewijs. — Fly & Recover",
        },
        facial: {
          name: "Gezichtshydratatie",
          description:
            "Een verfrissende gezichtshydratatie na lange dagen in de zon en wind. Extra verzorging voor je huid tijdens het vliegseizoen.",
          primaryCta: "Boek via WhatsApp",
          imageAlt: "Verfrissende gezichtshydratatie bij Zen Spa in Roldanillo",
          whatsappMessage:
            "Hoi Zen Spa! Ik wil graag een Gezichtshydratatie (Facial Hydration) boeken voor COP 55.000. Welke tijden zijn beschikbaar? — Fly & Recover",
          paidConfirmationMessage:
            "Hoi Zen Spa! Ik heb betaald voor Gezichtshydratatie (COP 55.000) en stuur mijn betalingsbevestiging. — Fly & Recover",
        },
        combo: {
          name: "Ontspanningsmassage + gezichtshydratatie",
          description:
            "Kom tot rust met een ontspanningsmassage en sluit af met een gezichtshydratatie na een dag in zon, wind en open lucht.",
          badge: "Pilotenspecial",
          primaryCta: "Boek via WhatsApp",
          imageAlt: "Ontspannende rugmassage bij Zen Spa Roldanillo",
          secondaryImageAlt: "Gezichtshydratatie na het vliegen bij Zen Spa",
          whatsappMessage:
            "Hoi Zen Spa! Ik wil graag de combinatie Ontspanningsmassage + gezichtshydratatie boeken voor COP 150.000. Welke tijden zijn vrij? — Fly & Recover",
          paidConfirmationMessage:
            "Hoi Zen Spa! Ik heb betaald voor Ontspanningsmassage + gezichtshydratatie (COP 150.000) en stuur mijn betaalbewijs. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "EENVOUDIG BOEKEN",
      title: "Hoe het werkt",
      steps: [
        { number: "01", title: "Kies je massage", description: "Kies de behandeling die het beste bij jouw dag past." },
        { number: "02", title: "Bevestig via WhatsApp", description: "Stuur een bericht zodat ons team de beschikbare tijden bevestigt." },
        { number: "03", title: "Betaal online of in de spa", description: "Betaal contant of met kaart in de spa, of vooraf via onze Bold-links." },
      ],
      note: "Je kunt contant betalen in de spa of na het bevestigen van je afspraak onze beveiligde betaallinks gebruiken.",
    },
    payments: {
      eyebrow: "BETALEN",
      title: "Flexibele betaalopties",
      subtitle: "Internationale kaarten geaccepteerd via Bold.",
      cardsNote: "Creditcards en betaalpassen worden veilig verwerkt via de officiële Bold-checkout.",
      issuerNote: "De definitieve goedkeuring hangt af van je kaartuitgever en de betaalverwerker.",
      cashLabel: "Contant (COP)",
      cashNote: "Betaal in Colombiaanse pesos direct in de spa.",
      localTransferLabel: "Lokale overschrijvingen in Colombia",
      localTransferNote: "Nequi- en Bancolombia-instructies worden op aanvraag via WhatsApp gedeeld.",
      localTransferCta: "Vraag betaalgegevens via WhatsApp",
      localTransferWhatsappMessage:
        "Hoi Zen Spa! Kunnen jullie de Nequi- of Bancolombia-instructies delen zodra we mijn afspraak bevestigen? — Fly & Recover",
    },
    modal: {
      closeAria: "Betaalvenster sluiten",
      eyebrow: "VEILIG ONLINE BETALEN",
      finalAmountLabel: "Eindbedrag in COP",
      acceptedCardsLabel: "Geaccepteerde kaarten via Bold",
      standardHeading: "Heb je je afspraak al bevestigd?",
      standardBody:
        "Bevestig eerst datum en tijd met Zen Spa voordat je betaalt. Stuur ons na betaling een screenshot van het betaalbewijs via WhatsApp.",
      therapeuticHeading: "Beoordeling en afspraak vooraf vereist",
      therapeuticBody:
        "Voor de Therapeutische massage is vooraf een beoordeling met Zen Spa nodig. Ga pas door naar betalen nadat beoordeling en tijd zijn afgestemd.",
      therapeuticCheckboxLabel:
        "Ik bevestig dat Zen Spa mijn voorafgaande beoordeling heeft uitgevoerd en mijn afspraak heeft bevestigd.",
      confirmWhatsappCta: "Beschikbaarheid bevestigen op WhatsApp",
      continuePaymentCta: "Afspraak bevestigd — Doorgaan naar betalen",
      continueTherapeuticCta: "Beoordeling & tijd bevestigd — Betalen",
      alreadyPaidHeading: "Betaling op Bold afgerond?",
      alreadyPaidBody:
        "Tik hieronder om WhatsApp te openen en voeg handmatig de screenshot van je Bold-bevestiging toe ter verificatie.",
      privacyTip: "Deel voor je privacy alleen het betaalbewijs en verberg onnodige financiële gegevens.",
      alreadyPaidCta: "Ik heb al betaald",
      verificationNote:
        "Let op: Het openen van een betaallink bevestigt je afspraak niet automatisch. Zen Spa controleert elke betaling in Bold en bevestigt via WhatsApp.",
    },
    gallery: {
      eyebrow: "LOCATIE SAN ESTEBAN",
      title: "Binnen bij Zen Spa",
      subtitle: "Echte ruimtes en persoonlijke aandacht op onze nieuwe locatie in San Esteban, Roldanillo.",
      prevAria: "Vorige foto",
      nextAria: "Volgende foto",
      closeLightboxAria: "Fotoweergave sluiten",
      zoomAria: "Foto vergroten",
      captions: {
        terapeuta: { alt: "Zen Spa therapeute tijdens een massage in Roldanillo", caption: "Aandachtige persoonlijke zorg" },
        espalda: { alt: "Rug- en schoudermassage bij Zen Spa", caption: "Ontspanning voor rug & schouders" },
        "cabina-individual": { alt: "Privé-eenpersoonskabine bij Zen Spa San Esteban", caption: "Rustige privékabine" },
        "cabina-doble": { alt: "Tweepersoonskamer met warm licht bij Zen Spa", caption: "Warme tweepersoonskamer" },
        piedras: { alt: "Ontspannende rugmassage bij Zen Spa", caption: "Ongestoorde rust" },
        capilar: { alt: "Hoofdmassage bij Zen Spa", caption: "Rust voor hoofd & nek" },
      },
    },
    location: {
      eyebrow: "NIEUWE LOCATIE",
      title: "Vind ons in Roldanillo",
      addressLabel: "Huidig officieel adres",
      accessInstructions:
        "Let op het roze Zen Spa-bord en het ronde zwarte bord. Ga door de witte deur onder het bord naar binnen en neem de trap naar de tweede verdieping.",
      videoCaption: "Zo herken je de ingang vanaf de straat",
      videoAria: "Korte verticale video van het ronde Zen Spa-bord, de witte deur en de trap naar de tweede verdieping",
      getDirectionsCta: "Routebeschrijving",
      askDirectionsCta: "Vraag route via WhatsApp",
      whatsappDirectionsMessage:
        "Hoi Zen Spa! Kunnen jullie mij de route sturen naar jullie locatie in San Esteban, Roldanillo? — Fly & Recover",
      relocationTitle: "We zijn verhuisd!",
      relocationBody:
        "Als je ons eerder bezocht op Calle 8 bij het Rayo Museum: na de aardbeving zijn we verhuisd naar onze nieuwe locatie in San Esteban. We verwelkomen je graag weer!",
      mapTitle: "Locatiekaart van Zen Spa Bienestar in Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "HANDIG OM TE WETEN",
      title: "Veelgestelde vragen",
      subtitle: "Antwoorden op vragen die bezoekende piloten vaak stellen.",
      items: [
        { id: "advance", question: "Moet ik vooraf boeken?", answer: "Ja, we raden aan eerst via WhatsApp contact op te nemen om beschikbare tijden te bevestigen." },
        { id: "after-flying", question: "Kan ik een massage boeken na het vliegen?", answer: "Ja. Stuur ons een WhatsApp-bericht met je gewenste dag en tijd, dan laten we weten wat beschikbaar is." },
        { id: "international-card", question: "Kan ik betalen met een internationale kaart?", answer: "Ja, geschikte internationale kaarten (Visa, Mastercard, American Express en Diners Club) worden geaccepteerd via Bold. Goedkeuring hangt af van je kaartuitgever." },
        { id: "cash", question: "Kan ik contant betalen?", answer: "Ja, je kunt contant in Colombiaanse pesos (COP) betalen in de spa." },
        { id: "pay-in-advance", question: "Kan ik vooraf betalen?", answer: "Ja. Nadat Zen Spa je tijd op WhatsApp heeft bevestigd, kun je betalen via de Bold-link en een screenshot sturen." },
        { id: "confirm-booking", question: "Hoe bevestig ik mijn boeking?", answer: "Je boeking is bevestigd zodra ons team datum en tijd op WhatsApp bevestigt. Bij online betaling controleren we het bewijs in Bold." },
        { id: "which-massage", question: "Welke massage past bij mij?", answer: "Ontspanningsmassage om bij te komen, Sportmassage voor intensief belaste spieren, Gezichtshydratatie na zon en wind, of de Pilotenspecial. Vraag bij specifieke klachten een beoordeling aan voor de Therapeutische massage." },
        { id: "more-than-one", question: "Kan ik voor meerdere personen boeken?", answer: "Ja, we bekijken graag de beschikbaarheid voor twee of meer piloten via WhatsApp." },
        { id: "where-located", question: "Waar is Zen Spa gevestigd?", answer: "Carrera 15 B # 6-59, Urbanización San Esteban, tweede verdieping, Roldanillo, Valle del Cauca, Colombia." },
        { id: "rayo-museum", question: "Zijn jullie nog bij het Rayo Museum?", answer: "Nee, na de aardbeving zijn we verhuisd van Calle 8 naar Urbanización San Esteban. Gebruik 'Routebeschrijving' voor de huidige locatie." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Klaar voor een nieuwe dag in de lucht?",
      primaryCta: "Boek je massage",
      secondaryCta: "Bekijk betaalopties",
      imageAlt: "Paraglidingpiloot bij zonsondergang boven de bergen van Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Hoofdsite Zen Spa",
      privacyLink: "Privacybeleid",
      instagramAria: "Zen Spa op Instagram",
      whatsappAria: "Neem contact op via WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Vanaf COP 100.000",
      bookCta: "Boek via WhatsApp",
    },
  },
};
