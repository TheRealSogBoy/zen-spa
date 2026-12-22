import type { PilotTranslation } from "./types";

export const EN_ES_FR_DE: Record<"en" | "es" | "fr" | "de", PilotTranslation> = {
  en: {
    meta: {
      title: "Massage for Paragliding Pilots in Roldanillo | Zen Spa",
      description:
        "Relaxing, sports and therapeutic massages for paragliding pilots in Roldanillo, Colombia. Book on WhatsApp and pay online or at the spa.",
    },
    nav: {
      services: "Massages",
      gallery: "Inside",
      location: "Location",
      faq: "FAQ",
      book: "Book",
      languageLabel: "Select language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Massage & Recovery",
      h1Line2: "for Paragliding Pilots",
      subheadline:
        "After hours in the air, give your body a break. Find your post-flight massage in Roldanillo.",
      primaryCta: "Book on WhatsApp",
      secondaryCta: "Explore massages",
      microcopy: "From COP 100,000 per massage",
      scrollLabel: "Scroll",
      imageAlt: "Paragliding pilot flying at sunset above the mountains and green valley of Roldanillo, Colombia",
      whatsappGeneralMessage:
        "Hi Zen Spa! I'm a paragliding pilot visiting Roldanillo. I'd like to book a massage. What times do you have available? — Fly & Recover",
    },
    connection: {
      eyebrow: "POST-FLIGHT CARE",
      title: "Long flight today?",
      body: "Hours in your harness, long walks with your gear and days in the sun can leave you ready for a break. Make time for your shoulders, back, legs and skin before your next flying day.",
      imageAlt: "Back massage session in a calm treatment room at Zen Spa in Roldanillo",
      areas: {
        neck: "Neck & shoulders",
        back: "Back relaxation",
        legs: "Tired legs",
        facial: "Facial hydration",
      },
    },
    servicesSection: {
      eyebrow: "POST-FLIGHT MENU",
      title: "Choose your post-flight experience",
      subtitle: "Final prices in Colombian pesos (COP). Confirm your preferred time on WhatsApp, then pay online or at the spa.",
      finalPriceNote: "Final price · No extra card fees",
      currencyLabel: "Display currency",
      approxDisclaimer: "Approximate reference only. Final charge is always processed in COP.",
      payByCardCta: "Pay by card",
      separatePriceLabel: "Separately:",
      saveLabel: "Save",
      assessmentNotice: "Requires prior assessment and confirmation from Zen Spa before paying.",
      alreadyPaidBanner: "Already completed your Bold payment?",
      alreadyPaidCta: "I've already paid",
      items: {
        relaxing: {
          name: "Relaxing Massage",
          description:
            "A gentle, full-body massage to unwind after a long day in the air. Slow movements and a calm atmosphere help you settle into a quieter pace.",
          primaryCta: "Book on WhatsApp",
          imageAlt: "Relaxing back massage with warm stones in a quiet Zen Spa room",
          whatsappMessage:
            "Hi Zen Spa! I'd like to book a Relaxing Massage for COP 100,000. Could you please let me know your available times? — Fly & Recover",
          paidConfirmationMessage:
            "Hi Zen Spa! I've completed my payment for the Relaxing Massage (COP 100,000). I'm sending my payment confirmation screenshot to verify my booking. — Fly & Recover",
        },
        sports: {
          name: "Sports Massage",
          description:
            "A focused massage for the areas that work hardest during your flying days. Tell us where you feel the most muscle tension so we can tailor your session.",
          primaryCta: "Book on WhatsApp",
          imageAlt: "Focused manual sports massage technique on shoulders and back at Zen Spa",
          whatsappMessage:
            "Hi Zen Spa! I'd like to book a Sports Massage for COP 130,000. Could you please let me know your available times? — Fly & Recover",
          paidConfirmationMessage:
            "Hi Zen Spa! I've completed my payment for the Sports Massage (COP 130,000). I'm sending my payment confirmation screenshot to verify my booking. — Fly & Recover",
        },
        therapeutic: {
          name: "Therapeutic Massage",
          description:
            "A personalized session for specific areas of discomfort. A prior assessment helps us determine whether this massage is suitable for you.",
          badge: "Prior assessment required",
          primaryCta: "Request an assessment",
          imageAlt: "Therapist performing a personalized massage session at Zen Spa San Esteban",
          whatsappMessage:
            "Hi Zen Spa! I'm interested in the Therapeutic Massage for COP 150,000. I'd like to request an assessment before booking. — Fly & Recover",
          paidConfirmationMessage:
            "Hi Zen Spa! After our prior assessment, I've completed my payment for the Therapeutic Massage (COP 150,000). I'm sending my payment confirmation screenshot to verify my booking. — Fly & Recover",
        },
        facial: {
          name: "Facial Hydration",
          description:
            "A refreshing facial hydration session after long days exposed to sun and wind. A little extra care for your skin during the flying season.",
          primaryCta: "Book on WhatsApp",
          imageAlt: "Refreshing facial hydration mask treatment at Zen Spa in Roldanillo",
          whatsappMessage:
            "Hi Zen Spa! I'd like to book a Facial Hydration session for COP 55,000. Could you please let me know your available times? — Fly & Recover",
          paidConfirmationMessage:
            "Hi Zen Spa! I've completed my payment for the Facial Hydration session (COP 55,000). I'm sending my payment confirmation screenshot to verify my booking. — Fly & Recover",
        },
        combo: {
          name: "Relaxing Massage + Facial Hydration",
          description:
            "Unwind with a relaxing massage and finish with a facial hydration session after a day in the sun, wind and open air.",
          badge: "Pilot's Special",
          primaryCta: "Book on WhatsApp",
          imageAlt: "Relaxing full-back massage at Zen Spa Roldanillo",
          secondaryImageAlt: "Post-flight facial hydration treatment at Zen Spa",
          whatsappMessage:
            "Hi Zen Spa! I'd like to book the Relaxing Massage + Facial Hydration experience for COP 150,000. What times are available? — Fly & Recover",
          paidConfirmationMessage:
            "Hi Zen Spa! I've completed my payment for the Relaxing Massage + Facial Hydration experience (COP 150,000). I'm sending my payment confirmation screenshot to verify my booking. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "SIMPLE FLOW",
      title: "How to book",
      steps: [
        {
          number: "01",
          title: "Choose your massage",
          description: "Pick the experience that fits your day—from a relaxing pause to focused sports recovery or facial hydration.",
        },
        {
          number: "02",
          title: "Confirm your appointment on WhatsApp",
          description: "Message us directly so our team can confirm available times and answer any questions.",
        },
        {
          number: "03",
          title: "Pay online or at the spa",
          description: "Once your time is confirmed, pay in cash or card at the spa, or ahead of time with our Bold links.",
        },
      ],
      note: "You can pay in cash at the spa or use our secure online payment links after confirming your appointment.",
    },
    payments: {
      eyebrow: "PAYMENTS",
      title: "Flexible payment options",
      subtitle: "International cards accepted through Bold.",
      cardsNote: "Credit and debit cards processed securely via Bold official checkout—never stored on Zen Spa.",
      issuerNote: "Final authorization depends on your card issuer and the payment processor.",
      cashLabel: "Cash (COP)",
      cashNote: "Pay in Colombian pesos directly at the spa.",
      localTransferLabel: "Local transfers in Colombia",
      localTransferNote: "Nequi and Bancolombia transfer details are shared directly on WhatsApp upon request.",
      localTransferCta: "Ask for transfer details on WhatsApp",
      localTransferWhatsappMessage:
        "Hi Zen Spa! Could you please share your Nequi or Bancolombia payment instructions once we confirm my appointment? — Fly & Recover",
    },
    modal: {
      closeAria: "Close payment window",
      eyebrow: "SECURE ONLINE PAYMENT",
      finalAmountLabel: "Final amount in COP",
      acceptedCardsLabel: "Accepted cards via Bold",
      standardHeading: "Have you already confirmed your appointment?",
      standardBody:
        "Please confirm your preferred date and time with Zen Spa before paying. After completing your payment, send us a screenshot of your payment confirmation on WhatsApp.",
      therapeuticHeading: "Prior assessment and appointment required",
      therapeuticBody:
        "Therapeutic Massage requires a prior assessment with Zen Spa to confirm suitability and schedule. Please proceed to payment only after our team has completed your assessment and confirmed your time.",
      therapeuticCheckboxLabel:
        "I confirm that Zen Spa has already completed my assessment and confirmed my appointment time.",
      confirmWhatsappCta: "Confirm availability on WhatsApp",
      continuePaymentCta: "I've confirmed my appointment — Continue to payment",
      continueTherapeuticCta: "Assessment & time confirmed — Continue to payment",
      alreadyPaidHeading: "Finished paying on Bold?",
      alreadyPaidBody:
        "Tap below to open WhatsApp with your details, then manually attach the screenshot of your Bold payment confirmation so our team can verify it.",
      privacyTip: "For your privacy, share only the payment receipt and hide any unnecessary financial details.",
      alreadyPaidCta: "I've already paid",
      verificationNote:
        "Note: Completing or opening a checkout link does not automatically confirm a booking. Zen Spa verifies every payment directly in Bold and confirms your appointment on WhatsApp.",
    },
    gallery: {
      eyebrow: "SAN ESTEBAN LOCATION",
      title: "Inside Zen Spa",
      subtitle: "Real spaces and hands-on care at our new San Esteban location in Roldanillo.",
      prevAria: "Previous photo",
      nextAria: "Next photo",
      closeLightboxAria: "Close photo viewer",
      zoomAria: "View full photo",
      captions: {
        terapeuta: {
          alt: "Zen Spa therapist providing attentive massage care in Roldanillo",
          caption: "Attentive, personalized care",
        },
        espalda: {
          alt: "Back and shoulder massage session at Zen Spa",
          caption: "Shoulder and back relief",
        },
        "cabina-individual": {
          alt: "Private single treatment cabin prepared at Zen Spa San Esteban",
          caption: "Private individual cabin",
        },
        "cabina-doble": {
          alt: "Double cabin with warm ambient lighting at Zen Spa",
          caption: "Warm double treatment room",
        },
        piedras: {
          alt: "Relaxing back session with warm stones at Zen Spa",
          caption: "Unhurried relaxation",
        },
        capilar: {
          alt: "Soothing scalp and head massage at Zen Spa",
          caption: "Head & neck calm",
        },
      },
    },
    location: {
      eyebrow: "NEW LOCATION",
      title: "Find us in Roldanillo",
      addressLabel: "Current official address",
      accessInstructions:
        "Look for the pink Zen Spa sign and the round black sign. Enter through the white door below the sign and take the stairs to the second floor.",
      videoCaption: "How to spot the entrance from the street",
      videoAria: "Short vertical video showing Zen Spa entrance sign, white doorway and stairs to the second floor",
      getDirectionsCta: "Get directions",
      askDirectionsCta: "Ask for directions on WhatsApp",
      whatsappDirectionsMessage:
        "Hi Zen Spa! Could you please send me directions to your San Esteban location in Roldanillo? — Fly & Recover",
      relocationTitle: "We've moved!",
      relocationBody:
        "If you visited us before on Calle 8 near the Rayo Museum, please note that we relocated to San Esteban after the earthquake. We look forward to welcoming you at our new location.",
      mapTitle: "Zen Spa Bienestar location map in Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "GOOD TO KNOW",
      title: "Frequently asked questions",
      subtitle: "Everything visiting pilots usually ask before booking.",
      items: [
        {
          id: "advance",
          question: "Do I need to book in advance?",
          answer:
            "Yes, we recommend messaging us on WhatsApp first to confirm available times before heading over or paying online.",
        },
        {
          id: "after-flying",
          question: "Can I book a massage after flying?",
          answer:
            "Yes. Send us a WhatsApp message with the day and time you'd like to come and our team will let you know current availability.",
        },
        {
          id: "international-card",
          question: "Can I pay with an international card?",
          answer:
            "Yes. Compatible international credit and debit cards (Visa, Mastercard, American Express and Diners Club) are accepted through Bold. Final authorization depends on your card issuer and the payment processor.",
        },
        {
          id: "cash",
          question: "Can I pay in cash?",
          answer:
            "Yes, you can pay in cash in Colombian pesos (COP) directly at the spa.",
        },
        {
          id: "pay-in-advance",
          question: "Can I pay in advance?",
          answer:
            "Yes. Once Zen Spa confirms your appointment time on WhatsApp, you can pay ahead of time using the Bold link for your selected service and send us a screenshot of your confirmation.",
        },
        {
          id: "confirm-booking",
          question: "How do I confirm my booking?",
          answer:
            "Your booking is confirmed once our team replies and confirms your date and time on WhatsApp. If you pay online via Bold, send us the receipt screenshot so we can verify the transaction in Bold.",
        },
        {
          id: "which-massage",
          question: "Which massage should I choose?",
          answer:
            "Choose Relaxing Massage to unwind gently, Sports Massage to focus on areas that worked hardest while flying, Facial Hydration for sun and wind care, or the Pilot's Special combo. For specific discomfort, message us to request an assessment for Therapeutic Massage.",
        },
        {
          id: "more-than-one",
          question: "Can I book for more than one person?",
          answer:
            "Yes, we can check availability for two or more people. Please message us on WhatsApp with the number of pilots and your preferred day so we can coordinate.",
        },
        {
          id: "where-located",
          question: "Where is Zen Spa located?",
          answer:
            "We are at Carrera 15 B # 6-59, Urbanización San Esteban, second floor, Roldanillo, Valle del Cauca, Colombia. Look for the round Zen Spa sign, enter through the white doorway and take the stairs up.",
        },
        {
          id: "rayo-museum",
          question: "Are you still near the Rayo Museum?",
          answer:
            "No—if you visited us before on Calle 8 near the Rayo Museum, we relocated to our new space in Urbanización San Esteban after the earthquake. Tap 'Get directions' above for the current pin.",
        },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Ready for another day in the sky?",
      primaryCta: "Book your massage",
      secondaryCta: "View payment options",
      imageAlt: "Paragliding pilot soaring at sunset over Roldanillo mountains",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Main Zen Spa website",
      privacyLink: "Privacy Policy",
      instagramAria: "Zen Spa on Instagram",
      whatsappAria: "Contact Zen Spa on WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "From COP 100,000",
      bookCta: "Book on WhatsApp",
    },
  },

  es: {
    meta: {
      title: "Masajes para pilotos de parapente en Roldanillo | Zen Spa",
      description:
        "Masajes relajantes, deportivos y terapéuticos para pilotos de parapente en Roldanillo, Colombia. Reserva por WhatsApp y paga en línea o en el spa.",
    },
    nav: {
      services: "Masajes",
      gallery: "El spa",
      location: "Ubicación",
      faq: "Preguntas",
      book: "Reservar",
      languageLabel: "Seleccionar idioma",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIA",
      identity: "FLY & RECOVER",
      h1Line1: "Masajes y descanso",
      h1Line2: "para pilotos de parapente",
      subheadline:
        "Después de horas en el aire, dale una pausa a tu cuerpo. Encuentra tu masaje post-vuelo en Roldanillo.",
      primaryCta: "Reservar por WhatsApp",
      secondaryCta: "Ver masajes",
      microcopy: "Desde $100.000 COP por masaje",
      scrollLabel: "Explorar",
      imageAlt: "Piloto de parapente volando al atardecer sobre las montañas y el valle verde de Roldanillo, Colombia",
      whatsappGeneralMessage:
        "¡Hola, Zen Spa! Soy piloto de parapente y estoy en Roldanillo. Me gustaría reservar un masaje. ¿Qué horarios tienen disponibles? — Fly & Recover",
    },
    connection: {
      eyebrow: "DESPUÉS DE VOLAR",
      title: "¿Vuelo largo hoy?",
      body: "Horas en el arnés, caminatas con tu equipo y días bajo el sol te dejan listo para un descanso. Dedica tiempo a tus hombros, espalda, piernas y piel antes de tu próximo día de vuelo.",
      imageAlt: "Sesión de masaje de espalda en una cabina tranquila de Zen Spa en Roldanillo",
      areas: {
        neck: "Cuello y hombros",
        back: "Descanso de espalda",
        legs: "Piernas cansadas",
        facial: "Hidratación facial",
      },
    },
    servicesSection: {
      eyebrow: "MENÚ POST-VUELO",
      title: "Elige tu experiencia después de volar",
      subtitle: "Precios finales en pesos colombianos (COP). Confirma tu horario por WhatsApp y paga en línea o en el spa.",
      finalPriceNote: "Precio final · Sin recargos por tarjeta",
      currencyLabel: "Moneda de referencia",
      approxDisclaimer: "Valor aproximado de referencia. El cobro final siempre se realiza en COP.",
      payByCardCta: "Pagar con tarjeta",
      separatePriceLabel: "Por separado:",
      saveLabel: "Ahorra",
      assessmentNotice: "Requiere valoración y confirmación previa de Zen Spa antes de pagar.",
      alreadyPaidBanner: "¿Ya realizaste tu pago en Bold?",
      alreadyPaidCta: "Ya realicé el pago",
      items: {
        relaxing: {
          name: "Masaje relajante",
          description:
            "Un masaje corporal suave para desconectarte después de un largo día en el aire. Movimientos pausados y un ambiente tranquilo para bajar el ritmo.",
          primaryCta: "Reservar por WhatsApp",
          imageAlt: "Masaje relajante de espalda en una cabina tranquila de Zen Spa",
          whatsappMessage:
            "¡Hola, Zen Spa! Soy piloto de parapente y me gustaría reservar un Masaje relajante de $100.000 COP. ¿Qué horarios tienen disponibles? — Fly & Recover",
          paidConfirmationMessage:
            "¡Hola, Zen Spa! Ya realicé el pago del Masaje relajante ($100.000 COP). Envío mi captura del comprobante para verificar la reserva. — Fly & Recover",
        },
        sports: {
          name: "Masaje deportivo",
          description:
            "Un masaje enfocado en las zonas que más trabajan durante tus jornadas de vuelo. Cuéntanos dónde sientes mayor tensión muscular para adaptar tu sesión.",
          primaryCta: "Reservar por WhatsApp",
          imageAlt: "Masaje deportivo manual enfocado en hombros y espalda en Zen Spa",
          whatsappMessage:
            "¡Hola, Zen Spa! Soy piloto de parapente y estoy en Roldanillo. Me gustaría reservar un Masaje deportivo de $130.000 COP. ¿Qué horarios tienen disponibles? — Fly & Recover",
          paidConfirmationMessage:
            "¡Hola, Zen Spa! Ya realicé el pago del Masaje deportivo ($130.000 COP). Envío mi captura del comprobante para verificar la reserva. — Fly & Recover",
        },
        therapeutic: {
          name: "Masaje terapéutico",
          description:
            "Una sesión personalizada para molestias puntuales. Una valoración previa nos permite definir si este masaje es el adecuado para ti.",
          badge: "Requiere valoración previa",
          primaryCta: "Solicitar valoración",
          imageAlt: "Terapeuta de Zen Spa realizando una sesión personalizada en la sede San Esteban",
          whatsappMessage:
            "¡Hola, Zen Spa! Me interesa el Masaje terapéutico de $150.000 COP. Quisiera solicitar una valoración previa antes de reservar. — Fly & Recover",
          paidConfirmationMessage:
            "¡Hola, Zen Spa! Tras nuestra valoración previa, ya realicé el pago del Masaje terapéutico ($150.000 COP). Envío mi captura del comprobante para verificar la reserva. — Fly & Recover",
        },
        facial: {
          name: "Hidratación facial",
          description:
            "Una sesión refrescante de hidratación facial después de jornadas largas bajo el sol y el viento. Un cuidado extra para tu piel durante la temporada de vuelo.",
          primaryCta: "Reservar por WhatsApp",
          imageAlt: "Tratamiento refrescante de hidratación facial en Zen Spa Roldanillo",
          whatsappMessage:
            "¡Hola, Zen Spa! Me gustaría reservar una Hidratación facial de $55.000 COP. ¿Qué horarios tienen disponibles? — Fly & Recover",
          paidConfirmationMessage:
            "¡Hola, Zen Spa! Ya realicé el pago de la Hidratación facial ($55.000 COP). Envío mi captura del comprobante para verificar la reserva. — Fly & Recover",
        },
        combo: {
          name: "Masaje relajante + hidratación facial",
          description:
            "Desconéctate con un masaje relajante y finaliza con una sesión de hidratación facial después de un día de sol, viento y aire libre.",
          badge: "Especial para pilotos",
          primaryCta: "Reservar por WhatsApp",
          imageAlt: "Masaje relajante de espalda completa en Zen Spa Roldanillo",
          secondaryImageAlt: "Hidratación facial después de volar en Zen Spa",
          whatsappMessage:
            "¡Hola, Zen Spa! Me gustaría reservar la experiencia Masaje relajante + hidratación facial por $150.000 COP. ¿Qué horarios tienen disponibles? — Fly & Recover",
          paidConfirmationMessage:
            "¡Hola, Zen Spa! Ya realicé el pago de la experiencia Masaje relajante + hidratación facial ($150.000 COP). Envío mi captura del comprobante para verificar la reserva. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "PROCESO SIMPLE",
      title: "Cómo reservar",
      steps: [
        {
          number: "01",
          title: "Elige tu masaje",
          description: "Selecciona el servicio ideal para tu día: descanso suave, enfoque deportivo o hidratación facial.",
        },
        {
          number: "02",
          title: "Confirma tu cita por WhatsApp",
          description: "Escríbenos directamente para confirmar disponibilidad y resolver cualquier inquietud.",
        },
        {
          number: "03",
          title: "Paga en línea o en el spa",
          description: "Cuando tu horario esté confirmado, paga en efectivo o tarjeta en el spa, o por adelantado con Bold.",
        },
      ],
      note: "Puedes pagar en efectivo en el spa o usar nuestros enlaces seguros de pago en línea después de confirmar tu cita.",
    },
    payments: {
      eyebrow: "MEDIOS DE PAGO",
      title: "Opciones de pago flexibles",
      subtitle: "Aceptamos tarjetas internacionales a través de Bold.",
      cardsNote: "Pagos con tarjetas crédito y débito procesados exclusivamente en el checkout oficial de Bold.",
      issuerNote: "La autorización final depende del banco emisor de tu tarjeta y del procesador de pagos.",
      cashLabel: "Efectivo (COP)",
      cashNote: "Paga en pesos colombianos directamente en el spa.",
      localTransferLabel: "Transferencias en Colombia",
      localTransferNote: "Las instrucciones para pagar por Nequi o Bancolombia se entregan por WhatsApp al confirmar tu cita.",
      localTransferCta: "Pedir datos por WhatsApp",
      localTransferWhatsappMessage:
        "¡Hola, Zen Spa! ¿Me comparten por favor las instrucciones de pago por Nequi o Bancolombia cuando confirmemos mi cita? — Fly & Recover",
    },
    modal: {
      closeAria: "Cerrar ventana de pago",
      eyebrow: "PAGO SEGURO EN LÍNEA",
      finalAmountLabel: "Valor final en COP",
      acceptedCardsLabel: "Tarjetas aceptadas vía Bold",
      standardHeading: "¿Ya confirmaste tu cita?",
      standardBody:
        "Por favor confirma tu fecha y horario con Zen Spa antes de pagar. Después de completar el pago, envíanos una captura del comprobante por WhatsApp.",
      therapeuticHeading: "Requiere valoración y horario confirmado",
      therapeuticBody:
        "El Masaje terapéutico requiere valoración previa con Zen Spa para confirmar si es adecuado y acordar el horario. Continúa al pago solo después de haber realizado tu valoración y tener tu cita acordada.",
      therapeuticCheckboxLabel:
        "Confirmo que Zen Spa ya realizó mi valoración previa y acordamos el horario de la cita.",
      confirmWhatsappCta: "Confirmar disponibilidad por WhatsApp",
      continuePaymentCta: "Ya confirmé mi cita — Continuar al pago",
      continueTherapeuticCta: "Valoración y horario confirmados — Continuar al pago",
      alreadyPaidHeading: "¿Ya completaste el pago en Bold?",
      alreadyPaidBody:
        "Toca el botón para abrir WhatsApp con tus datos y adjunta manualmente la captura de tu comprobante de Bold para que el equipo lo verifique.",
      privacyTip: "Por tu privacidad, comparte únicamente el comprobante y oculta cualquier dato financiero innecesario.",
      alreadyPaidCta: "Ya realicé el pago",
      verificationNote:
        "Importante: Abrir un enlace o pulsar 'Ya realicé el pago' no confirma la cita automáticamente. Zen Spa verifica cada transacción directamente en Bold y te confirma por WhatsApp.",
    },
    gallery: {
      eyebrow: "SEDE SAN ESTEBAN",
      title: "Conoce Zen Spa",
      subtitle: "Espacios reales y atención profesional en nuestra sede actual en San Esteban, Roldanillo.",
      prevAria: "Foto anterior",
      nextAria: "Siguiente foto",
      closeLightboxAria: "Cerrar galería",
      zoomAria: "Ampliar fotografía",
      captions: {
        terapeuta: {
          alt: "Terapeuta de Zen Spa realizando un masaje en Roldanillo",
          caption: "Atención cálida y profesional",
        },
        espalda: {
          alt: "Sesión de masaje de espalda y hombros en Zen Spa",
          caption: "Alivio para espalda y hombros",
        },
        "cabina-individual": {
          alt: "Cabina privada individual preparada en Zen Spa San Esteban",
          caption: "Cabina individual privada",
        },
        "cabina-doble": {
          alt: "Cabina doble con iluminación cálida en Zen Spa",
          caption: "Ambiente cálido en cabina doble",
        },
        piedras: {
          alt: "Masaje relajante de espalda en Zen Spa",
          caption: "Descanso sin afanes",
        },
        capilar: {
          alt: "Masaje capilar relajante en Zen Spa",
          caption: "Calma para cabeza y cuello",
        },
      },
    },
    location: {
      eyebrow: "NUEVA SEDE",
      title: "Encuéntranos en Roldanillo",
      addressLabel: "Dirección oficial actual",
      accessInstructions:
        "Identifica nuestro letrero rosado de Zen Spa y el aviso circular negro. Ingresa por la puerta blanca ubicada debajo del letrero y sube al segundo piso.",
      videoCaption: "Así se ve el acceso desde la calle",
      videoAria: "Video vertical mostrando el aviso redondo de Zen Spa, la puerta blanca y las escaleras al segundo piso",
      getDirectionsCta: "Cómo llegar",
      askDirectionsCta: "Pedir indicaciones por WhatsApp",
      whatsappDirectionsMessage:
        "¡Hola, Zen Spa! ¿Me pueden compartir cómo llegar a su sede en San Esteban, Roldanillo? — Fly & Recover",
      relocationTitle: "¡Nos trasladamos!",
      relocationBody:
        "Si nos visitaste anteriormente en la Calle 8, cerca del Museo Rayo, queremos contarte que, después del terremoto, nos trasladamos a nuestra nueva sede en San Esteban. ¡Nos encantará recibirte de nuevo!",
      mapTitle: "Mapa de ubicación de Zen Spa Bienestar en Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "INFORMACIÓN ÚTIL",
      title: "Preguntas frecuentes",
      subtitle: "Lo que los pilotos suelen preguntar antes de agendar.",
      items: [
        {
          id: "advance",
          question: "¿Necesito reservar con anticipación?",
          answer:
            "Sí, te recomendamos escribirnos primero por WhatsApp para confirmar los horarios disponibles antes de venir o pagar en línea.",
        },
        {
          id: "after-flying",
          question: "¿Puedo agendar un masaje después de volar?",
          answer:
            "Sí. Escríbenos por WhatsApp indicando el día y la hora en la que te gustaría venir para confirmarte nuestra disponibilidad.",
        },
        {
          id: "international-card",
          question: "¿Puedo pagar con tarjeta internacional?",
          answer:
            "Sí. Aceptamos tarjetas internacionales compatibles (Visa, Mastercard, American Express y Diners Club) mediante Bold. La autorización final depende del banco emisor y del procesador.",
        },
        {
          id: "cash",
          question: "¿Puedo pagar en efectivo?",
          answer:
            "Sí, puedes pagar en efectivo en pesos colombianos (COP) directamente en el spa.",
        },
        {
          id: "pay-in-advance",
          question: "¿Puedo pagar por adelantado?",
          answer:
            "Sí. Una vez Zen Spa confirme tu horario por WhatsApp, puedes usar el enlace de Bold del servicio elegido y enviarnos la captura del comprobante.",
        },
        {
          id: "confirm-booking",
          question: "¿Cómo confirmo mi reserva?",
          answer:
            "Tu reserva queda confirmada cuando nuestro equipo te confirma fecha y hora por WhatsApp. Si pagas con Bold, envíanos el comprobante para verificar el pago directamente en Bold.",
        },
        {
          id: "which-massage",
          question: "¿Qué masaje debo elegir?",
          answer:
            "Elige Masaje relajante para bajar el ritmo, Masaje deportivo para enfocarte en las zonas que más trabajaron volando, Hidratación facial para sol y viento, o el combinado Especial para pilotos. Para molestias puntuales, escríbenos y solicita valoración para el Masaje terapéutico.",
        },
        {
          id: "more-than-one",
          question: "¿Puedo reservar para más de una persona?",
          answer:
            "Sí, podemos revisar disponibilidad para dos o más personas. Escríbenos por WhatsApp contándonos cuántos pilotos son y qué día prefieren.",
        },
        {
          id: "where-located",
          question: "¿Dónde está ubicado Zen Spa?",
          answer:
            "Estamos en Carrera 15 B # 6-59, Urbanización San Esteban, segundo piso, Roldanillo, Valle del Cauca, Colombia. Busca el aviso redondo de Zen Spa, entra por la puerta blanca y sube al segundo piso.",
        },
        {
          id: "rayo-museum",
          question: "¿Siguen cerca del Museo Rayo?",
          answer:
            "No. Si nos visitaste antes en la Calle 8 cerca del Museo Rayo, después del terremoto nos trasladamos a nuestra nueva sede en Urbanización San Esteban. Usa el botón 'Cómo llegar' para abrir la ubicación actual.",
        },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "¿Listo para otro día en el cielo?",
      primaryCta: "Reserva tu masaje",
      secondaryCta: "Ver opciones de pago",
      imageAlt: "Piloto de parapente volando al atardecer sobre las montañas de Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombia",
      mainSiteLink: "Sitio principal de Zen Spa",
      privacyLink: "Políticas de Privacidad",
      instagramAria: "Zen Spa en Instagram",
      whatsappAria: "Contactar a Zen Spa por WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Desde $100.000 COP",
      bookCta: "Reservar por WhatsApp",
    },
  },

  fr: {
    meta: {
      title: "Massage pour pilotes de parapente à Roldanillo | Zen Spa",
      description:
        "Massages relaxants, sportifs et thérapeutiques pour pilotes de parapente à Roldanillo, Colombie. Réservez sur WhatsApp et payez en ligne ou au spa.",
    },
    nav: {
      services: "Massages",
      gallery: "Le spa",
      location: "Accès",
      faq: "FAQ",
      book: "Réserver",
      languageLabel: "Choisir la langue",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
    },
    hero: {
      eyebrow: "ROLDANILLO · COLOMBIE",
      identity: "FLY & RECOVER",
      h1Line1: "Massage & Récupération",
      h1Line2: "pour pilotes de parapente",
      subheadline:
        "Après des heures en vol, accordez une vraie pause à votre corps. Trouvez votre massage après-vol à Roldanillo.",
      primaryCta: "Réserver sur WhatsApp",
      secondaryCta: "Découvrir les massages",
      microcopy: "À partir de COP 100 000 par massage",
      scrollLabel: "Défiler",
      imageAlt: "Pilote de parapente volant au coucher du soleil au-dessus des montagnes de Roldanillo, Colombie",
      whatsappGeneralMessage:
        "Bonjour Zen Spa ! Je suis pilote de parapente à Roldanillo et j'aimerais réserver un massage. Quels créneaux avez-vous de disponibles ? — Fly & Recover",
    },
    connection: {
      eyebrow: "SOIN APRÈS-VOL",
      title: "Long vol aujourd'hui ?",
      body: "Les heures en sellette, les marches avec votre matériel et le soleil donnent envie d'une pause. Prenez soin de vos épaules, de votre dos, de vos jambes et de votre peau avant votre prochaine journée de vol.",
      imageAlt: "Séance de massage du dos dans une cabine calme de Zen Spa à Roldanillo",
      areas: {
        neck: "Nuque & épaules",
        back: "Détente du dos",
        legs: "Jambes fatiguées",
        facial: "Hydratation du visage",
      },
    },
    servicesSection: {
      eyebrow: "CARTE APRÈS-VOL",
      title: "Choisissez votre expérience après-vol",
      subtitle: "Tarifs définitifs en pesos colombiens (COP). Confirmez votre créneau sur WhatsApp puis payez en ligne ou sur place.",
      finalPriceNote: "Prix final · Sans frais de carte supplémentaires",
      currencyLabel: "Devise d'affichage",
      approxDisclaimer: "Référence approximative uniquement. Le paiement final est toujours effectué en COP.",
      payByCardCta: "Payer par carte",
      separatePriceLabel: "Séparément :",
      saveLabel: "Économisez",
      assessmentNotice: "Évaluation et confirmation préalables par Zen Spa requises avant le paiement.",
      alreadyPaidBanner: "Vous avez déjà payé sur Bold ?",
      alreadyPaidCta: "J'ai déjà payé",
      items: {
        relaxing: {
          name: "Massage relaxant",
          description:
            "Un massage doux du corps entier pour décompresser après une longue journée en l'air. Des gestes lents dans une atmosphère apaisante.",
          primaryCta: "Réserver sur WhatsApp",
          imageAlt: "Massage relaxant du dos dans une cabine paisible de Zen Spa",
          whatsappMessage:
            "Bonjour Zen Spa ! Je souhaite réserver un Massage relaxant à COP 100 000. Quels sont vos créneaux disponibles ? — Fly & Recover",
          paidConfirmationMessage:
            "Bonjour Zen Spa ! J'ai effectué le paiement pour le Massage relaxant (COP 100 000). Je vous envoie la capture du reçu pour vérifier ma réservation. — Fly & Recover",
        },
        sports: {
          name: "Massage sportif",
          description:
            "Un massage ciblé sur les zones les plus sollicitées pendant vos journées de vol. Indiquez-nous vos zones de tension pour adapter la séance.",
          primaryCta: "Réserver sur WhatsApp",
          imageAlt: "Massage sportif manuel ciblé sur les épaules et le dos chez Zen Spa",
          whatsappMessage:
            "Bonjour Zen Spa ! Je souhaite réserver un Massage sportif à COP 130 000. Quels créneaux avez-vous ? — Fly & Recover",
          paidConfirmationMessage:
            "Bonjour Zen Spa ! J'ai effectué le paiement pour le Massage sportif (COP 130 000). Je vous envoie la capture du reçu pour vérifier ma réservation. — Fly & Recover",
        },
        therapeutic: {
          name: "Massage thérapeutique",
          description:
            "Une séance personnalisée pour une gêne ciblée. Une évaluation préalable nous permet de vérifier si ce massage vous convient.",
          badge: "Évaluation préalable requise",
          primaryCta: "Demander une évaluation",
          imageAlt: "Praticienne de Zen Spa réalisant une séance personnalisée à San Esteban",
          whatsappMessage:
            "Bonjour Zen Spa ! Le Massage thérapeutique à COP 150 000 m'intéresse. J'aimerais demander une évaluation préalable avant de réserver. — Fly & Recover",
          paidConfirmationMessage:
            "Bonjour Zen Spa ! Suite à notre évaluation préalable, j'ai réglé le Massage thérapeutique (COP 150 000). Je vous envoie la capture du reçu pour vérification. — Fly & Recover",
        },
        facial: {
          name: "Hydratation du visage",
          description:
            "Une séance rafraîchissante d'hydratation après de longues journées exposées au soleil et au vent. Un soin doux pour votre peau pendant la saison de vol.",
          primaryCta: "Réserver sur WhatsApp",
          imageAlt: "Soin d'hydratation du visage rafraîchissant chez Zen Spa à Roldanillo",
          whatsappMessage:
            "Bonjour Zen Spa ! Je souhaite réserver une Hydratation du visage à COP 55 000. Quels créneaux sont disponibles ? — Fly & Recover",
          paidConfirmationMessage:
            "Bonjour Zen Spa ! J'ai effectué le paiement pour l'Hydratation du visage (COP 55 000). Voici la capture du reçu pour vérifier ma réservation. — Fly & Recover",
        },
        combo: {
          name: "Massage relaxant + hydratation du visage",
          description:
            "Détendez-vous avec un massage relaxant et terminez par une hydratation du visage après une journée au soleil, au vent et en plein air.",
          badge: "Spécial pilotes",
          primaryCta: "Réserver sur WhatsApp",
          imageAlt: "Massage relaxant du dos chez Zen Spa Roldanillo",
          secondaryImageAlt: "Soin d'hydratation du visage après le vol chez Zen Spa",
          whatsappMessage:
            "Bonjour Zen Spa ! Je souhaite réserver l'expérience Massage relaxant + hydratation du visage à COP 150 000. Quels créneaux sont disponibles ? — Fly & Recover",
          paidConfirmationMessage:
            "Bonjour Zen Spa ! J'ai effectué le paiement pour Massage relaxant + hydratation du visage (COP 150 000). Je vous envoie la capture du reçu pour vérification. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "PARCOURS SIMPLE",
      title: "Comment réserver",
      steps: [
        {
          number: "01",
          title: "Choisissez votre massage",
          description: "Sélectionnez la séance qui correspond à votre journée de vol.",
        },
        {
          number: "02",
          title: "Confirmez votre créneau sur WhatsApp",
          description: "Écrivez-nous directement pour confirmer l'horaire et poser vos questions.",
        },
        {
          number: "03",
          title: "Payez en ligne ou au spa",
          description: "Une fois votre créneau confirmé, payez en espèces ou par carte au spa, ou en ligne via Bold.",
        },
      ],
      note: "Vous pouvez payer en espèces au spa ou utiliser nos liens de paiement sécurisés après confirmation de votre rendez-vous.",
    },
    payments: {
      eyebrow: "PAIEMENT",
      title: "Options de paiement flexibles",
      subtitle: "Cartes internationales acceptées via Bold.",
      cardsNote: "Cartes bancaires traitées uniquement via la page sécurisée officielle de Bold.",
      issuerNote: "L'autorisation finale dépend de votre banque émettrice et du processeur de paiement.",
      cashLabel: "Espèces (COP)",
      cashNote: "Règlement en pesos colombiens directement au spa.",
      localTransferLabel: "Virements locaux en Colombie",
      localTransferNote: "Les coordonnées Nequi et Bancolombia sont communiquées sur WhatsApp sur demande.",
      localTransferCta: "Demander les instructions sur WhatsApp",
      localTransferWhatsappMessage:
        "Bonjour Zen Spa ! Pouvez-vous m'envoyer les instructions Nequi ou Bancolombia une fois le créneau confirmé ? — Fly & Recover",
    },
    modal: {
      closeAria: "Fermer la fenêtre de paiement",
      eyebrow: "PAIEMENT SÉCURISÉ EN LIGNE",
      finalAmountLabel: "Montant final en COP",
      acceptedCardsLabel: "Cartes acceptées via Bold",
      standardHeading: "Avez-vous déjà confirmé votre rendez-vous ?",
      standardBody:
        "Veuillez confirmer la date et l'heure avec Zen Spa avant de payer. Après le paiement, envoyez-nous une capture de votre reçu sur WhatsApp.",
      therapeuticHeading: "Évaluation préalable et rendez-vous requis",
      therapeuticBody:
        "Le Massage thérapeutique nécessite une évaluation préalable avec Zen Spa. Ne procédez au paiement qu'après confirmation de l'évaluation et de l'horaire.",
      therapeuticCheckboxLabel:
        "Je confirme que Zen Spa a effectué mon évaluation préalable et confirmé mon horaire.",
      confirmWhatsappCta: "Confirmer la disponibilité sur WhatsApp",
      continuePaymentCta: "Rendez-vous confirmé — Continuer vers le paiement",
      continueTherapeuticCta: "Évaluation & horaire confirmés — Continuer",
      alreadyPaidHeading: "Paiement effectué sur Bold ?",
      alreadyPaidBody:
        "Appuyez ci-dessous pour ouvrir WhatsApp puis joignez manuellement la capture de votre reçu Bold afin que notre équipe le vérifie.",
      privacyTip: "Pour votre confidentialité, partagez uniquement le reçu et masquez toute donnée financière inutile.",
      alreadyPaidCta: "J'ai déjà payé",
      verificationNote:
        "Remarque : Ouvrir un lien de paiement ne confirme pas automatiquement le rendez-vous. Zen Spa vérifie chaque paiement dans Bold et confirme sur WhatsApp.",
    },
    gallery: {
      eyebrow: "SITE DE SAN ESTEBAN",
      title: "À l'intérieur de Zen Spa",
      subtitle: "Des espaces authentiques et une attention soignée dans notre établissement de San Esteban à Roldanillo.",
      prevAria: "Photo précédente",
      nextAria: "Photo suivante",
      closeLightboxAria: "Fermer la visionneuse",
      zoomAria: "Agrandir la photo",
      captions: {
        terapeuta: { alt: "Praticienne Zen Spa pendant un massage à Roldanillo", caption: "Accueil attentif et soigné" },
        espalda: { alt: "Massage du dos et des épaules chez Zen Spa", caption: "Détente dos et épaules" },
        "cabina-individual": { alt: "Cabine individuelle privée à Zen Spa San Esteban", caption: "Cabine individuelle calme" },
        "cabina-doble": { alt: "Cabine double lumineuse chez Zen Spa", caption: "Cabine double chaleureuse" },
        piedras: { alt: "Séance relaxante du dos chez Zen Spa", caption: "Pause tout en douceur" },
        capilar: { alt: "Massage crânien relaxant chez Zen Spa", caption: "Calme tête & nuque" },
      },
    },
    location: {
      eyebrow: "NOUVELLE ADRESSE",
      title: "Nous trouver à Roldanillo",
      addressLabel: "Adresse officielle actuelle",
      accessInstructions:
        "Repérez l'enseigne rose Zen Spa et le panneau rond noir. Entrez par la porte blanche située sous l'enseigne et montez au deuxième étage.",
      videoCaption: "Repérer l'entrée depuis la rue",
      videoAria: "Vidéo verticale montrant l'enseigne ronde Zen Spa, la porte blanche et l'escalier vers le deuxième étage",
      getDirectionsCta: "Itinéraire",
      askDirectionsCta: "Demander l'accès sur WhatsApp",
      whatsappDirectionsMessage:
        "Bonjour Zen Spa ! Pouvez-vous m'envoyer les indications pour votre adresse à San Esteban, Roldanillo ? — Fly & Recover",
      relocationTitle: "Nous avons déménagé !",
      relocationBody:
        "Si vous nous aviez déjà visités sur la Calle 8 près du Musée Rayo, sachez que nous avons déménagé à San Esteban après le séisme. Nous serons ravis de vous accueillir à notre nouvelle adresse.",
      mapTitle: "Carte de Zen Spa Bienestar à Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "INFOS PRATIQUES",
      title: "Questions fréquentes",
      subtitle: "Les réponses essentielles pour les pilotes de passage.",
      items: [
        { id: "advance", question: "Dois-je réserver à l'avance ?", answer: "Oui, nous recommandons d'écrire sur WhatsApp pour confirmer nos disponibilités avant de venir ou de payer en ligne." },
        { id: "after-flying", question: "Puis-je réserver un massage après avoir volé ?", answer: "Oui. Contactez-nous sur WhatsApp avec le jour et l'heure souhaités et notre équipe vous indiquera les créneaux disponibles." },
        { id: "international-card", question: "Puis-je payer avec une carte internationale ?", answer: "Oui, les cartes internationales compatibles (Visa, Mastercard, American Express et Diners Club) sont acceptées via Bold. L'autorisation dépend de votre banque et du processeur." },
        { id: "cash", question: "Puis-je payer en espèces ?", answer: "Oui, vous pouvez régler en espèces en pesos colombiens (COP) directement au spa." },
        { id: "pay-in-advance", question: "Puis-je payer à l'avance ?", answer: "Oui. Après confirmation de votre rendez-vous sur WhatsApp, vous pouvez payer via le lien Bold correspondant et nous envoyer la capture du reçu." },
        { id: "confirm-booking", question: "Comment confirmer ma réservation ?", answer: "Votre rendez-vous est confirmé dès que notre équipe vous le valide sur WhatsApp. En cas de paiement Bold, envoyez la capture pour vérification." },
        { id: "which-massage", question: "Quel massage choisir ?", answer: "Choisissez le Massage relaxant pour décompresser, le Massage sportif pour les zones sollicitées en vol, l'Hydratation du visage contre le soleil et le vent, ou la formule combinée. Pour une gêne spécifique, demandez une évaluation pour le Massage thérapeutique." },
        { id: "more-than-one", question: "Puis-je réserver pour plusieurs personnes ?", answer: "Oui, nous pouvons vérifier nos disponibilités pour plusieurs pilotes. Écrivez-nous sur WhatsApp en précisant le nombre de personnes et le jour souhaité." },
        { id: "where-located", question: "Où se situe Zen Spa ?", answer: "Carrera 15 B # 6-59, Urbanización San Esteban, 2e étage, Roldanillo, Valle del Cauca, Colombie. Cherchez l'enseigne ronde Zen Spa, entrez par la porte blanche et montez l'escalier." },
        { id: "rayo-museum", question: "Êtes-vous toujours près du Musée Rayo ?", answer: "Non, après le séisme nous avons déménagé de la Calle 8 vers notre nouvelle adresse à Urbanización San Esteban. Utilisez le bouton Itinéraire ci-dessus." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Prêt pour une nouvelle journée dans le ciel ?",
      primaryCta: "Réserver votre massage",
      secondaryCta: "Voir les moyens de paiement",
      imageAlt: "Pilote de parapente au coucher du soleil au-dessus de Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Colombie",
      mainSiteLink: "Site principal Zen Spa",
      privacyLink: "Politique de confidentialité",
      instagramAria: "Zen Spa sur Instagram",
      whatsappAria: "Contacter Zen Spa sur WhatsApp",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Dès COP 100 000",
      bookCta: "Réserver sur WhatsApp",
    },
  },

  de: {
    meta: {
      title: "Massage für Gleitschirmpiloten in Roldanillo | Zen Spa",
      description:
        "Entspannungs-, Sport- und therapeutische Massagen für Gleitschirmpiloten in Roldanillo, Kolumbien. Über WhatsApp buchen und online oder im Spa bezahlen.",
    },
    nav: {
      services: "Massagen",
      gallery: "Einblicke",
      location: "Anfahrt",
      faq: "FAQ",
      book: "Buchen",
      languageLabel: "Sprache wählen",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
    },
    hero: {
      eyebrow: "ROLDANILLO · KOLUMBIEN",
      identity: "FLY & RECOVER",
      h1Line1: "Massage & Erholung",
      h1Line2: "für Gleitschirmpiloten",
      subheadline:
        "Gönn deinem Körper nach Stunden in der Luft eine Pause. Deine Post-Flight-Massage in Roldanillo.",
      primaryCta: "Per WhatsApp buchen",
      secondaryCta: "Massagen ansehen",
      microcopy: "Ab COP 100.000 pro Massage",
      scrollLabel: "Scrollen",
      imageAlt: "Gleitschirmpilot bei Sonnenuntergang über den Bergen und dem grünen Tal von Roldanillo, Kolumbien",
      whatsappGeneralMessage:
        "Hallo Zen Spa! Ich bin Gleitschirmpilot in Roldanillo und möchte gerne eine Massage buchen. Welche Zeiten sind verfügbar? — Fly & Recover",
    },
    connection: {
      eyebrow: "NACH DEM FLUG",
      title: "Langer Flug heute?",
      body: "Stunden im Gurtzeug, lange Wege mit der Ausrüstung und Tage in der Sonne machen bereit für eine Pause. Schenk deinen Schultern, deinem Rücken, deinen Beinen und deiner Haut Zeit vor dem nächsten Flugtag.",
      imageAlt: "Rückenmassage in einer ruhigen Kabine im Zen Spa in Roldanillo",
      areas: {
        neck: "Nacken & Schultern",
        back: "Rückenentspannung",
        legs: "Müde Beine",
        facial: "Gesichtspflege",
      },
    },
    servicesSection: {
      eyebrow: "POST-FLIGHT-ANGEBOT",
      title: "Wähle dein Erlebnis nach dem Flug",
      subtitle: "Endpreise in kolumbianischen Pesos (COP). Termin per WhatsApp bestätigen und online oder vor Ort bezahlen.",
      finalPriceNote: "Endpreis · Keine zusätzlichen Kartengebühren",
      currencyLabel: "Anzeigewährung",
      approxDisclaimer: "Unverbindlicher Richtwert. Die Abrechnung erfolgt immer in COP.",
      payByCardCta: "Mit Karte zahlen",
      separatePriceLabel: "Einzeln:",
      saveLabel: "Spare",
      assessmentNotice: "Vorherige Einschätzung und Terminbestätigung durch Zen Spa vor Zahlung erforderlich.",
      alreadyPaidBanner: "Bereits über Bold bezahlt?",
      alreadyPaidCta: "Ich habe bereits bezahlt",
      items: {
        relaxing: {
          name: "Entspannungsmassage",
          description:
            "Eine sanfte Ganzkörpermassage zum Abschalten nach einem langen Tag in der Luft. Ruhige Griffe und entspannte Atmosphäre lassen dich herunterfahren.",
          primaryCta: "Per WhatsApp buchen",
          imageAlt: "Entspannende Rückenmassage in einem ruhigen Raum im Zen Spa",
          whatsappMessage:
            "Hallo Zen Spa! Ich möchte eine Entspannungsmassage (Relaxing Massage) für COP 100.000 buchen. Welche Zeiten sind frei? — Fly & Recover",
          paidConfirmationMessage:
            "Hallo Zen Spa! Ich habe die Entspannungsmassage (COP 100.000) bezahlt und sende den Zahlungsbeleg zur Prüfung meiner Buchung. — Fly & Recover",
        },
        sports: {
          name: "Sportmassage",
          description:
            "Eine gezielte Massage für die Bereiche, die beim Fliegen am meisten gefordert sind. Sag uns, wo du die größte Spannung spürst, damit wir die Sitzung anpassen.",
          primaryCta: "Per WhatsApp buchen",
          imageAlt: "Gezielte manuelle Sportmassage an Schultern und Rücken im Zen Spa",
          whatsappMessage:
            "Hallo Zen Spa! Ich möchte eine Sportmassage (Sports Massage) für COP 130.000 buchen. Welche Zeiten habt ihr frei? — Fly & Recover",
          paidConfirmationMessage:
            "Hallo Zen Spa! Ich habe die Sportmassage (COP 130.000) bezahlt und sende meinen Zahlungsbeleg zur Prüfung meiner Buchung. — Fly & Recover",
        },
        therapeutic: {
          name: "Therapeutische Massage",
          description:
            "Eine individuelle Sitzung für bestimmte Beschwerden. Eine kurze Vorab-Einschätzung hilft uns zu klären, ob diese Massage für dich geeignet ist.",
          badge: "Vorab-Einschätzung erforderlich",
          primaryCta: "Einschätzung anfragen",
          imageAlt: "Therapeutin bei einer individuellen Massage im Zen Spa San Esteban",
          whatsappMessage:
            "Hallo Zen Spa! Ich interessiere mich für die Therapeutische Massage (COP 150.000) und möchte vor der Buchung eine kurze Einschätzung anfragen. — Fly & Recover",
          paidConfirmationMessage:
            "Hallo Zen Spa! Nach unserer Vorab-Einschätzung habe ich die Therapeutische Massage (COP 150.000) bezahlt und sende meinen Beleg zur Prüfung. — Fly & Recover",
        },
        facial: {
          name: "Gesichts-Hydratation",
          description:
            "Eine erfrischende Feuchtigkeitspflege nach langen Tagen in Sonne und Wind. Eine wohltuende Extraportion Pflege für deine Haut in der Flugsaison.",
          primaryCta: "Per WhatsApp buchen",
          imageAlt: "Erfrischende Gesichts-Hydratation im Zen Spa in Roldanillo",
          whatsappMessage:
            "Hallo Zen Spa! Ich möchte eine Gesichts-Hydratation (Facial Hydration) für COP 55.000 buchen. Welche Zeiten sind verfügbar? — Fly & Recover",
          paidConfirmationMessage:
            "Hallo Zen Spa! Ich habe die Gesichts-Hydratation (COP 55.000) bezahlt und sende meinen Zahlungsbeleg zur Prüfung. — Fly & Recover",
        },
        combo: {
          name: "Entspannungsmassage + Gesichts-Hydratation",
          description:
            "Entspanne bei einer wohltuenden Massage und runde sie mit einer erfrischenden Gesichtspflege nach einem Tag in Sonne, Wind und Luft ab.",
          badge: "Piloten-Special",
          primaryCta: "Per WhatsApp buchen",
          imageAlt: "Entspannende Rückenmassage im Zen Spa Roldanillo",
          secondaryImageAlt: "Gesichts-Hydratation nach dem Fliegen im Zen Spa",
          whatsappMessage:
            "Hallo Zen Spa! Ich möchte das Paket Entspannungsmassage + Gesichts-Hydratation für COP 150.000 buchen. Welche Zeiten sind verfügbar? — Fly & Recover",
          paidConfirmationMessage:
            "Hallo Zen Spa! Ich habe das Paket Entspannungsmassage + Gesichts-Hydratation (COP 150.000) bezahlt und sende den Beleg zur Prüfung. — Fly & Recover",
        },
      },
    },
    howToBook: {
      eyebrow: "EINFACHER ABLAUF",
      title: "So buchst du",
      steps: [
        { number: "01", title: "Massage wählen", description: "Wähle das Erlebnis, das zu deinem Flugtag passt." },
        { number: "02", title: "Termin per WhatsApp bestätigen", description: "Schreib uns direkt, damit unser Team freie Zeiten bestätigt." },
        { number: "03", title: "Online oder im Spa zahlen", description: "Nach Terminbestätigung bar oder per Karte im Spa oder vorab über Bold zahlen." },
      ],
      note: "Du kannst bar im Spa bezahlen oder nach der Terminbestätigung unsere sicheren Online-Zahlungslinks nutzen.",
    },
    payments: {
      eyebrow: "ZAHLUNGSMETHODEN",
      title: "Flexible Zahlungsoptionen",
      subtitle: "Internationale Karten über Bold akzeptiert.",
      cardsNote: "Kredit- und Debitkarten werden sicher über den offiziellen Bold-Checkout verarbeitet.",
      issuerNote: "Die endgültige Autorisierung hängt von deiner kartenausgebenden Bank und dem Zahlungsdienstleister ab.",
      cashLabel: "Bargeld (COP)",
      cashNote: "Bezahlung in kolumbianischen Pesos direkt im Spa.",
      localTransferLabel: "Lokale Überweisungen in Kolumbien",
      localTransferNote: "Daten für Nequi oder Bancolombia senden wir auf Anfrage per WhatsApp.",
      localTransferCta: "Überweisungsdaten per WhatsApp anfragen",
      localTransferWhatsappMessage:
        "Hallo Zen Spa! Könnt ihr mir nach Terminbestätigung bitte die Daten für Nequi oder Bancolombia senden? — Fly & Recover",
    },
    modal: {
      closeAria: "Zahlungsfenster schließen",
      eyebrow: "SICHERE ONLINE-ZAHLUNG",
      finalAmountLabel: "Endbetrag in COP",
      acceptedCardsLabel: "Akzeptierte Karten über Bold",
      standardHeading: "Hast du deinen Termin bereits bestätigt?",
      standardBody:
        "Bitte bestätige Datum und Uhrzeit vor der Zahlung mit Zen Spa. Sende uns nach der Zahlung einen Screenshot der Bestätigung per WhatsApp.",
      therapeuticHeading: "Vorab-Einschätzung und Termin erforderlich",
      therapeuticBody:
        "Für die Therapeutische Massage ist vorab eine Einschätzung durch Zen Spa nötig. Zahle bitte erst, wenn Einschätzung und Termin abgestimmt sind.",
      therapeuticCheckboxLabel:
        "Ich bestätige, dass Zen Spa meine Vorab-Einschätzung durchgeführt und den Termin bestätigt hat.",
      confirmWhatsappCta: "Verfügbarkeit per WhatsApp klären",
      continuePaymentCta: "Termin bestätigt — Weiter zur Zahlung",
      continueTherapeuticCta: "Einschätzung & Termin bestätigt — Weiter",
      alreadyPaidHeading: "Zahlung bei Bold abgeschlossen?",
      alreadyPaidBody:
        "Öffne WhatsApp über den Button unten und hänge den Screenshot deines Bold-Belegs manuell an, damit wir die Zahlung prüfen können.",
      privacyTip: "Teile zu deinem Schutz nur den Zahlungsbeleg und blende unnötige Finanzdaten aus.",
      alreadyPaidCta: "Ich habe bereits bezahlt",
      verificationNote:
        "Hinweis: Das Öffnen des Links bestätigt keinen Termin automatisch. Zen Spa prüft jede Zahlung direkt in Bold und bestätigt über WhatsApp.",
    },
    gallery: {
      eyebrow: "STANDORT SAN ESTEBAN",
      title: "Einblicke ins Zen Spa",
      subtitle: "Echte Räume und persönliche Betreuung an unserem neuen Standort in San Esteban, Roldanillo.",
      prevAria: "Vorheriges Foto",
      nextAria: "Nächstes Foto",
      closeLightboxAria: "Fotoansicht schließen",
      zoomAria: "Foto vergrößern",
      captions: {
        terapeuta: { alt: "Zen Spa Therapeutin bei einer Massage in Roldanillo", caption: "Persönliche, ruhige Betreuung" },
        espalda: { alt: "Rücken- und Schultermassage im Zen Spa", caption: "Entlastung für Rücken & Schultern" },
        "cabina-individual": { alt: "Private Einzelkabine im Zen Spa San Esteban", caption: "Private Einzelkabine" },
        "cabina-doble": { alt: "Doppelkabine mit warmem Licht im Zen Spa", caption: "Warme Doppelkabine" },
        piedras: { alt: "Entspannende Rückenmassage im Zen Spa", caption: "Ruhe ohne Eile" },
        capilar: { alt: "Wohltuende Kopfmassage im Zen Spa", caption: "Entspannung für Kopf & Nacken" },
      },
    },
    location: {
      eyebrow: "NEUER STANDORT",
      title: "So findest du uns in Roldanillo",
      addressLabel: "Aktuelle offizielle Adresse",
      accessInstructions:
        "Achte auf das rosafarbene Zen-Spa-Schild und das runde schwarze Schild. Geh durch die weiße Tür unter dem Schild und nimm die Treppe in den zweiten Stock.",
      videoCaption: "So erkennst du den Eingang von der Straße",
      videoAria: "Kurzes Hochformat-Video des runden Zen-Spa-Schilds, der weißen Tür und der Treppe in den zweiten Stock",
      getDirectionsCta: "Route öffnen",
      askDirectionsCta: "Wegbeschreibung per WhatsApp",
      whatsappDirectionsMessage:
        "Hallo Zen Spa! Könnt ihr mir bitte die Wegbeschreibung zu eurem Standort in San Esteban, Roldanillo senden? — Fly & Recover",
      relocationTitle: "Wir sind umgezogen!",
      relocationBody:
        "Falls du uns früher in der Calle 8 nahe dem Museo Rayo besucht hast: Nach dem Erdbeben sind wir nach San Esteban umgezogen. Wir freuen uns auf dich am neuen Standort.",
      mapTitle: "Standortkarte von Zen Spa Bienestar in Urbanización San Esteban, Roldanillo",
    },
    faq: {
      eyebrow: "GUT ZU WISSEN",
      title: "Häufige Fragen",
      subtitle: "Antworten auf die wichtigsten Fragen für Gastpiloten.",
      items: [
        { id: "advance", question: "Muss ich im Voraus buchen?", answer: "Ja, wir empfehlen, vorab per WhatsApp nach freien Zeiten zu fragen, bevor du vorbeikommst oder online zahlst." },
        { id: "after-flying", question: "Kann ich eine Massage nach dem Fliegen buchen?", answer: "Ja. Schreib uns einfach über WhatsApp mit deinem Wunschtag und deiner Wunschzeit, dann prüfen wir die Verfügbarkeit." },
        { id: "international-card", question: "Kann ich mit einer internationalen Karte zahlen?", answer: "Ja, kompatible internationale Karten (Visa, Mastercard, American Express und Diners Club) werden über Bold akzeptiert. Die Autorisierung hängt von Bank und Zahlungsdienstleister ab." },
        { id: "cash", question: "Kann ich bar bezahlen?", answer: "Ja, Barzahlung in kolumbianischen Pesos (COP) ist direkt im Spa möglich." },
        { id: "pay-in-advance", question: "Kann ich im Voraus bezahlen?", answer: "Ja. Sobald dein Termin per WhatsApp bestätigt ist, kannst du über den Bold-Link zahlen und uns den Beleg als Screenshot senden." },
        { id: "confirm-booking", question: "Wie bestätige ich meine Buchung?", answer: "Deine Buchung ist bestätigt, sobald unser Team Datum und Uhrzeit per WhatsApp bestätigt. Bei Online-Zahlung prüfen wir den Beleg direkt in Bold." },
        { id: "which-massage", question: "Welche Massage soll ich wählen?", answer: "Entspannungsmassage zum Abschalten, Sportmassage für stark beanspruchte Muskelpartien, Gesichts-Hydratation nach Sonne & Wind oder das Piloten-Special. Bei gezielten Beschwerden frag vorab nach der Therapeutischen Massage." },
        { id: "more-than-one", question: "Kann ich für mehr als eine Person buchen?", answer: "Ja, wir prüfen gern die Verfügbarkeit für zwei oder mehr Personen. Schreib uns per WhatsApp die Anzahl und den Wunschtag." },
        { id: "where-located", question: "Wo befindet sich Zen Spa?", answer: "Carrera 15 B # 6-59, Urbanización San Esteban, 2. Stock, Roldanillo, Valle del Cauca, Kolumbien. Rundes Zen-Spa-Schild, weiße Tür, Treppe hoch." },
        { id: "rayo-museum", question: "Seid ihr noch beim Museo Rayo?", answer: "Nein — nach dem Erdbeben sind wir von der Calle 8 nach Urbanización San Esteban umgezogen. Über 'Route öffnen' findest du den aktuellen Pin." },
      ],
    },
    closing: {
      eyebrow: "FLY & RECOVER · ROLDANILLO",
      title: "Fly. Recover. Repeat.",
      subheadline: "Bereit für einen neuen Tag in der Luft?",
      primaryCta: "Massage buchen",
      secondaryCta: "Zahlungsoptionen ansehen",
      imageAlt: "Gleitschirmpilot bei Sonnenuntergang über den Bergen von Roldanillo",
    },
    footer: {
      locationLine: "Roldanillo, Valle del Cauca · Kolumbien",
      mainSiteLink: "Zen Spa Hauptseite",
      privacyLink: "Datenschutz",
      instagramAria: "Zen Spa auf Instagram",
      whatsappAria: "Zen Spa per WhatsApp kontaktieren",
      copyright: "© 2026 Zen Spa Bienestar. Fly & Recover.",
    },
    mobileBar: {
      fromLabel: "Ab COP 100.000",
      bookCta: "Per WhatsApp buchen",
    },
  },
};
