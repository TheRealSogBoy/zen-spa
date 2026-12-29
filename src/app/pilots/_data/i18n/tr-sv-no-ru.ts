import type { PilotTranslation } from "./types";

export const TR_SV_NO_RU: Record<"tr" | "sv" | "no" | "ru", PilotTranslation> = {
  tr: {
    meta: {
      title: "Roldanillo'da Yamaç Paraşütü Pilotları İçin Masaj | Zen Spa",
      description:
        "Kolombiya Roldanillo'da yamaç paraşütü pilotları için rahatlatıcı, spor ve terapötik masajlar. WhatsApp ile rezervasyon yapın, online veya spada ödeyin.",
    },
    nav: {
      services: "Masajlar",
      gallery: "Spa",
      location: "Konum",
      faq: "SSS",
      book: "Rezervasyon",
      languageLabel: "Dil seçin",
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
    },
    hero: {
      eyebrow: "ROLDANILLO · KOLOMBİYA",
      identity: "FLY & RECOVER",
      h1Line1: "Masaj & Dinlenme",
      h1Line2: "Yamaç Paraşütü Pilotları İçin",
      subheadline:
        "Gökyüzünde geçen saatlerin ardından bedeninize bir mola verin. Roldanillo'da uçuş sonrası masajınızı seçin.",
      primaryCta: "WhatsApp ile rezervasyon",
      secondaryCta: "Masajları incele",
      microcopy: "Masajlar COP 100.000'den başlayan fiyatlarla",
      scrollLabel: "Kaydır",
      imageAlt: "Kolombiya Roldanillo dağları ve yeşil vadisi üzerinde gün batımında uçan yamaç paraşütü pilotu",
      whatsappGeneralMessage:
        "Merhaba Zen Spa! Roldanillo'da bulunan bir yamaç paraşütü pilotuyum ve masaj randevusu almak istiyorum. Hangi saatleriniz uygun? — Fly & Recover",
    },
    connection: {
      eyebrow: "UÇUŞ SONRASI BAKIM",
      title: "Bugün uzun bir uçuş mu oldu?",
      body: "Harneste geçen saatler, ekipmanla yürüyüşler ve güneş altındaki günler sizi bir molaya hazırlar. Bir sonraki uçuş gününden önce omuzlarınıza, sırtınıza, bacaklarınıza ve cildinize zaman ayırın.",
      imageAlt: "Roldanillo Zen Spa'da sakin bir odada sırt masajı seansı",
      areas: {
        neck: "Boyun ve omuzlar",
        back: "Sırt rahatlaması",
        legs: "Yorgun bacaklar",
        facial: "Yüz nemlendirme",
      },
    },
    servicesSection: {
      eyebrow: "UÇUŞ SONRASI MENÜ",
      title: "Uçuş sonrası deneyiminizi seçin",
      subtitle: "Kolombiya Pesosu (COP) cinsinden kesin fiyatlar. WhatsApp'tan saatinizi onaylayın, ardından online veya spada ödeyin.",
      finalPriceNote: "Kesin fiyat · Ek kart ücreti yok",
      currencyLabel: "Gösterim para birimi",
      approxDisclaimer: "Yalnızca yaklaşık referanstır. Kesin ödeme her zaman COP olarak alınır.",
      payByCardCta: "Kartla öde",
      separatePriceLabel: "Ayrı ayrı:",
      saveLabel: "Kazanç",
      assessmentNotice: "Ödeme öncesinde Zen Spa tarafından ön değerlendirme ve onay gerekir.",
      alreadyPaidBanner: "Bold ödemenizi tamamladınız mı?",
      alreadyPaidCta: "Ödememi yaptım",
      items: {
        relaxing: {
          name: "Rahatlatıcı Masaj",
          description:
            "Gökyüzünde geçen uzun bir günün ardından gevşemek için nazik bir tüm vücut masajı. Yavaş dokunuşlar ve sakin bir atmosfer.",
          primaryCta: "WhatsApp ile rezervasyon",
          imageAlt: "Zen Spa sakin odasında rahatlatıcı sırt masajı",
          whatsappMessage:
            "Merhaba Zen Spa! COP 100.000 tutarındaki Rahatlatıcı Masaj (Relaxing Massage) için randevu almak istiyorum. Uygun saatleriniz nelerdir? — Fly & Recover",
          paidConfirmationMessage:
            "Merhaba Zen Spa! Rahatlatıcı Masaj (COP 100.000) ödememi tamamladım. Rezervasyon doğrulaması için dekont ekran görüntüsünü paylaşıyorum. — Fly & Recover",
        },
        sports: {
          name: "Spor Masajı",
          description:
            "Uçuş günlerinde en çok çalışan bölgelere odaklı masaj. Seansı uyarlayabilmemiz için en çok gerginlik hissettiğiniz yerleri bize söyleyin.",
          primaryCta: "WhatsApp ile rezervasyon",
          imageAlt: "Zen Spa'da omuz ve sırt odaklı manuel spor masajı",
          whatsappMessage:
            "Merhaba Zen Spa! COP 130.000 tutarındaki Spor Masajı (Sports Massage) için randevu almak istiyorum. Uygun saatleriniz nelerdir? — Fly & Recover",
          paidConfirmationMessage:
            "Merhaba Zen Spa! Spor Masajı (COP 130.000) ödememi tamamladım. Doğrulama için dekont ekran görüntüsünü gönderiyorum. — Fly & Recover",
        },
        therapeutic: {
          name: "Terapötik Masaj",
          description:
            "Belirli rahatsızlık bölgeleri için kişiselleştirilmiş seans. Ön değerlendirme, bu masajın size uygun olup olmadığını belirlememize yardımcı olur.",
          badge: "Ön değerlendirme gerekir",
          primaryCta: "Değerlendirme iste",
          imageAlt: "Zen Spa'da kişiselleştirilmiş masaj uygulayan terapist",
          whatsappMessage:
            "Merhaba Zen Spa! COP 150.000 tutarındaki Terapötik Masaj ile ilgileniyorum. Rezervasyon öncesinde değerlendirme talep etmek istiyorum. — Fly & Recover",
          paidConfirmationMessage:
            "Merhaba Zen Spa! Ön değerlendirmemizin ardından Terapötik Masaj (COP 150.000) ödememi yaptım. Doğrulama için dekontu paylaşıyorum. — Fly & Recover",
        },
        facial: {
          name: "Yüz Nemlendirme",
          description:
            "Güneş ve rüzgâr altında geçen günlerin ardından ferahlatıcı yüz nemlendirme seansı. Uçuş sezonunda cildiniz için ekstra bakım.",
          primaryCta: "WhatsApp ile rezervasyon",
          imageAlt: "Roldanillo Zen Spa'da ferahlatıcı yüz nemlendirme bakımı",
          whatsappMessage:
            "Merhaba Zen Spa! COP 55.000 tutarındaki Yüz Nemlendirme (Facial Hydration) seansı için randevu almak istiyorum. Uygun saatler nelerdir? — Fly & Recover",
          paidConfirmationMessage:
            "Merhaba Zen Spa! Yüz Nemlendirme (COP 55.000) ödememi tamamladım. Doğrulama için dekontu paylaşıyorum. — Fly & Recover",
        },
        combo: {
          name: "Rahatlatıcı Masaj + Yüz Nemlendirme",
          description:
            "Güneş, rüzgâr ve açık havada geçen bir günün ardından rahatlatıcı masajla gevşeyin ve yüz nemlendirme ile tamamlayın.",
          badge: "Pilotlara Özel",
          primaryCta: "WhatsApp ile rezervasyon",
          imageAlt: "Roldanillo Zen Spa'da rahatlatıcı sırt masajı",
          secondaryImageAlt: "Zen Spa uçuş sonrası yüz nemlendirme",
          whatsappMessage:
            "Merhaba Zen Spa! COP 150.000 tutarındaki Rahatlatıcı Masaj + Yüz Nemlendirme deneyimini rezerve etmek istiyorum. Uygun saatler nelerdir? — Fly & Recover",
          paidConfirmationMessage:
            "Merhaba Zen Spa! Rahatlatıcı Masaj + Yüz Nemlendirme (COP 150.000) ödememi tamamladım. Doğrulama için dekontu gönderiyorum. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "KOLAY ADIMLAR",
      title: "Nasıl rezervasyon yapılır",
      steps: [
        { number: "01", title: "Masajınızı seçin", description: "Gününüz için en uygun deneyimi seçin." },
        { number: "02", title: "WhatsApp'ta onaylayın", description: "Uygun saatleri onaylamak için bize doğrudan yazın." },
        { number: "03", title: "Online veya spada ödeyin", description: "Saatiniz onaylandıktan sonra spada nakit/kartla ya da Bold üzerinden online ödeyin." },
      ],
      note: "Randevunuzu onayladıktan sonra spada nakit ödeyebilir veya güvenli online ödeme bağlantılarımızı kullanabilirsiniz.",
    },
    payments: {
      eyebrow: "ÖDEME",
      title: "Esnek ödeme seçenekleri",
      subtitle: "Bold üzerinden uluslararası kartlar kabul edilir.",
      cardsNote: "Kredi ve banka kartları yalnızca resmi Bold ödeme ekranı üzerinden işlenir.",
      issuerNote: "Nihai onay, kartı veren bankanıza ve ödeme işleyicisine bağlıdır.",
      cashLabel: "Nakit (COP)",
      cashNote: "Spada doğrudan Kolombiya Pesosu ile nakit ödeyin.",
      localTransferLabel: "Kolombiya yerel transferleri",
      localTransferNote: "Nequi ve Bancolombia bilgileri talep üzerine WhatsApp'tan paylaşılır.",
      localTransferCta: "WhatsApp'tan bilgi iste",
      localTransferWhatsappMessage:
        "Merhaba Zen Spa! Randevumu onayladığımızda Nequi veya Bancolombia ödeme bilgilerini paylaşabilir misiniz? — Fly & Recover",
    },
    modal: {
      closeAria: "Ödeme penceresini kapat",
      eyebrow: "GÜVENLİ ONLİNE ÖDEME",
      finalAmountLabel: "COP cinsinden kesin tutar",
      acceptedCardsLabel: "Bold ile kabul edilen kartlar",
      standardHeading: "Randevunuzu önceden onayladınız mı?",
      standardBody:
        "Ödeme yapmadan önce lütfen Zen Spa ile tarih ve saati onaylayın. Ödeme sonrasında dekont ekran görüntüsünü WhatsApp'tan gönderin.",
      therapeuticHeading: "Ön değerlendirme ve randevu zorunludur",
      therapeuticBody:
        "Terapötik Masaj için önceden Zen Spa ile değerlendirme yapılmalıdır. Lütfen yalnızca değerlendirme ve saat onaylandıktan sonra ödeme yapın.",
      therapeuticCheckboxLabel:
        "Zen Spa ile ön değerlendirmemi tamamladığımı ve randevu saatimin onaylandığını beyan ederim.",
      confirmWhatsappCta: "WhatsApp'ta müsaitlik sor",
      continuePaymentCta: "Randevum onaylı — Ödemeye geç",
      continueTherapeuticCta: "Değerlendirme ve saat onaylı — Ödemeye geç",
      alreadyPaidHeading: "Bold ödemenizi bitirdiniz mi?",
      alreadyPaidBody:
        "Aşağıdaki düğmeye dokunarak WhatsApp'ı açın ve doğrulama için Bold ödeme ekran görüntüsünü manuel olarak ekleyin.",
      privacyTip: "Gizliliğiniz için yalnızca ödeme dekontunu paylaşın ve gereksiz finansal bilgileri gizleyin.",
      alreadyPaidCta: "Ödememi yaptım",
      verificationNote:
        "Not: Ödeme bağlantısını açmak randevuyu otomatik onaylamaz. Zen Spa her ödemeyi Bold'da doğrular ve WhatsApp üzerinden onay verir.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Zen Spa'nın İçi",
      subtitle: "Zen Spa'da sağlıklı yaşam deneyimleri ve kişisel bakım.",
      prevAria: "Önceki fotoğraf",
      nextAria: "Sonraki fotoğraf",
      closeLightboxAria: "Fotoğraf görüntüleyiciyi kapat",
      zoomAria: "Fotoğrafı büyüt",
      captions: {
        terapeuta: { alt: "Roldanillo Zen Spa terapistinin masaj bakımı", caption: "Özenli, kişisel bakım" },
        espalda: { alt: "Zen Spa sırt ve omuz masajı", caption: "Sırt ve omuz rahatlaması" },
        "cabina-individual": { alt: "Zen Spa özel tek kişilik oda", caption: "Özel tek kişilik kabin" },
        "cabina-doble": { alt: "Sıcak aydınlatmalı Zen Spa çift kişilik oda", caption: "Sıcak çift kişilik oda" },
        piedras: { alt: "Zen Spa rahatlatıcı sırt masajı", caption: "Acele etmeden dinlenme" },
        capilar: { alt: "Zen Spa rahatlatıcı baş masajı", caption: "Baş ve boyun huzuru" },
      },
    },
    location: {
      eyebrow: "YENİ KONUM",
      title: "Bizi Roldanillo'da bulun",
      addressLabel: "Güncel resmi adres",
      accessInstructions:
        "Aşağıdaki güncel Google Haritalar bağlantısını kullanın. Girişi bulmak için yardıma ihtiyacınız varsa WhatsApp'tan yazın.",
      videoCaption: "Aşağıdaki güncel Google Haritalar bağlantısını kullanın. Girişi bulmak için yardıma ihtiyacınız varsa WhatsApp'tan yazın.",
      videoAria: "Aşağıdaki güncel Google Haritalar bağlantısını kullanın. Girişi bulmak için yardıma ihtiyacınız varsa WhatsApp'tan yazın.",
      getDirectionsCta: "Yol tarifi al",
      askDirectionsCta: "WhatsApp'tan tarif iste",
      whatsappDirectionsMessage:
        "Merhaba Zen Spa! Roldanillo'daki güncel adresiniz için yol tarifi gönderebilir misiniz? — Fly & Recover",
      relocationTitle: "Taşındık!",
      relocationBody:
        "Artık Carrera 6 # 9-70, Roldanillo adresindeyiz. Güncel haritayı kullanın veya bize ulaşın.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "FAYDALI BİLGİLER",
      title: "Sık sorulan sorular",
      subtitle: "Pilotların rezervasyon öncesi en sık sorduğu sorular.",
      items: [
        { id: "advance", question: "Önceden rezervasyon yapmam gerekir mi?", answer: "Evet, gelmeden veya online ödeme yapmadan önce WhatsApp'tan müsait saatleri onaylamanızı öneririz." },
        { id: "after-flying", question: "Uçuştan sonra masaj ayırtabilir miyim?", answer: "Evet. Gelmek istediğiniz gün ve saati WhatsApp'tan yazın, uygunluğu hemen paylaşalım." },
        { id: "international-card", question: "Uluslararası kartla ödeme yapabilir miyim?", answer: "Evet, Bold üzerinden uyumlu uluslararası kartlar (Visa, Mastercard, American Express ve Diners Club) kabul edilir." },
        { id: "cash", question: "Nakit ödeme yapabilir miyim?", answer: "Evet, doğrudan spada Kolombiya Pesosu (COP) ile nakit ödeyebilirsiniz." },
        { id: "pay-in-advance", question: "Önceden ödeme yapabilir miyim?", answer: "Evet. Randevunuz WhatsApp'ta onaylandıktan sonra Bold bağlantısından ödeyip dekont ekran görüntüsünü gönderebilirsiniz." },
        { id: "confirm-booking", question: "Rezervasyonumu nasıl onaylarım?", answer: "Ekibimiz WhatsApp üzerinden tarih ve saati onayladığında rezervasyonunuz kesinleşir." },
        { id: "which-massage", question: "Hangi masajı seçmeliyim?", answer: "Gevşemek için Rahatlatıcı, zorlanan kaslar için Spor, güneş ve rüzgâr sonrası Yüz Nemlendirme veya Pilotlara Özel paketi seçebilirsiniz. Belirli bir ağrı için Terapötik Masaj değerlendirmesi isteyin." },
        { id: "more-than-one", question: "Birden fazla kişi için rezervasyon yapabilir miyim?", answer: "Evet, kişi sayısını ve istediğiniz günü WhatsApp'tan yazın." },
        { id: "where-located", question: "Zen Spa nerede bulunuyor?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Aşağıdaki güncel Google Haritalar bağlantısını kullanın. Girişi bulmak için yardıma ihtiyacınız varsa WhatsApp'tan yazın." },
        { id: "rayo-museum", question: "Taşındınız mı?", answer: "Artık Carrera 6 # 9-70, Roldanillo adresindeyiz. Güncel haritayı kullanın veya bize ulaşın." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Gökyüzünde yeni bir güne hazır mısınız?",
      primaryCta: "Masajınızı ayırtın",
      secondaryCta: "Ödeme seçenekleri",
      imageAlt: "Roldanillo dağları üzerinde gün batımında uçan yamaç paraşütü pilotu",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Kolombiya",
      mainSiteLink: "Zen Spa ana web sitesi",
      privacyLink: "Gizlilik Politikası",
      instagramAria: "Instagram'da Zen Spa",
      whatsappAria: "WhatsApp ile Zen Spa'ya ulaşın",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "COP 100.000'den",
      bookCta: "WhatsApp rezervasyon",
    },
  },

  sv: {
    meta: {
      title: "Massage för skärmflygspiloter i Roldanillo | Zen Spa",
      description:
        "Avslappnings-, idrotts- och terapeutisk massage för skärmflygspiloter i Roldanillo, Colombia. Boka via WhatsApp och betala online eller på plats.",
    },
    nav: {
      services: "Massage",
      gallery: "Spat",
      location: "Hitta hit",
      faq: "Frågor",
      book: "Boka",
      languageLabel: "Välj språk",
      openMenu: "Öppna meny",
      closeMenu: "Stäng meny",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Massage & Återhämtning",
      h1Line2: "för skärmflygspiloter",
      subheadline:
        "Ge kroppen en välförtjänt paus efter timmar i luften. Hitta din massage efter flygningen i Roldanillo.",
      primaryCta: "Boka på WhatsApp",
      secondaryCta: "Utforska massage",
      microcopy: "Från COP 100 000 per massage",
      scrollLabel: "Scrolla",
      imageAlt: "Skärmflygspilot i solnedgång över bergen och den gröna dalen i Roldanillo, Colombia",
      whatsappGeneralMessage:
        "Hej Zen Spa! Jag är skärmflygspilot i Roldanillo och vill boka massage. Vilka tider har ni lediga? — Fly & Recover",
    },
    connection: {
      eyebrow: "EFTER FLYGNINGEN",
      title: "Lång flygning idag?",
      body: "Timmar i selen, promenader med utrustning och dagar i solen gör kroppen redo för vila. Ge axlar, rygg, ben och hud omsorg inför nästa flygdag.",
      imageAlt: "Ryggmassage i ett lugnt behandlingsrum på Zen Spa i Roldanillo",
      areas: {
        neck: "Nacke & axlar",
        back: "Ryggavslappning",
        legs: "Trötta ben",
        facial: "Ansiktsfukt",
      },
    },
    servicesSection: {
      eyebrow: "MENY EFTER FLYGNING",
      title: "Välj din upplevelse efter flygningen",
      subtitle: "Slutpriser i colombianska pesos (COP). Bekräfta tid på WhatsApp och betala online eller på spat.",
      finalPriceNote: "Slutpris · Inga extra kortavgifter",
      currencyLabel: "Visningsvaluta",
      approxDisclaimer: "Endast ungefärlig referens. Slutlig debitering sker alltid i COP.",
      payByCardCta: "Betala med kort",
      separatePriceLabel: "Separat:",
      saveLabel: "Spara",
      assessmentNotice: "Kräver förhandsbedömning och bekräftelse av Zen Spa före betalning.",
      alreadyPaidBanner: "Har du redan betalat via Bold?",
      alreadyPaidCta: "Jag har redan betalat",
      items: {
        relaxing: {
          name: "Avslappningsmassage",
          description:
            "En mjuk helkroppsmassage för att varva ner efter en lång dag i luften. Lugna rörelser i en rofylld miljö.",
          primaryCta: "Boka på WhatsApp",
          imageAlt: "Avslappnande ryggmassage på Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jag vill boka Avslappningsmassage (Relaxing Massage) för COP 100 000. Vilka tider finns lediga? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jag har betalat för Avslappningsmassage (COP 100 000) och skickar kvitto för bekräftelse. — Fly & Recover",
        },
        sports: {
          name: "Idrottsmassage",
          description:
            "En fokuserad massage för musklerna som arbetar hårdast under flygdagarna. Berätta var du känner mest spänning så anpassar vi sessionen.",
          primaryCta: "Boka på WhatsApp",
          imageAlt: "Fokuserad manuell idrottsmassage på axlar och rygg hos Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jag vill boka Idrottsmassage (Sports Massage) för COP 130 000. Vilka tider finns lediga? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jag har betalat för Idrottsmassage (COP 130 000) och skickar kvitto för bekräftelse. — Fly & Recover",
        },
        therapeutic: {
          name: "Terapeutisk massage",
          description:
            "En personlig behandling för specifika besvär. En förhandsbedömning hjälper oss att avgöra om denna massage passar dig.",
          badge: "Förhandsbedömning krävs",
          primaryCta: "Begär bedömning",
          imageAlt: "Terapeut som utför en personlig massage på Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jag är intresserad av Terapeutisk massage (COP 150 000) och vill begära en bedömning före bokning. — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Efter vår bedömning har jag betalat för Terapeutisk massage (COP 150 000) och skickar kvitto. — Fly & Recover",
        },
        facial: {
          name: "Ansiktsfukt",
          description:
            "En uppfriskande fuktbehandling för ansiktet efter långa dagar i sol och vind. Lite extra omtanke om huden under flygsäsongen.",
          primaryCta: "Boka på WhatsApp",
          imageAlt: "Uppfriskande ansiktsfuktbehandling på Zen Spa i Roldanillo",
          whatsappMessage:
            "Hej Zen Spa! Jag vill boka Ansiktsfukt (Facial Hydration) för COP 55 000. Vilka tider är lediga? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jag har betalat för Ansiktsfukt (COP 55 000) och skickar kvitto för verifiering. — Fly & Recover",
        },
        combo: {
          name: "Avslappningsmassage + ansiktsfukt",
          description:
            "Varva ner med en avslappningsmassage och avsluta med fukt för ansiktet efter en dag i sol, vind och fri luft.",
          badge: "Pilotspecial",
          primaryCta: "Boka på WhatsApp",
          imageAlt: "Avslappnande ryggmassage på Zen Spa Roldanillo",
          secondaryImageAlt: "Ansiktsfukt efter flygning på Zen Spa",
          whatsappMessage:
            "Hej Zen Spa! Jag vill boka Avslappningsmassage + ansiktsfukt för COP 150 000. Vilka tider finns lediga? — Fly & Recover",
          paidConfirmationMessage:
            "Hej Zen Spa! Jag har betalat för Avslappningsmassage + ansiktsfukt (COP 150 000) och skickar kvitto. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "ENKELT FLÖDE",
      title: "Så bokar du",
      steps: [
        { number: "01", title: "Välj din massage", description: "Välj den behandling som passar din dag." },
        { number: "02", title: "Bekräfta på WhatsApp", description: "Skriv till oss direkt så bekräftar vi lediga tider." },
        { number: "03", title: "Betala online eller på spat", description: "Betala kontant eller med kort på plats, eller i förväg via Bold." },
      ],
      note: "Du kan betala kontant på spat eller använda våra säkra betalningslänkar när din tid är bekräftad.",
    },
    payments: {
      eyebrow: "BETALNING",
      title: "Flexibla betalningsalternativ",
      subtitle: "Internationella kort accepteras via Bold.",
      cardsNote: "Kredit- och betalkort hanteras säkert via Bolds officiella kassa.",
      issuerNote: "Slutligt godkännande beror på din kortutgivare och betalningsleverantör.",
      cashLabel: "Kontant (COP)",
      cashNote: "Betala i colombianska pesos direkt på spat.",
      localTransferLabel: "Lokala överföringar i Colombia",
      localTransferNote: "Instruktioner för Nequi och Bancolombia ges på WhatsApp vid förfrågan.",
      localTransferCta: "Fråga om uppgifter på WhatsApp",
      localTransferWhatsappMessage:
        "Hej Zen Spa! Kan ni dela uppgifter för Nequi eller Bancolombia när vi bekräftat min tid? — Fly & Recover",
    },
    modal: {
      closeAria: "Stäng betalningsfönster",
      eyebrow: "SÄKER ONLINEBETALNING",
      finalAmountLabel: "Slutbelopp i COP",
      acceptedCardsLabel: "Kort som accepteras via Bold",
      standardHeading: "Har du redan bekräftat din tid?",
      standardBody:
        "Bekräfta datum och tid med Zen Spa innan du betalar. Skicka sedan en skärmdump av kvittot på WhatsApp.",
      therapeuticHeading: "Förhandsbedömning och tid krävs",
      therapeuticBody:
        "Terapeutisk massage kräver förhandsbedömning med Zen Spa. Betala först när bedömning och tid är bekräftade.",
      therapeuticCheckboxLabel:
        "Jag bekräftar att Zen Spa har genomfört min bedömning och bekräftat min bokade tid.",
      confirmWhatsappCta: "Bekräfta tillgänglighet på WhatsApp",
      continuePaymentCta: "Tid bekräftad — Fortsätt till betalning",
      continueTherapeuticCta: "Bedömning & tid bekräftade — Betala",
      alreadyPaidHeading: "Klar med betalningen på Bold?",
      alreadyPaidBody:
        "Öppna WhatsApp nedan och bifoga skärmdumpen av ditt Bold-kvitto manuellt för verifiering.",
      privacyTip: "För din integritet, dela endast kvittot och dölj onödiga kortuppgifter.",
      alreadyPaidCta: "Jag har redan betalat",
      verificationNote:
        "Obs: Att öppna en länk bekräftar inte en tid automatiskt. Zen Spa verifierar varje betalning i Bold och bekräftar via WhatsApp.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Inuti Zen Spa",
      subtitle: "Wellnessupplevelser och personlig omtanke hos Zen Spa.",
      prevAria: "Föregående bild",
      nextAria: "Nästa bild",
      closeLightboxAria: "Stäng bildvisning",
      zoomAria: "Förstora bild",
      captions: {
        terapeuta: { alt: "Zen Spa-terapeut under massage i Roldanillo", caption: "Lyhörd, personlig omsorg" },
        espalda: { alt: "Rygg- och axelmassage på Zen Spa", caption: "Avslappning för rygg & axlar" },
        "cabina-individual": { alt: "Privat enkelrum på Zen Spa", caption: "Privat behandlingsrum" },
        "cabina-doble": { alt: "Dubbelrum med varm belysning på Zen Spa", caption: "Varmt dubbelrum" },
        piedras: { alt: "Avslappnande ryggmassage på Zen Spa", caption: "Vila utan stress" },
        capilar: { alt: "Avslappnande huvudmassage på Zen Spa", caption: "Lugn för huvud & nacke" },
      },
    },
    location: {
      eyebrow: "NY ADRESS",
      title: "Hitta oss i Roldanillo",
      addressLabel: "Aktuell officiell adress",
      accessInstructions:
        "Använd den uppdaterade Google Maps-länken nedan. Om du behöver hjälp att hitta entrén, skriv till oss på WhatsApp.",
      videoCaption: "Använd den uppdaterade Google Maps-länken nedan. Om du behöver hjälp att hitta entrén, skriv till oss på WhatsApp.",
      videoAria: "Använd den uppdaterade Google Maps-länken nedan. Om du behöver hjälp att hitta entrén, skriv till oss på WhatsApp.",
      getDirectionsCta: "Vägbeskrivning",
      askDirectionsCta: "Fråga om vägen på WhatsApp",
      whatsappDirectionsMessage:
        "Hej Zen Spa! Kan ni skicka vägbeskrivning till er aktuella adress i Roldanillo? — Fly & Recover",
      relocationTitle: "Vi har flyttat!",
      relocationBody:
        "Vi finns nu på Carrera 6 # 9-70, Roldanillo. Använd den uppdaterade kartan eller kontakta oss.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "BRA ATT VETA",
      title: "Vanliga frågor",
      subtitle: "Det besökande piloter brukar undra inför sin bokning.",
      items: [
        { id: "advance", question: "Behöver jag boka i förväg?", answer: "Ja, skriv gärna på WhatsApp först för att bekräfta lediga tider." },
        { id: "after-flying", question: "Kan jag boka massage efter flygningen?", answer: "Ja. Skicka önskad dag och tid på WhatsApp så återkommer vi med tillgänglighet." },
        { id: "international-card", question: "Kan jag betala med internationellt kort?", answer: "Ja, kompatibla internationella kort (Visa, Mastercard, American Express och Diners Club) accepteras via Bold." },
        { id: "cash", question: "Kan jag betala kontant?", answer: "Ja, du kan betala kontant i colombianska pesos (COP) på plats." },
        { id: "pay-in-advance", question: "Kan jag betala i förväg?", answer: "Ja. När din tid är bekräftad på WhatsApp kan du betala via Bold-länken och skicka kvittot." },
        { id: "confirm-booking", question: "Hur bekräftar jag min bokning?", answer: "Bokningen är bekräftad när vårt team har bekräftat datum och tid på WhatsApp." },
        { id: "which-massage", question: "Vilken massage ska jag välja?", answer: "Avslappningsmassage för lugn, Idrottsmassage för arbetande muskler, Ansiktsfukt mot sol och vind eller Pilotspecial. Vid specifika besvär, begär bedömning för Terapeutisk massage." },
        { id: "more-than-one", question: "Kan jag boka för flera personer?", answer: "Ja, skriv antal personer och önskad dag på WhatsApp så kollar vi tillgänglighet." },
        { id: "where-located", question: "Var ligger Zen Spa?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Använd den uppdaterade Google Maps-länken nedan. Om du behöver hjälp att hitta entrén, skriv till oss på WhatsApp." },
        { id: "rayo-museum", question: "Har ni flyttat?", answer: "Vi finns nu på Carrera 6 # 9-70, Roldanillo. Använd den uppdaterade kartan eller kontakta oss." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Redo för ännu en dag i skyn?",
      primaryCta: "Boka din massage",
      secondaryCta: "Visa betalningsalternativ",
      imageAlt: "Skärmflygspilot i solnedgång över bergen i Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Zen Spas huvudsida",
      privacyLink: "Integritetspolicy",
      instagramAria: "Zen Spa på Instagram",
      whatsappAria: "Kontakta Zen Spa på WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Från COP 100 000",
      bookCta: "Boka på WhatsApp",
    },
  },

  no: {
    meta: {
      title: "Massasje for paragliderpiloter i Roldanillo | Zen Spa",
      description:
        "Avslappende, sports- og terapeutisk massasje for paragliderpiloter i Roldanillo, Colombia. Bestill på WhatsApp og betal på nett eller i spaet.",
    },
    nav: {
      services: "Massasjer",
      gallery: "Spaet",
      location: "Beliggenhet",
      faq: "Spørsmål",
      book: "Bestill",
      languageLabel: "Velg språk",
      openMenu: "Åpne meny",
      closeMenu: "Lukk meny",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Massasje & Restitusjon",
      h1Line2: "for paragliderpiloter",
      subheadline:
        "Gi kroppen en pause etter timer i luften. Finn din massasje etter flyging i Roldanillo.",
      primaryCta: "Bestill på WhatsApp",
      secondaryCta: "Se massasjer",
      microcopy: "Fra COP 100 000 per massasje",
      scrollLabel: "Bla ned",
      imageAlt: "Paragliderpilot i solnedgang over fjellene og den grønne dalen i Roldanillo, Colombia",
      whatsappGeneralMessage:
        "Hei Zen Spa! Jeg er paragliderpilot i Roldanillo og ønsker å bestille massasje. Hvilke tider har dere ledige? — Fly & Recover",
    },
    connection: {
      eyebrow: "ETTER FLYGING",
      title: "Lang tur i dag?",
      body: "Timer i selen, turer med utstyr og dager i solen gjør det godt med en pause. Sett av tid til skuldre, rygg, bein og hud før neste flydag.",
      imageAlt: "Ryggmassasje i et rolig behandlingsrom hos Zen Spa i Roldanillo",
      areas: {
        neck: "Nakke & skuldre",
        back: "Ryggavslapning",
        legs: "Slitne bein",
        facial: "Ansiktsfukt",
      },
    },
    servicesSection: {
      eyebrow: "MENY ETTER FLYGING",
      title: "Velg din opplevelse etter flyging",
      subtitle: "Endelige priser i colombianske pesos (COP). Bekreft tid på WhatsApp og betal på nett eller i spaet.",
      finalPriceNote: "Endelig pris · Ingen ekstra kortgebyr",
      currencyLabel: "Visningsvaluta",
      approxDisclaimer: "Kun omtrentlig referanse. Endelig betaling skjer alltid i COP.",
      payByCardCta: "Betal med kort",
      separatePriceLabel: "Separat:",
      saveLabel: "Spar",
      assessmentNotice: "Krever forhåndsvurdering og bekreftelse fra Zen Spa før betaling.",
      alreadyPaidBanner: "Har du allerede betalt via Bold?",
      alreadyPaidCta: "Jeg har allerede betalt",
      items: {
        relaxing: {
          name: "Avslappende massasje",
          description:
            "En rolig helkroppsmassasje for å koble av etter en lang dag i luften. Rolige bevegelser i en fredelig atmosfære.",
          primaryCta: "Bestill på WhatsApp",
          imageAlt: "Avslappende ryggmassasje hos Zen Spa",
          whatsappMessage:
            "Hei Zen Spa! Jeg ønsker å bestille Avslappende massasje (Relaxing Massage) til COP 100 000. Hvilke tider er ledige? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Jeg har betalt for Avslappende massasje (COP 100 000) og sender kvittering for bekreftelse. — Fly & Recover",
        },
        sports: {
          name: "Sportsmassasje",
          description:
            "En målrettet massasje for musklene som jobber hardest på flydagene. Fortell oss hvor du kjenner mest spenning, så tilpasser vi økten.",
          primaryCta: "Bestill på WhatsApp",
          imageAlt: "Målrettet manuell sportsmassasje på skuldre og rygg hos Zen Spa",
          whatsappMessage:
            "Hei Zen Spa! Jeg ønsker å bestille Sportsmassasje (Sports Massage) til COP 130 000. Hvilke tider er ledige? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Jeg har betalt for Sportsmassasje (COP 130 000) og sender kvittering for bekreftelse. — Fly & Recover",
        },
        therapeutic: {
          name: "Terapeutisk massasje",
          description:
            "En tilpasset behandling for spesifikke plager. En forhåndsvurdering hjelper oss å avklare om denne behandlingen passer for deg.",
          badge: "Forhåndsvurdering kreves",
          primaryCta: "Be om vurdering",
          imageAlt: "Terapeut som utfører personlig massasje ved Zen Spa",
          whatsappMessage:
            "Hei Zen Spa! Jeg er interessert i Terapeutisk massasje (COP 150 000) og vil gjerne be om en vurdering før bestilling. — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Etter forhåndsvurderingen har jeg betalt for Terapeutisk massasje (COP 150 000) og sender kvittering. — Fly & Recover",
        },
        facial: {
          name: "Ansiktsfukt",
          description:
            "En oppfriskende fuktbehandling for ansiktet etter lange dager i sol og vind. Litt ekstra pleie for huden i flysesongen.",
          primaryCta: "Bestill på WhatsApp",
          imageAlt: "Oppfriskende ansiktsfuktbehandling hos Zen Spa i Roldanillo",
          whatsappMessage:
            "Hei Zen Spa! Jeg ønsker å bestille Ansiktsfukt (Facial Hydration) til COP 55 000. Hvilke tider er ledige? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Jeg har betalt for Ansiktsfukt (COP 55 000) og sender kvittering for verifisering. — Fly & Recover",
        },
        combo: {
          name: "Avslappende massasje + ansiktsfukt",
          description:
            "Koble av med en avslappende massasje og avslutt med ansiktsfukt etter en dag i sol, vind og åpen himmel.",
          badge: "Pilotspesial",
          primaryCta: "Bestill på WhatsApp",
          imageAlt: "Avslappende ryggmassasje hos Zen Spa Roldanillo",
          secondaryImageAlt: "Ansiktsfukt etter flyging hos Zen Spa",
          whatsappMessage:
            "Hei Zen Spa! Jeg ønsker å bestille Avslappende massasje + ansiktsfukt til COP 150 000. Hvilke tider er ledige? — Fly & Recover",
          paidConfirmationMessage:
            "Hei Zen Spa! Jeg har betalt for Avslappende massasje + ansiktsfukt (COP 150 000) og sender kvittering. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "ENKEL BESTILLING",
      title: "Slik bestiller du",
      steps: [
        { number: "01", title: "Velg massasje", description: "Velg behandlingen som passer dagen din best." },
        { number: "02", title: "Bekreft på WhatsApp", description: "Send oss en melding så bekrefter vi ledig tid." },
        { number: "03", title: "Betal på nett eller i spaet", description: "Betal med kontanter eller kort i spaet, eller på forhånd via Bold." },
      ],
      note: "Du kan betale kontant i spaet eller bruke våre sikre betalingslenker etter at timen er bekreftet.",
    },
    payments: {
      eyebrow: "BETALING",
      title: "Fleksible betalingsvalg",
      subtitle: "Internasjonale kort aksepteres via Bold.",
      cardsNote: "Kreditt- og debetkort behandles sikkert via Bolds offisielle betalingsside.",
      issuerNote: "Endelig godkjenning avhenger av kortutstederen din og betalingsleverandøren.",
      cashLabel: "Kontanter (COP)",
      cashNote: "Betal i colombianske pesos direkte i spaet.",
      localTransferLabel: "Lokale overføringer i Colombia",
      localTransferNote: "Instruksjoner for Nequi og Bancolombia deles på WhatsApp ved forespørsel.",
      localTransferCta: "Be om betalingsinfo på WhatsApp",
      localTransferWhatsappMessage:
        "Hei Zen Spa! Kan dere dele instruksjoner for Nequi eller Bancolombia når timen er bekreftet? — Fly & Recover",
    },
    modal: {
      closeAria: "Lukk betalingsvindu",
      eyebrow: "SIKKER NETTBETALING",
      finalAmountLabel: "Endelig beløp i COP",
      acceptedCardsLabel: "Aksepterte kort via Bold",
      standardHeading: "Har du allerede bekreftet timen din?",
      standardBody:
        "Bekreft dato og klokkeslett med Zen Spa før du betaler. Send oss deretter et skjermbilde av kvitteringen på WhatsApp.",
      therapeuticHeading: "Forhåndsvurdering og time kreves",
      therapeuticBody:
        "Terapeutisk massasje krever forhåndsvurdering med Zen Spa. Gå kun videre til betaling når vurdering og tid er bekreftet.",
      therapeuticCheckboxLabel:
        "Jeg bekrefter at Zen Spa har gjennomført forhåndsvurdering og bekreftet timen min.",
      confirmWhatsappCta: "Bekreft tilgjengelighet på WhatsApp",
      continuePaymentCta: "Time bekreftet — Fortsett til betaling",
      continueTherapeuticCta: "Vurdering & tid bekreftet — Betal",
      alreadyPaidHeading: "Fullført betaling på Bold?",
      alreadyPaidBody:
        "Trykk nedenfor for å åpne WhatsApp og legg manuelt ved skjermbildet av Bold-kvitteringen for verifisering.",
      privacyTip: "For personvernet ditt, del kun kvitteringen og skjul unødvendig betalingsinformasjon.",
      alreadyPaidCta: "Jeg har allerede betalt",
      verificationNote:
        "Merk: Å åpne en betalingslenke bekrefter ikke timen automatisk. Zen Spa verifiserer hver betaling i Bold og bekrefter på WhatsApp.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Inne i Zen Spa",
      subtitle: "Velværeopplevelser og personlig pleie hos Zen Spa.",
      prevAria: "Forrige bilde",
      nextAria: "Neste bilde",
      closeLightboxAria: "Lukk bildevisning",
      zoomAria: "Forstørr bilde",
      captions: {
        terapeuta: { alt: "Zen Spa-terapeut under behandling i Roldanillo", caption: "Tilstedeværende, personlig pleie" },
        espalda: { alt: "Rygg- og skuldermassasje hos Zen Spa", caption: "Lindring for rygg & skuldre" },
        "cabina-individual": { alt: "Privat enkeltrom hos Zen Spa", caption: "Privat behandlingsrom" },
        "cabina-doble": { alt: "Dobbeltrom med varm belysning hos Zen Spa", caption: "Lunt dobbeltrom" },
        piedras: { alt: "Avslappende ryggmassasje hos Zen Spa", caption: "Ro uten hastverk" },
        capilar: { alt: "Behagelig hodemassasje hos Zen Spa", caption: "Ro for hode & nakke" },
      },
    },
    location: {
      eyebrow: "NY ADRESSE",
      title: "Finn oss i Roldanillo",
      addressLabel: "Gjeldende offisiell adresse",
      accessInstructions:
        "Bruk den oppdaterte Google Maps-lenken nedenfor. Hvis du trenger hjelp til å finne inngangen, skriv til oss på WhatsApp.",
      videoCaption: "Bruk den oppdaterte Google Maps-lenken nedenfor. Hvis du trenger hjelp til å finne inngangen, skriv til oss på WhatsApp.",
      videoAria: "Bruk den oppdaterte Google Maps-lenken nedenfor. Hvis du trenger hjelp til å finne inngangen, skriv til oss på WhatsApp.",
      getDirectionsCta: "Få veibeskrivelse",
      askDirectionsCta: "Spør om veien på WhatsApp",
      whatsappDirectionsMessage:
        "Hei Zen Spa! Kan dere sende veibeskrivelse til deres nåværende adresse i Roldanillo? — Fly & Recover",
      relocationTitle: "Vi har flyttet!",
      relocationBody:
        "Vi er nå på Carrera 6 # 9-70, Roldanillo. Bruk det oppdaterte kartet eller kontakt oss.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "GREIT Å VITE",
      title: "Ofte stilte spørsmål",
      subtitle: "Svar på det besøkende piloter oftest lurer på.",
      items: [
        { id: "advance", question: "Må jeg bestille på forhånd?", answer: "Ja, vi anbefaler å sende en melding på WhatsApp først for å bekrefte ledig tid." },
        { id: "after-flying", question: "Kan jeg bestille massasje etter flyging?", answer: "Ja. Send oss ønsket dag og tid på WhatsApp, så sjekker vi tilgjengeligheten." },
        { id: "international-card", question: "Kan jeg betale med internasjonalt kort?", answer: "Ja, kompatible internasjonale kort (Visa, Mastercard, American Express og Diners Club) aksepteres via Bold." },
        { id: "cash", question: "Kan jeg betale kontant?", answer: "Ja, du kan betale kontant i colombianske pesos (COP) i spaet." },
        { id: "pay-in-advance", question: "Kan jeg betale på forhånd?", answer: "Ja. Når timen er bekreftet på WhatsApp, kan du betale med Bold-lenken og sende kvitteringen." },
        { id: "confirm-booking", question: "Hvordan bekrefter jeg bestillingen?", answer: "Bestillingen er bekreftet når teamet vårt har bekreftet dato og tid på WhatsApp." },
        { id: "which-massage", question: "Hvilken massasje bør jeg velge?", answer: "Avslappende for ro, Sportsmassasje for slitne muskler, Ansiktsfukt etter sol og vind, eller Pilotspesial. Be om vurdering for Terapeutisk massasje ved konkrete plager." },
        { id: "more-than-one", question: "Kan jeg bestille for mer enn én person?", answer: "Ja, send antall personer og ønsket dag på WhatsApp." },
        { id: "where-located", question: "Hvor ligger Zen Spa?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Bruk den oppdaterte Google Maps-lenken nedenfor. Hvis du trenger hjelp til å finne inngangen, skriv til oss på WhatsApp." },
        { id: "rayo-museum", question: "Har dere flyttet?", answer: "Vi er nå på Carrera 6 # 9-70, Roldanillo. Bruk det oppdaterte kartet eller kontakt oss." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Klar for en ny dag i luften?",
      primaryCta: "Bestill din massasje",
      secondaryCta: "Se betalingsvalg",
      imageAlt: "Paragliderpilot i solnedgang over fjellene i Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Zen Spa hovedside",
      privacyLink: "Personvernerklæring",
      instagramAria: "Zen Spa på Instagram",
      whatsappAria: "Kontakt Zen Spa på WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Fra COP 100 000",
      bookCta: "Bestill på WhatsApp",
    },
  },

  ru: {
    meta: {
      title: "Массаж для пилотов параплана в Рольданильо | Zen Spa",
      description:
        "Расслабляющий, спортивный и терапевтический массаж для пилотов параплана в Рольданильо, Колумбия. Запись в WhatsApp, оплата онлайн или в спа.",
    },
    nav: {
      services: "Массажи",
      gallery: "Интерьер",
      location: "Локация",
      faq: "Вопросы",
      book: "Записаться",
      languageLabel: "Выбрать язык",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
    },
    hero: {
      eyebrow: "ROLDANILLO · КОЛУМБИЯ",
      identity: "FLY & RECOVER",
      h1Line1: "Массаж и восстановление",
      h1Line2: "для пилотов параплана",
      subheadline:
        "После часов в небе подарите телу отдых. Запишитесь на массаж после полётов в Рольданильо.",
      primaryCta: "Записаться в WhatsApp",
      secondaryCta: "Смотреть массажи",
      microcopy: "От COP 100 000 за сеанс",
      scrollLabel: "Листать",
      imageAlt: "Пилот параплана летит на закате над горами и зелёной долиной Рольданильо, Колумбия",
      whatsappGeneralMessage:
        "Здравствуйте, Zen Spa! Я пилот параплана в Рольданильо и хотел бы записаться на массаж. Какие окна у вас свободны? — Fly & Recover",
    },
    connection: {
      eyebrow: "ЗАБОТА ПОСЛЕ ПОЛЁТА",
      title: "Долгий полёт сегодня?",
      body: "Часы в подвеске, переходы со снаряжением и дни на солнце требуют передышки. Уделите внимание плечам, спине, ногам и коже перед следующим лётным днём.",
      imageAlt: "Сеанс массажа спины в спокойном кабинете Zen Spa в Рольданильо",
      areas: {
        neck: "Шея и плечи",
        back: "Расслабление спины",
        legs: "Уставшие ноги",
        facial: "Увлажнение лица",
      },
    },
    servicesSection: {
      eyebrow: "МЕНЮ ПОСЛЕ ПОЛЁТОВ",
      title: "Выберите уход после полёта",
      subtitle: "Итоговые цены в колумбийских песо (COP). Подтвердите время в WhatsApp, затем оплатите онлайн или в спа.",
      finalPriceNote: "Финальная цена · Без доплат за карту",
      currencyLabel: "Валюта для ориентира",
      approxDisclaimer: "Ориентировочный расчёт. Итоговое списание всегда происходит в COP.",
      payByCardCta: "Оплатить картой",
      separatePriceLabel: "По отдельности:",
      saveLabel: "Экономия",
      assessmentNotice: "Перед оплатой требуется предварительная консультация и подтверждение Zen Spa.",
      alreadyPaidBanner: "Уже оплатили через Bold?",
      alreadyPaidCta: "Я уже оплатил",
      items: {
        relaxing: {
          name: "Расслабляющий массаж",
          description:
            "Мягкий массаж всего тела, чтобы выдохнуть после долгого дня в воздухе. Плавные движения и спокойная атмосфера помогают замедлиться.",
          primaryCta: "Записаться в WhatsApp",
          imageAlt: "Расслабляющий массаж спины в тихом кабинете Zen Spa",
          whatsappMessage:
            "Здравствуйте, Zen Spa! Хочу записаться на Расслабляющий массаж (Relaxing Massage) за COP 100 000. Какие часы свободны? — Fly & Recover",
          paidConfirmationMessage:
            "Здравствуйте, Zen Spa! Я оплатил Расслабляющий массаж (COP 100 000) и отправляю скриншот подтверждения для проверки записи. — Fly & Recover",
        },
        sports: {
          name: "Спортивный массаж",
          description:
            "Сфокусированный массаж зон, которые больше всего нагружаются в лётные дни. Расскажите, где вы чувствуете напряжение, и мы адаптируем сеанс.",
          primaryCta: "Записаться в WhatsApp",
          imageAlt: "Спортивный ручной массаж плеч и спины в Zen Spa",
          whatsappMessage:
            "Здравствуйте, Zen Spa! Хочу записаться на Спортивный массаж (Sports Massage) за COP 130 000. Какие часы доступны? — Fly & Recover",
          paidConfirmationMessage:
            "Здравствуйте, Zen Spa! Я оплатил Спортивный массаж (COP 130 000) и отправляю скриншот подтверждения для проверки записи. — Fly & Recover",
        },
        therapeutic: {
          name: "Терапевтический массаж",
          description:
            "Персональный сеанс для конкретных зон дискомфорта. Предварительная консультация поможет определить, подходит ли вам этот массаж.",
          badge: "Требуется предварительная оценка",
          primaryCta: "Запросить оценку",
          imageAlt: "Мастер Zen Spa проводит индивидуальный массаж",
          whatsappMessage:
            "Здравствуйте, Zen Spa! Интересует Терапевтический массаж (COP 150 000). Хотел бы пройти предварительную оценку перед записью. — Fly & Recover",
          paidConfirmationMessage:
            "Здравствуйте, Zen Spa! После предварительной оценки я оплатил Терапевтический массаж (COP 150 000) и отправляю скриншот чека. — Fly & Recover",
        },
        facial: {
          name: "Увлажнение лица",
          description:
            "Освежающее увлажнение кожи лица после долгих дней на солнце и ветру. Приятная забота о коже во время лётного сезона.",
          primaryCta: "Записаться в WhatsApp",
          imageAlt: "Освежающее увлажнение лица в Zen Spa в Рольданильо",
          whatsappMessage:
            "Здравствуйте, Zen Spa! Хочу записаться на Увлажнение лица (Facial Hydration) за COP 55 000. Какие часы свободны? — Fly & Recover",
          paidConfirmationMessage:
            "Здравствуйте, Zen Spa! Я оплатил Увлажнение лица (COP 55 000) и отправляю скриншот подтверждения для проверки записи. — Fly & Recover",
        },
        combo: {
          name: "Расслабляющий массаж + увлажнение лица",
          description:
            "Расслабьтесь на мягком массаже и завершите сеанс увлажнением лица после дня на солнце, ветру и открытом воздухе.",
          badge: "Спецпредложение для пилотов",
          primaryCta: "Записаться в WhatsApp",
          imageAlt: "Расслабляющий массаж спины в Zen Spa Рольданильо",
          secondaryImageAlt: "Увлажнение лица после полёта в Zen Spa",
          whatsappMessage:
            "Здравствуйте, Zen Spa! Хочу записаться на комплекс Расслабляющий массаж + увлажнение лица за COP 150 000. Какие часы свободны? — Fly & Recover",
          paidConfirmationMessage:
            "Здравствуйте, Zen Spa! Я оплатил комплекс Расслабляющий массаж + увлажнение лица (COP 150 000) и отправляю чек для проверки. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "ПРОСТОЙ ПРОЦЕСС",
      title: "Как записаться",
      steps: [
        { number: "01", title: "Выберите массаж", description: "Подберите сеанс под ваш лётный день." },
        { number: "02", title: "Подтвердите в WhatsApp", description: "Напишите нам напрямую для согласования времени." },
        { number: "03", title: "Оплатите онлайн или в спа", description: "После подтверждения оплатите наличными или картой в спа либо заранее через Bold." },
      ],
      note: "Вы можете оплатить наличными в спа или воспользоваться безопасными ссылками онлайн после подтверждения записи.",
    },
    payments: {
      eyebrow: "ОПЛАТА",
      title: "Гибкие способы оплаты",
      subtitle: "Международные карты принимаются через Bold.",
      cardsNote: "Оплата картами проходит исключительно через официальную страницу Bold.",
      issuerNote: "Окончательная авторизация зависит от вашего банка-эмитента и платёжного процессора.",
      cashLabel: "Наличные (COP)",
      cashNote: "Оплата колумбийскими песо прямо в спа.",
      localTransferLabel: "Местные переводы в Колумбии",
      localTransferNote: "Реквизиты Nequi и Bancolombia предоставляются по запросу в WhatsApp.",
      localTransferCta: "Запросить реквизиты в WhatsApp",
      localTransferWhatsappMessage:
        "Здравствуйте, Zen Spa! Пришлите, пожалуйста, инструкции по оплате через Nequi или Bancolombia после подтверждения времени. — Fly & Recover",
    },
    modal: {
      closeAria: "Закрыть окно оплаты",
      eyebrow: "БЕЗОПАСНАЯ ОНЛАЙН-ОПЛАТА",
      finalAmountLabel: "Итоговая сумма в COP",
      acceptedCardsLabel: "Карты, принимаемые через Bold",
      standardHeading: "Вы уже подтвердили время визита?",
      standardBody:
        "Пожалуйста, сначала согласуйте дату и время с Zen Spa. После оплаты отправьте скриншот подтверждения в WhatsApp.",
      therapeuticHeading: "Требуется предварительная оценка и запись",
      therapeuticBody:
        "Для Терапевтического массажа необходима предварительная оценка со специалистом Zen Spa. Переходите к оплате только после согласования.",
      therapeuticCheckboxLabel:
        "Подтверждаю, что Zen Spa провело предварительную оценку и подтвердило время записи.",
      confirmWhatsappCta: "Уточнить время в WhatsApp",
      continuePaymentCta: "Время подтверждено — Перейти к оплате",
      continueTherapeuticCta: "Оценка и время подтверждены — Оплатить",
      alreadyPaidHeading: "Оплата в Bold завершена?",
      alreadyPaidBody:
        "Нажмите ниже, чтобы открыть WhatsApp, и вручную прикрепите скриншот чека Bold для проверки.",
      privacyTip: "Для вашей безопасности отправляйте только чек об оплате и скрывайте лишние финансовые данные.",
      alreadyPaidCta: "Я уже оплатил",
      verificationNote:
        "Важно: переход по ссылке не подтверждает запись автоматически. Zen Spa проверяет каждый платёж в Bold и подтверждает запись в WhatsApp.",
    },
    gallery: {
      eyebrow: "ZEN SPA · ROLDANILLO",
      title: "Внутри Zen Spa",
      subtitle: "Велнес-процедуры и внимательный индивидуальный уход в Zen Spa.",
      prevAria: "Предыдущее фото",
      nextAria: "Следующее фото",
      closeLightboxAria: "Закрыть просмотр",
      zoomAria: "Увеличить фото",
      captions: {
        terapeuta: { alt: "Мастер Zen Spa во время массажа в Рольданильо", caption: "Внимательный индивидуальный подход" },
        espalda: { alt: "Массаж спины и плеч в Zen Spa", caption: "Облегчение для спины и плеч" },
        "cabina-individual": { alt: "Приватный кабинет в Zen Spa", caption: "Уютный отдельный кабинет" },
        "cabina-doble": { alt: "Двухместный кабинет с тёплым светом в Zen Spa", caption: "Тёплый двухместный кабинет" },
        piedras: { alt: "Расслабляющий массаж спины в Zen Spa", caption: "Спокойный отдых без спешки" },
        capilar: { alt: "Расслабляющий массаж головы в Zen Spa", caption: "Расслабление головы и шеи" },
      },
    },
    location: {
      eyebrow: "НОВАЯ ЛОКАЦИЯ",
      title: "Как найти нас в Рольданильо",
      addressLabel: "Актуальный официальный адрес",
      accessInstructions:
        "Используйте обновлённую ссылку на Google Maps ниже. Если нужна помощь с поиском входа, напишите нам в WhatsApp.",
      videoCaption: "Используйте обновлённую ссылку на Google Maps ниже. Если нужна помощь с поиском входа, напишите нам в WhatsApp.",
      videoAria: "Используйте обновлённую ссылку на Google Maps ниже. Если нужна помощь с поиском входа, напишите нам в WhatsApp.",
      getDirectionsCta: "Проложить маршрут",
      askDirectionsCta: "Уточнить маршрут в WhatsApp",
      whatsappDirectionsMessage:
        "Здравствуйте, Zen Spa! Подскажите, пожалуйста, как добраться до вашего текущего адреса в Рольданильо? — Fly & Recover",
      relocationTitle: "Мы переехали!",
      relocationBody:
        "Наш новый адрес: Carrera 6 # 9-70, Roldanillo. Используйте обновлённую карту или свяжитесь с нами.",
      mapTitle: "Zen Spa Bienestar — Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia",
    },
    faq: {
      eyebrow: "ПОЛЕЗНО ЗНАТЬ",
      title: "Частые вопросы",
      subtitle: "Ответы на основные вопросы пилотов перед записью.",
      items: [
        { id: "advance", question: "Нужно ли записываться заранее?", answer: "Да, рекомендуем сначала написать в WhatsApp, чтобы подтвердить свободное время." },
        { id: "after-flying", question: "Можно ли записаться на массаж после полётов?", answer: "Да. Напишите нам в WhatsApp желаемый день и время — мы сообщим о доступных окнах." },
        { id: "international-card", question: "Можно ли оплатить международной картой?", answer: "Да, совместимые международные карты (Visa, Mastercard, American Express и Diners Club) принимаются через Bold." },
        { id: "cash", question: "Можно ли оплатить наличными?", answer: "Да, можно оплатить наличными в колумбийских песо (COP) прямо в спа." },
        { id: "pay-in-advance", question: "Можно ли оплатить заранее?", answer: "Да. После подтверждения времени в WhatsApp вы можете оплатить по ссылке Bold и отправить скриншот чека." },
        { id: "confirm-booking", question: "Как подтвердить запись?", answer: "Запись считается подтверждённой после того, как наша команда подтвердит дату и время в WhatsApp." },
        { id: "which-massage", question: "Какой массаж выбрать?", answer: "Расслабляющий — для мягкого отдыха, Спортивный — для нагруженных мышц, Увлажнение лица — после солнца и ветра, или комплекс для пилотов. При конкретном дискомфорте запросите оценку для Терапевтического массажа." },
        { id: "more-than-one", question: "Можно ли записаться для нескольких человек?", answer: "Да, напишите в WhatsApp количество человек и желаемый день." },
        { id: "where-located", question: "Где находится Zen Spa?", answer: "Carrera 6 # 9-70, Roldanillo, Valle del Cauca, Colombia. Используйте обновлённую ссылку на Google Maps ниже. Если нужна помощь с поиском входа, напишите нам в WhatsApp." },
        { id: "rayo-museum", question: "Вы переехали?", answer: "Наш новый адрес: Carrera 6 # 9-70, Roldanillo. Используйте обновлённую карту или свяжитесь с нами." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Готовы к новому дню в небе?",
      primaryCta: "Записаться на массаж",
      secondaryCta: "Способы оплаты",
      imageAlt: "Пилот параплана на закате над горами Рольданильо",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Колумбия",
      mainSiteLink: "Основной сайт Zen Spa",
      privacyLink: "Политика конфиденциальности",
      instagramAria: "Zen Spa в Instagram",
      whatsappAria: "Связаться с Zen Spa в WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "От COP 100 000",
      bookCta: "Записаться в WhatsApp",
    },
  },
};
