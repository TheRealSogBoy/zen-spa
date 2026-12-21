import type { PilotServiceId } from "../config";

export interface ServiceTranslation {
  name: string;
  description: string;
  badge?: string;
  primaryCta: string;
  imageAlt: string;
  secondaryImageAlt?: string;
  whatsappMessage: string;
  paidConfirmationMessage: string;
}

export interface FaqItemTranslation {
  id: string;
  question: string;
  answer: string;
}

export interface PilotTranslation {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    gallery: string;
    location: string;
    faq: string;
    book: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    identity: string;
    h1Line1: string;
    h1Line2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    microcopy: string;
    scrollLabel: string;
    imageAlt: string;
    whatsappGeneralMessage: string;
  };
  connection: {
    eyebrow: string;
    title: string;
    body: string;
    imageAlt: string;
    areas: {
      neck: string;
      back: string;
      legs: string;
      facial: string;
    };
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    finalPriceNote: string;
    currencyLabel: string;
    approxDisclaimer: string;
    payByCardCta: string;
    separatePriceLabel: string;
    saveLabel: string;
    assessmentNotice: string;
    alreadyPaidBanner: string;
    alreadyPaidCta: string;
    items: Record<PilotServiceId, ServiceTranslation>;
  };
  howToBook: {
    eyebrow: string;
    title: string;
    steps: [
      { number: string; title: string; description: string },
      { number: string; title: string; description: string },
      { number: string; title: string; description: string },
    ];
    note: string;
  };
  payments: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cardsNote: string;
    issuerNote: string;
    cashLabel: string;
    cashNote: string;
    localTransferLabel: string;
    localTransferNote: string;
    localTransferCta: string;
    localTransferWhatsappMessage: string;
  };
  modal: {
    closeAria: string;
    eyebrow: string;
    finalAmountLabel: string;
    acceptedCardsLabel: string;
    standardHeading: string;
    standardBody: string;
    therapeuticHeading: string;
    therapeuticBody: string;
    therapeuticCheckboxLabel: string;
    confirmWhatsappCta: string;
    continuePaymentCta: string;
    continueTherapeuticCta: string;
    alreadyPaidHeading: string;
    alreadyPaidBody: string;
    privacyTip: string;
    alreadyPaidCta: string;
    verificationNote: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prevAria: string;
    nextAria: string;
    closeLightboxAria: string;
    zoomAria: string;
    captions: Record<string, { alt: string; caption: string }>;
  };
  location: {
    eyebrow: string;
    title: string;
    addressLabel: string;
    accessInstructions: string;
    videoCaption: string;
    videoAria: string;
    getDirectionsCta: string;
    askDirectionsCta: string;
    whatsappDirectionsMessage: string;
    relocationTitle: string;
    relocationBody: string;
    mapTitle: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItemTranslation[];
  };
  closing: {
    eyebrow: string;
    title: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  footer: {
    locationLine: string;
    mainSiteLink: string;
    privacyLink: string;
    instagramAria: string;
    whatsappAria: string;
    copyright: string;
  };
  mobileBar: {
    fromLabel: string;
    bookCta: string;
  };
}
