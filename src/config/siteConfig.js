/**
 * ==============================================================================
 * CENTRALIZED INSTITUTIONAL CONFIGURATION & WHITE-LABEL BRANDING
 * ==============================================================================
 * Developed by: MTM Tech BD (https://mtmtechbd.com)
 *
 * SINGLE SOURCE OF TRUTH — HOW TO REBRAND FOR A NEW MADRASAH IN 2 MINUTES:
 * 1. Update ONLY this file (`src/config/siteConfig.js`) with the new institution's
 *    identity, contacts, address, SEO, logo/signatures, campus GPS, and copy.
 * 2. Update ONLY `src/app/globals.css` with the new institution's palette tokens
 *    and `.woff2` font declarations.
 *
 * Zero page or component files need to be modified when cloning for a new client.
 * ==============================================================================
 */

export const siteConfig = {
  dbName: process.env.MONGODB_DB_NAME || "afterschoolmaktab_ishwarganj",

  // ---------------------------------------------------------------------------
  // 1. INSTITUTION IDENTITY (After School Maktab – Ishwarganj Branch)
  // ---------------------------------------------------------------------------
  name: {
    bn: "আফটার স্কুল মাকতাব",
    en: "After School Maktab",
    ar: "مكتب ما بعد المدرسة",
    branchBn: "ইশ্বরগঞ্জ শাখা",
    branchEn: "Ishwarganj Branch",
    branchAr: "فرع إيشوارغنج",
    short: "ASM",
    shortBn: "(ইশ্বরগঞ্জ শাখা)",
    initials: "ASM",
    fullBn: "আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখা",
    fullEn: "After School Maktab – Ishwarganj Branch",
    fullAr: "مكتب ما بعد المدرسة — فرع إيشوارغنج",
    headerBn: "আফটার স্কুল মাকতাব",
    headerEn: "After School Maktab",
    upperEn: "AFTER SCHOOL MAKTAB – ISHWARGANJ",
  },

  slogan: {
    bn: "ভ্যারিটাস ফাউন্ডেশন-এর একটি উদ্যোগ",
    en: "An Initiative of Veritas Foundation",
    ar: "مبادرة من مؤسسة فيريتاس",
    taglineBn: "জ্ঞান, চরিত্র ও বিশ্বাসের ভিত্তি",
    taglineEn: "Foundation of Knowledge, Character & Faith",
    taglineAr: "أساس العلم والأخلاق والإيمان",
  },

  description: {
    bn: "স্কুলগামী শিক্ষার্থীদের জন্য কুরআন শিক্ষা, ইসলামী আদব-আখলাক, নৈতিক মূল্যবোধ এবং আরবি ভাষায় দক্ষতার মাধ্যমে গড়ে তোলা হচ্ছে জ্ঞান, চরিত্র ও বিশ্বাসের একটি শক্তিশালী ভিত্তি।",
    en: "Building a strong foundation of knowledge, character, and faith for school-going children through Quran learning, Islamic manners, moral values, and Arabic proficiency at After School Maktab – Ishwarganj Branch.",
    ar: "بناء أساس متين من العلم والأخلاق والإيمان لطلاب المدارس من خلال تعليم القرآن والآداب الإسلامية والقيم الأخلاقية واللغة العربية.",
    shortBn:
      "স্কুলগামী শিশুদের কুরআন শিক্ষা, ইসলামী আদব-আখলাক, নৈতিক মূল্যবোধ ও মৌলিক শিক্ষার দৃঢ় ভিত্তি গড়ে তুলে তাদের সুন্দর চরিত্র ও আলোকিত ভবিষ্যতের পথে এগিয়ে নিতে নিবেদিত।",
    shortEn:
      "Dedicated to nurturing school-going children with Quran education, Islamic etiquette, moral values, and a strong foundation for a bright future in Ishwarganj.",
  },

  establishedYear: {
    bn: "২০২৬",
    en: "2026",
    displayBn: "০২ মে ২০২৬",
    displayEn: "Est. May 2026",
  },

  eiin: "",
  registrationNo: {
    bn: "ইশ্বরগঞ্জ শাখা",
    en: "Ishwarganj Branch",
  },

  academicSession: {
    currentBn: "২০২৬",
    currentEn: "2026",
    currentAr: "٢٠٢٦",
    upcomingBn: "২০২৭",
    upcomingEn: "2027",
    upcomingAr: "٢٠٢٧",
  },

  idPrefixes: {
    staff: "ID NO-ASM ST-",
    teacher: "ASM-T-",
    certificateRefExample: "ASM/2026/COM-001",
  },

  // ---------------------------------------------------------------------------
  // 2. SEO, AUTH & STORAGE CONFIGURATION
  // ---------------------------------------------------------------------------
  auth: {
    trustedOrigins: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      process.env.NEXT_PUBLIC_SITE_URL || "https://afterschoolmaktab-ishwarganj.com",
    ],
  },

  storageKeys: {
    authSyncChannel: "maktab-auth-sync",
    authSyncTimestampKey: "maktab-auth-sync-timestamp",
    chunkReloadKey: "maktab_chunk_reload_ts",
    globalChunkReloadKey: "maktab_global_chunk_reload_ts",
    lifecycleReloadKey: "maktab_lifecycle_reload_ts",
    actionSkewReloadKey: "maktab_action_skew_reload_ts",
  },

  seo: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://afterschoolmaktab-ishwarganj.com",
    defaultTitle: "After School Maktab | ভ্যারিটাস ফাউন্ডেশন-এর একটি উদ্যোগ",
    titleTemplate: "%s | After School Maktab (ইশ্বরগঞ্জ শাখা)",
    ogImage: "/og-image.png",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: "After School Maktab – Ishwarganj Branch",
    locale: "bn_BD",
    keywords: [
      "After School Maktab",
      "আফটার স্কুল মাকতাব",
      "আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখা",
      "After School Maktab Ishwarganj",
      "ভ্যারিটাস ফাউন্ডেশন",
      "ইশ্বরগঞ্জ কুরআন শিক্ষা",
      "Maktab Ishwarganj",
      "Offline Quran Lessons Ishwarganj",
      "Online Quran Lessons Bangladesh",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. BRANDING, MEDIA & FONT ASSETS
  // ---------------------------------------------------------------------------
  assets: {
    logo: "/aimlogo1.png",
    favicon: "/favicon.ico",
    favicon16: "/favicon-16x16.png",
    favicon32: "/favicon-32x32.png",
    appleTouchIcon: "/apple-touch-icon.png",
    manifest: "/manifest.json",
    banner: "/banner.png",
    bannerJpeg: "/banner.jpeg",
    bannerRoutine: "/banner_routine.png",
    bannerWithLogo: "/bannerWithLogo.jpeg",
    principalSignature: "/principle's_signature.jpg",
    certificateSignature: "/principle's_signature_for_certificate.jpeg",
    controllerSignature: "/anarul.png",
    controllerSignatureAlt: "/anarul's_signature.jpg",
    sealImage: "/aimlogo1.png",
    defaultAvatar: "/default-avatar.png",
    loginBackground: "/loginBackground.png",
    registerBackground: "/bg-register.png",
    admissionFormPdfUrl: "/admission/form", // Replace with Ishwarganj PDF URL when uploaded
    fonts: {
      bornomalaRegular: "/fonts/Bornomala-Regular.woff2",
      bornomalaBold: "/fonts/Bornomala-Bold.woff2",
      ubuntuSans: "/fonts/UbuntuSans.woff2",
    },
  },

  heroSlides: [
    {
      image: "/assembly1.jpg",
      badgeBn: "শুভ উদ্বোধন · ০২ মে ২০২৬",
      badgeEn: "Grand Opening · 02 May 2026",
      badgeAr: "الافتتاح المبارك · ٠٢ مايو ٢٠٢٦",
      titleBn: "শুভ উদ্বোধন · ০২ মে ২০২৬",
      titleEn: "Grand Opening · 02 May 2026",
      titleAr: "الافتتاح المبارك · ٠٢ مايو ٢٠٢٦",
      subtitleBn: "আফটার স্কুল মাকতাবের শুভ উদ্বোধন",
      subtitleEn: "Grand Inauguration of After School Maktab",
      subtitleAr: "الافتتاح الرسمي لمكتب ما بعد المدرسة",
    },
    {
      image: "/teachers_training.jpg",
      badgeBn: "প্রধান উপদেষ্টা",
      badgeEn: "Chief Advisor",
      badgeAr: "المستشار الرئيسي",
      titleBn: "প্রধান উপদেষ্টা",
      titleEn: "Chief Advisor",
      titleAr: "المستشار الرئيسي",
      subtitleBn: "প্রফেসর ডক্টর ফজলে ইলাহী",
      subtitleEn: "Professor Dr. Fazle Elahi",
      subtitleAr: "الأستاذ الدكتور فضل إلهي",
    },
    {
      image: "/nice_campas.jpg",
      badgeBn: "অভিভাবকদের জন্য সেমিনার",
      badgeEn: "Guardians Seminar",
      badgeAr: "ندوة أولياء الأمور",
      titleBn: "অভিভাবকদের জন্য সেমিনার",
      titleEn: "Seminar for Guardians",
      titleAr: "ندوة لأولياء الأمور",
      subtitleBn: "ইসলামের আলোকে গুড প্যারেন্টিং",
      subtitleEn: "Good Parenting in the Light of Islam",
      subtitleAr: "التربية الصالحة في ضوء الإسلام",
    },
  ],

  // ---------------------------------------------------------------------------
  // 4. CONTACT & LOCATION INFO (UPDATE ISHWARGANJ BRANCH PLACEHOLDERS HERE)
  // ---------------------------------------------------------------------------
  contacts: {
    // TODO: Replace Ishwarganj Branch phone, email, and domain in this single block
    phone: ["[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]"],
    phoneBn: ["[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]"],
    primaryPhone: "[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]",
    primaryPhoneIntl: "[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]",
    primaryPhoneBn: "[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]",
    officePhone: "[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]",
    officePhoneBn: "[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]",
    whatsapp: "01XXXXXXXXX",
    whatsappRaw: "8801XXXXXXXXX",
    whatsappBn: "[ইশ্বরগঞ্জ শাখার ফোন নম্বর বসান]",
    email: "[ইশ্বরগঞ্জ শাখার ইমেইল বসান]",
    emailHref: "mailto:ishwarganj@afterschoolmaktab.com",
    website: "https://afterschoolmaktab-ishwarganj.com",
    domain: "afterschoolmaktab-ishwarganj.com",
    portalEmailDomain:
      process.env.NEXT_PUBLIC_PORTAL_EMAIL_DOMAIN || "portal.maktab.local",
  },

  address: {
    // TODO: Replace with exact Ishwarganj branch street address
    bn: "[ইশ্বরগঞ্জ শাখার ঠিকানা বসান], ইশ্বরগঞ্জ, ময়মনসিংহ।",
    prospectusBn: "[ইশ্বরগঞ্জ শাখার ঠিকানা বসান], ইশ্বরগঞ্জ, ময়মনসিংহ।",
    en: "[Enter Ishwarganj Branch Address], Ishwarganj, Mymensingh, Bangladesh.",
    ar: "[أدخل عنوان فرع إيشوارغنج]، إيشوارغنج، ميمنسينغ، بنغلاديش.",
    shortBn: "ইশ্বরগঞ্জ, ময়মনসিংহ",
    shortEn: "Ishwarganj, Mymensingh",
    shortAr: "إيشوارغنج، ميمنسينغ",
    campusAddressBn: "[ইশ্বরগঞ্জ শাখার ঠিকানা বসান], ইশ্বরগঞ্জ, ময়মনসিংহ",
    district: "ময়মনসিংহ",
    districtEn: "Mymensingh",
    division: "ময়মনসিংহ",
    divisionEn: "Mymensingh",
    country: "বাংলাদেশ",
    countryEn: "Bangladesh",
  },

  campus: {
    latitude: 24.6915,
    longitude: 90.6012,
    radiusMeters: 200,
    displayRadiusMeters: 20,
    maxAllowedAccuracyMeters: 500,
    accuracyToleranceMeters: 50,
    nameBn: "আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখা ক্যাম্পাস",
    nameEn: "After School Maktab – Ishwarganj Campus",
    timezone: "Asia/Dhaka",
  },

  officeHours: {
    bn: "শনিবার - বৃহস্পতিবার, সকাল ৯টা - রাত ৮টা",
    en: "Saturday - Thursday, 9:00 AM - 8:00 PM",
    ar: "السبت - الخميس، ٩:٠٠ صباحاً - ٨:٠٠ مساءً",
  },

  googleMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57975.0!2d90.58!3d24.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQxJzI5LjQiTiA5MMKwMzYnMDQuMyJF!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd",

  // ---------------------------------------------------------------------------
  // 5. SOCIAL MEDIA & DEVELOPER CREDIT
  // ---------------------------------------------------------------------------
  socials: {
    facebook: "https://www.facebook.com/",
    facebookHandle: "afterschoolmaktab.ishwarganj",
    facebookLabel: "After School Maktab – Ishwarganj",
    youtube: "https://www.youtube.com/",
    youtubeHandle: "@afterschoolmaktab-ishwarganj",
    youtubeLabel: "After School Maktab – Ishwarganj",
    whatsapp: "https://wa.me/8801XXXXXXXXX",
  },

  // ---------------------------------------------------------------------------
  // 5B. OFFICIAL GOVERNING BODY & ZAKAT / SADAQAH DONATION DETAILS
  // ---------------------------------------------------------------------------
  governingBody: [
    {
      id: "president",
      roleBn: "সভাপতি",
      roleEn: "President",
      nameBn: "ড. এ এফ এম সালাউদ্দিন",
      credentialBn: "অতিরিক্ত রেজিস্ট্রার, শাবিপ্রবি, সিলেট",
      tier: "top",
    },
    {
      id: "secretary",
      roleBn: "সেক্রেটারি",
      roleEn: "Secretary",
      nameBn: "মো. শফিকুল ইসলাম",
      credentialBn: "",
      tier: "executive",
    },
    {
      id: "treasurer",
      roleBn: "কোষাধ্যক্ষ",
      roleEn: "Treasurer",
      nameBn: "আবু সালেহ",
      credentialBn: "",
      tier: "executive",
    },
    {
      id: "principal",
      roleBn: "প্রিন্সিপাল",
      roleEn: "Principal",
      nameBn: "মোহাম্মদ তারেক হাসান মাদানী",
      credentialBn: "",
      tier: "administration",
    },
    {
      id: "vice-principal",
      roleBn: "ভাইস-প্রিন্সিপাল",
      roleEn: "Vice-Principal",
      nameBn: "মাহদী হাসান মাদানী",
      credentialBn: "",
      tier: "administration",
    },
  ],

  donation: {
    accountName: "As-Salam Ideal Madrasah",
    accountNumber: "190712100000015",
    bankName: "Shahjalal Islami Bank PLC",
    branchName: "Habiganj Branch",
    bankFull: "Shahjalal Islami Bank PLC, Habiganj Branch",
    mobileBankingLabel: "bKash Merchant / Nagad Personal",
    mobileBankingShortLabel: "bKash / Nagad",
    mobileBankingNumber: "01748-868161",
    mobileBankingNumberBn: "০১৭৪৮-৮৬৮১৬১",
  },

  // ---------------------------------------------------------------------------
  // 5C. INTERNAL FINANCE & BANK FUND ACCOUNTS (Admin Accounting Module)
  // ---------------------------------------------------------------------------
  finance: {
    openingDate: "2026-10-01",
    openingMonth: "2026-10",
    defaultAccountNumber: "19071310000015",
    reportYearsBn: ["২০২৫", "২০২৬", "২০২৭", "২০২৮"],
    funds: [
      {
        fundKey: "general_fund",
        accountNumber: "19071310000015",
        name: "As-Salam Ideal Madrasah",
        nameBn: "জেনারেল ব্যাংক হিসাব-১৫",
        openingBalance: 25069.02,
        isDefault: true,
        headKeywords: ["১৫", "জেনারেল"],
      },
      {
        fundKey: "future_fund",
        accountNumber: "19071213000673",
        name: "As-Salam Ideal Madrasah(Future Fund)",
        nameBn: "ফিউচার ফান্ড ব্যাংক হিসাব-৬৭৩",
        openingBalance: 38220.52,
        isDefault: false,
        headKeywords: ["৬৭৩", "673", "ফিউচার"],
      },
      {
        fundKey: "donation_fund",
        accountNumber: "19071210000674",
        name: "As-Salam Ideal Madrasah(Donation Fund)",
        nameBn: "ডোনেশন ফান্ড ব্যাংক হিসাব-৬৭৪",
        openingBalance: 202892.51,
        isDefault: false,
        headKeywords: ["৬৭৪", "674", "ডোনেশন", "সাদাকাহ"],
      },
      {
        fundKey: "zakath_fund",
        accountNumber: "19071210000675",
        name: "As-Salam Ideal Madrasah(Zakath Fund)",
        nameBn: "যাকাত ফান্ড ব্যাংক হিসাব-৬৭৫",
        openingBalance: 9371.1,
        isDefault: false,
        headKeywords: ["৬৭৫", "675", "যাকাত"],
      },
      {
        fundKey: "yeatim_fund",
        accountNumber: "19071210000804",
        name: "As-Salam Ideal Madrasah(Yeatim Fund)",
        nameBn: "এয়াতিম ফান্ড ব্যাংক হিসাব-৮০৪",
        openingBalance: 169479.47,
        isDefault: false,
        headKeywords: ["৮০৪", "804", "এয়াতিম", "ইয়াতিম", "অরফান"],
      },
    ],
  },

  developer: {
    name: "MTM Tech BD",
    shortName: "MTM Tech",
    url: "https://mtmtechbd.com",
    creditText: {
      bn: "Design and Developed by",
      en: "Design and Developed by",
      ar: "تصميم وتطوير بواسطة",
    },
  },

  // ---------------------------------------------------------------------------
  // 6. ADMISSION CONFIGURATION & NOTICES
  // ---------------------------------------------------------------------------
  admissionConfig: {
    isOpen: true,
    academicYearBn: "২০২৬",
    academicYearEn: "2026",
    formRoute: "/admission/form",
    badgeText: {
      bn: "ভর্তি চলছে • ইশ্বরগঞ্জ শাখা",
      en: "Admissions Open • Ishwarganj Branch",
      ar: "باب القبول مفتوح • فرع إيشوارغنج",
    },
    urgentNoticeBn:
      "আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখায় সকাল, বিকাল ও সন্ধ্যা শিফটে ভর্তি চলছে! আসন সংখ্যা সীমিত।",
    urgentNoticeEn:
      "Admissions are now open for Morning, Afternoon, and Evening shifts at After School Maktab – Ishwarganj Branch!",
    urgentNoticeAr:
      "القبول مفتوح الآن في مكتب ما بعد المدرسة — فرع إيشوارغنج للفترات الصباحية والمسائية!",
  },

  // ---------------------------------------------------------------------------
  // 7. ACADEMICS, PRINT, ID CARD & ASSISTANT DEFAULTS
  // ---------------------------------------------------------------------------
  academics: {
    strictClassOrder: [
      "প্লে",
      "নার্সারি",
      "প্রথম",
      "দ্বিতীয়",
      "তৃতীয়",
      "চতুর্থ",
      "পঞ্চম",
      "ষষ্ঠ",
      "সপ্তম",
      "অষ্টম",
      "নবম",
      "দশম",
      "কায়দা/আমপারা",
      "নাজেরা",
      "সবক",
      "শুনানি",
      "হিফজ",
    ],
    defaultExamLabelBn: "২য় সাময়িক পরীক্ষা",
  },

  roles: {
    principal: "প্রিন্সিপাল",
    principalEn: "Principal",
    controller: "পরীক্ষা নিয়ন্ত্রক",
    controllerEn: "Controller of Examinations",
    preparer: "প্রস্তুতকারী / অফিস সহকারী",
    guardian: "অভিভাবকের স্বাক্ষর",
    accountant: "হিসাবরক্ষক",
  },

  idCard: {
    orgCode: "ASM",
    lostReturnNoteEn:
      "If found, please return this card to the After School Maktab Ishwarganj Office or contact the official number listed below.",
    lostReturnNoteBn:
      "কার্ডটি হারানো অবস্থায় পাওয়া গেলে অনুগ্রহ করে আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখা অফিসে জমা দিন অথবা নিচের নম্বরে যোগাযোগ করুন।",
    whatsappDefaultMessage:
      "আসসালামু আলাইকুম, আমি আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখা সম্পর্কে জানতে চাই।",
  },

  assistant: {
    chatbotWelcomeBn:
      "আস-সালামু আলাইকুম! আমি আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখার এআই সহকারী। ভর্তি, ক্লাসের সময়সূচি, সিলেবাস বা নোটিশ সম্পর্কে যেকোনো প্রশ্ন করুন।",
    fatwaHeaderBadgeBn: "শরয়ী ফতোয়া অনুসন্ধান ও রেফারেন্স সেবা",
  },

  // ---------------------------------------------------------------------------
  // 7A. AFTER SCHOOL MAKTAB (ISHWARGANJ BRANCH) WEBSITE CONTENT
  // ---------------------------------------------------------------------------
  maktab: {
    hero: {
      bismillah: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
      badge: "ভ্যারিটাস ফাউন্ডেশন-এর একটি উদ্যোগ",
      headlinePrefix: "আফটার স্কুল",
      headlineAccent: "মাকতাব",
      branchBadge: "ইশ্বরগঞ্জ শাখা",
      description:
        "স্কুলগামী শিক্ষার্থীদের জন্য কুরআন শিক্ষা, ইসলামী আদব-আখলাক, নৈতিক মূল্যবোধ এবং আরবি ভাষায় দক্ষতার মাধ্যমে গড়ে তোলা হচ্ছে জ্ঞান, চরিত্র ও বিশ্বাসের একটি শক্তিশালী ভিত্তি।",
      primaryCta: { label: "ভর্তি আবেদন", href: "/admission" },
      secondaryCta: { label: "আরও জানুন", href: "/our-story" },
      quickPills: [
        "দৈনিক ১ ঘণ্টা",
        "সপ্তাহে ৬ দিন (শনি–বৃহঃ)",
        "সকাল · বিকেল · সন্ধ্যা",
      ],
      floatingCards: [
        { title: "তাজবীদসহ", subtitle: "কুরআন শিক্ষা ও খতম" },
        { title: "৫", subtitle: "মূল বিষয়: কুরআন · সুন্নাহ · আকিদা" },
      ],
    },

    marqueeItems: [
      "বিশুদ্ধভাবে কুরআন খতম",
      "পাঁচ ওয়াক্ত নামাজ আদায় পদ্ধতি",
      "নির্বাচিত ৩০টি সূরা",
      "অর্থসহ ৬টি কালিমা",
      "দৈনন্দিন জীবনে প্রয়োজনীয় মাসনুন দোয়া",
      "বিভিন্ন কর্মের সুন্নাহ পদ্ধতি",
      "১০টি কুরআনী মুনাজাত",
      "অর্থসহ ৪০টি হাদিস",
      "আসমাউল হুসনা (আল্লাহর ৯৯টি নাম)",
      "তাহারাত ও সালাত (পবিত্রতা ও নামাজ সংশ্লিষ্ট মাসায়েল)",
      "তাওহীদ, রিসালাত ও আখেরাতসহ মৌলিক আকিদা",
      "সিয়াম, হজ্জ ও যাকাতের বিধান",
      "আদব-আখলাক ও উন্নত শিষ্টাচার বিষয়ে বিশেষ ক্লাস",
    ],

    about: {
      eyebrow: "আমাদের সম্পর্কে",
      headingPrefix: "জ্ঞান, চরিত্র ও",
      headingAccent: "বিশ্বাসের",
      headingSuffix: "ভিত্তি",
      paragraphs: [
        "সন্তান আল্লাহর পক্ষ থেকে এক মহান নেয়ামত ও আমানত। তাই জাগতিক শিক্ষার পাশাপাশি তার হৃদয়ে ঈমান, কুরআন, আদব-আখলাক ও ইসলামী মূল্যবোধ গড়ে তোলা আমাদের দায়িত্ব।",
        "বর্তমান সময়ে প্রযুক্তি আসক্তি, নৈতিক অবক্ষয় ও দ্বীন থেকে দূরত্বের কারণে সন্তানদের সঠিক দ্বীনি শিক্ষায় গড়ে তোলা অত্যন্ত জরুরি। এই দায়িত্ববোধ থেকেই ব্রিঃ জেঃ (অবঃ) হাসান মোঃ শামসুদ্দীন-এর তত্ত্বাবধানে শুরু হয়েছে “আফটার স্কুল মাকতাব” —স্কুল শিক্ষার্থীদের জন্য কুরআন ও বেসিক দ্বীন শিক্ষার একটি সুন্দর উদ্যোগ।",
        "আমাদের লক্ষ্য—প্রতিটি শিশুকে কুরআনের সাথে যুক্ত করা, আল্লাহ ও রাসূল ﷺ-এর ভালোবাসায় গড়ে তোলা এবং আদর্শ মুসলিম, সুনাগরিক ও উত্তম চরিত্রের মানুষ হিসেবে গড়ে উঠতে সহায়তা করা।",
      ],
      routineHighlight: {
        label: "ক্লাসের সময়",
        value: "দৈনিক ১ ঘণ্টা | সপ্তাহে ৬ দিন (শনি–বৃহঃ) সকাল-বিকেল-সন্ধ্যা",
      },
      quote:
        "আপনার সন্তানের সুন্দর ভবিষ্যৎ গড়ার এই ছোট্ট প্রয়াসে আপনিও আমাদের সাথে যুক্ত হোন। আল্লাহ আমাদের এই প্রচেষ্টা কবুল করুন। আমীন।",
      cta: { label: "আরও জানুন", href: "/our-story" },
    },

    whyDifferent: {
      eyebrow: "যেভাবে আমরা ব্যতিক্রম",
      headingPrefix: "শিশুর জন্য",
      headingAccent: "যত্নশীল",
      headingSuffix: "দ্বীনি পরিবেশ",
      intro:
        "'আফটার স্কুল মক্তব'-এ আমরা শিক্ষার্থীদের জন্য প্রাথমিক শিক্ষার পাশাপাশি কুরআন শিক্ষা, ইসলামী আদব-কায়দা ও নৈতিক মূল্যবোধের সমন্বয় ঘটিয়েছি। আমাদের যত্নশীল ও মুখস্থ-নির্ভরতা-মুক্ত পরিবেশে শিশুরা দৃঢ় চরিত্র ও আধ্যাত্মিক সচেতনতা গড়ে তোলে এবং ইংরেজি, বাংলা ও আরবি—এই তিনটি ভাষায় সাবলীল দক্ষতা অর্জন করে।",
      cards: [
        {
          number: "০১",
          title: "ডিজিটাল ক্লাসরুম",
          description:
            "শিশুদের জন্য শিশুবান্ধব, সুসজ্জিত ও আধুনিক ডিজিটাল ক্লাসরুমের ব্যবস্থা।",
        },
        {
          number: "০২",
          title: "দক্ষ উস্তাদ",
          description:
            "প্রশিক্ষণপ্রাপ্ত ও দক্ষ উস্তাদের মাধ্যমে যত্নসহকারে পাঠদান।",
        },
        {
          number: "০৩",
          title: "তাজবীদসহ কুরআন",
          description:
            "বিশুদ্ধ উচ্চারণ ও তাজবীদের সাথে আল-কুরআনুল কারীম শিক্ষা ও খতমের ব্যবস্থা।",
        },
        {
          number: "০৪",
          title: "প্র্যাকটিক্যাল নামাজ",
          description:
            "সুন্নাহ মোতাবেক প্র্যাকটিক্যাল নামাজ শিক্ষা, যাতে শিশুরা ছোটবেলা থেকেই সঠিকভাবে নামাজ আদায় করতে শেখে।",
        },
        {
          number: "০৫",
          title: "আদব-কায়দা ক্লাস",
          description:
            "শিশুদের জন্য ইসলামী শিষ্টাচার ও দৈনন্দিন আদব-কায়দা বিষয়ক বিশেষ ক্লাস।",
        },
        {
          number: "০৬",
          title: "উত্তম আখলাক",
          description:
            "শিক্ষার্থীদের মধ্যে উত্তম আদব-আখলাক, শিষ্টাচার ও সুন্দর আচরণ গঠনে বিশেষ গুরুত্ব প্রদান।",
        },
        {
          number: "০৭",
          title: "নবী-রাসূলদের গল্প",
          description:
            "গল্প ও আকর্ষণীয় উপস্থাপনার মাধ্যমে নবী-রাসূলগণের জীবন ও আদর্শের সাথে শিশুদের পরিচয় করিয়ে দেওয়া।",
        },
        {
          number: "০৮",
          title: "ইসলামী পাঠাগার",
          description:
            "শিশুদের উপযোগী বইসমৃদ্ধ ইসলামী পাঠাগারের ব্যবস্থা।",
        },
        {
          number: "০৯",
          title: "আমল চেকলিস্ট",
          description:
            "চেকলিস্টের মাধ্যমে শিশুদের দৈনন্দিন আমল, আদব-আখলাক ও ভালো অভ্যাস পর্যবেক্ষণ ও উৎসাহ প্রদান।",
        },
        {
          number: "১০",
          title: "আমলী প্রতিযোগিতা",
          description:
            "শিশুদের আগ্রহ বৃদ্ধি ও সুন্দর অভ্যাস গড়ে তুলতে আদব-আখলাক ও আমলী প্রতিযোগিতার আয়োজন।",
        },
        {
          number: "১১",
          title: "প্যারেন্টস মিটিং",
          description:
            "অভিভাবকদের সাথে নিয়মিত যোগাযোগ ও শিক্ষার্থীদের উন্নতি নিয়ে আলোচনা করার জন্য প্যারেন্টস মিটিংয়ের আয়োজন।",
        },
        {
          number: "১২",
          title: "বার্ষিক অনুষ্ঠান",
          description:
            "শিশুদের প্রতিভা বিকাশ, ইসলামি জ্ঞানচর্চা ও আনন্দময় শিক্ষার পরিবেশ তৈরির লক্ষ্যে বার্ষিক অনুষ্ঠান ও বিভিন্ন শিক্ষামূলক কার্যক্রমের আয়োজন।",
        },
      ],
    },

    syllabus: {
      eyebrow: "আফটার স্কুল মাকতাব সিলেবাস",
      headingPrefix: "পাঁচটি",
      headingAccent: "মূল বিষয়",
      intro:
        "স্কুল শিক্ষার্থীদের বয়স মেধা ও সময়ের প্রতি লক্ষ্য রেখে প্রয়োজনীয় ও গুরুত্বপূর্ণ বিষয়বস্তুর সমন্বয়ে সাজানো হয়েছে আফটার স্কুল মাকতাব সিলেবাস। সিলেবাসের মূল বিষয়বস্তু পাঁচটি যথা: কুরআন, সুন্নাহ, ইসলামী আকিদা, ফিকহ, ইসলামি শিষ্টাচার।",
      pillars: [
        { number: "১", arabic: "القرآن", title: "কুরআন" },
        { number: "২", arabic: "السنة", title: "সুন্নাহ" },
        { number: "৩", arabic: "العقيدة", title: "ইসলামী আকিদা" },
        { number: "৪", arabic: "الفقه", title: "ফিকহ" },
        { number: "৫", arabic: "الآداب", title: "ইসলামি শিষ্টাচার" },
      ],
      checklistTitle: "কাঙ্ক্ষিত যোগ্যতা",
      checklistItems: [
        "বিশুদ্ধভাবে কুরআন খতম",
        "পাঁচ ওয়াক্ত নামাজ আদায় পদ্ধতি",
        "নির্বাচিত ৩০টি সূরা",
        "অর্থসহ ৬টি কালিমা",
        "দৈনন্দিন জীবনে প্রয়োজনীয় মাসনুন দোয়া",
        "বিভিন্ন কর্মের সুন্নাহ পদ্ধতি",
        "১০টি কুরআনী মুনাজাত",
        "অর্থসহ ৪০টি হাদিস",
      ],
      enrollCta: { label: "ভর্তি হোন", href: "/admission#enroll" },
      downloadCtaLabel: "ভর্তি ফরম ডাউনলোড",
    },

    counters: {
      eyebrow: "সিলেবাসে যা থাকছে",
      headingPrefix: "যা শিখবে",
      headingAccent: "আমাদের শিশুরা",
      subtitle:
        "আফটার স্কুল মাকতাব সিলেবাসের মাধ্যমে শিক্ষার্থীরা মুখস্থ করবে, ইনশাআল্লাহ।",
      items: [
        { count: "৩০", unit: "টি", label: "নির্বাচিত সূরা" },
        { count: "৪০", unit: "টি", label: "অর্থসহ হাদিস" },
        { count: "৯৯", unit: "টি", label: "আসমাউল হুসনা" },
        { count: "১০", unit: "টি", label: "কুরআনী মুনাজাত" },
        { count: "৬", unit: "টি", label: "অর্থসহ কালিমা" },
      ],
    },

    schedule: {
      eyebrow: "ক্লাসের সময়সূচি",
      headingPrefix: "আপনার সুবিধামতো",
      headingAccent: "সময় বেছে নিন",
      intro:
        "দৈনিক ১ ঘণ্টা, সপ্তাহে ৬ দিন (শনি–বৃহঃ)। সকাল, বিকাল ও সন্ধ্যা—তিনটি শিফট।",
      shifts: [
        {
          id: "morning",
          title: "সকাল",
          slots: ["7:00 AM - 08:00 AM", "8:00 AM - 09:00 AM"],
        },
        {
          id: "afternoon",
          title: "বিকাল",
          slots: ["4:00 PM - 05:00 PM", "05:15 PM - 06:15 PM"],
        },
        {
          id: "evening",
          title: "সন্ধ্যা",
          slots: ["6:30 PM - 07:30 PM"],
        },
      ],
      cta: { label: "সম্পূর্ণ রুটিন দেখুন", href: "/our-classes" },
      noticeHeader: "নোটিশ বোর্ড",
      noticeViewAll: { label: "সব দেখুন", href: "/notice" },
    },

    programs: {
      eyebrow: "আমাদের কার্যক্রম",
      headingPrefix: "অফলাইন ও অনলাইন",
      headingAccent: "কুরআন শিক্ষা",
      intro:
        "ইশ্বরগঞ্জে আমাদের নিজস্ব প্রাঙ্গণে সরাসরি ক্লাস, অথবা ঘরে বসেই অনলাইনে।",
      ctaLabel: "বিস্তারিত দেখুন",
      cards: [
        {
          id: "offline",
          badge: "সরাসরি ক্লাস · ইশ্বরগঞ্জ",
          title: "অফলাইন কুরআন ক্লাস",
          description:
            "ইশ্বরগঞ্জে আমাদের নিজস্ব প্রাঙ্গণে শিক্ষার্থীদের জন্য রয়েছে প্রাণবন্ত ও সুশৃঙ্খল অফলাইন কুরআন শিক্ষার ব্যবস্থা। অভিজ্ঞ শিক্ষকদের সরাসরি তত্ত্বাবধানে…",
          href: "/offline-quran-lessons",
          image: "/nice_campas.jpg",
        },
        {
          id: "online",
          badge: "লাইভ অনলাইন ক্লাস",
          title: "অনলাইন কুরআন শিক্ষা",
          description:
            "আমাদের অনলাইন কুরআন শিক্ষা কার্যক্রমটি নির্ভরযোগ্য, সুবিন্যস্ত ও আকর্ষণীয় ইসলামি শিক্ষার সুযোগ সরাসরি আপনার ঘরে পৌঁছে দেয়। প্রথম থেকে তৃতীয়…",
          href: "/online-quran-lessons",
          image: "/teachers_training.jpg",
        },
      ],
    },

    gallery: {
      eyebrow: "Life at After School Maktab",
      headingPrefix: "মাকতাবের",
      headingAccent: "প্রতিদিনের",
      headingSuffix: "জীবন",
      cta: { label: "View Gallery", href: "/gallery" },
      highlights: [
        { caption: "ক্লাসরুম", image: "/nice_campas.jpg" },
        { caption: "নামাজ শিক্ষা", image: "/assembly1.jpg" },
        { caption: "সনদ বিতরণী", image: "/prise.jpg" },
        { caption: "গুড প্যারেন্টিং সেমিনার", image: "/teachers_training.jpg" },
        { caption: "অভিভাবক সভা", image: "/Assembly2.jpg" },
        { caption: "দোয়া ও আমল", image: "/assembly3.jpg" },
        { caption: "পাঠদান", image: "/price.jpg" },
      ],
    },

    testimonials: {
      eyebrow: "Testimonials",
      headingPrefix: "অভিভাবকদের",
      headingAccent: "কথা",
      items: [
        {
          quote:
            "'আফটার স্কুল মক্তব' আমাদের পরিবারের জন্য সত্যিই এক বড় আশীর্বাদ। আমার সন্তান কেবল ইংরেজি ও আরবি পড়ার ক্ষেত্রেই উন্নতি করেনি, বরং তার মধ্যে চমৎকার ইসলামি আদব-কায়দা এবং কুরআন তিলাওয়াতের প্রতি অকৃত্রিম ভালোবাসাও গড়ে উঠেছে।",
          author: "একজন অভিভাবক",
          role: "আফটার স্কুল মাকতাব",
        },
        {
          quote:
            "যত্নশীল ও চাপমুক্ত পরিবেশটি আমার সন্তানকে সাধারণ স্কুল-পাঠ্য বিষয়ের পাশাপাশি ইসলামের মৌলিক মূল্যবোধগুলো শেখার সুযোগ করে দেয়। এখানকার শিক্ষকরা অত্যন্ত ধৈর্যশীল ও নিবেদিতপ্রাণ।",
          author: "একজন অভিভাবক",
          role: "আফটার স্কুল মাকতাব",
        },
        {
          quote:
            "একাডেমিক অগ্রগতির পাশাপাশি নৈতিক ভিত্তির যে ভারসাম্য এই স্কুলটি বজায় রাখে, তা আমাদের খুব ভালো লাগে। আমার সন্তানকে প্রতিদিন সুন্নাহর চর্চা করতে এবং তিনটি ভাষায় আত্মবিশ্বাসের সাথে কথা বলতে দেখে আমরা অত্যন্ত গর্ববোধ করি।",
          author: "একজন অভিভাবক",
          role: "আফটার স্কুল মাকতাব",
        },
      ],
    },

    contact: {
      eyebrow: "যোগাযোগ",
      heading: "আমাদের সাথে যোগাযোগ করুন",
      intro:
        "কোনো প্রশ্ন থাকলে অথবা আপনার সন্তানকে ভর্তি করাতে চাইলে, আজই আমাদের সঙ্গে যোগাযোগ করুন। আপনার সন্তানের নৈতিক শিক্ষা ও ইসলামিক জ্ঞান অর্জনের সুন্দর ও সমৃদ্ধ যাত্রা শুরু করতে আমরা প্রস্তুত।",
      formTitle: "বার্তা পাঠান",
      formSubtitle: "ফর্মটি পূরণ করুন, আমরা দ্রুত আপনার সাথে যোগাযোগ করব।",
      submitLabel: "বার্তা পাঠান",
    },

    footer: {
      description:
        "স্কুলগামী শিশুদের কুরআন শিক্ষা, ইসলামী আদব-আখলাক, নৈতিক মূল্যবোধ ও মৌলিক শিক্ষার দৃঢ় ভিত্তি গড়ে তুলে তাদের সুন্দর চরিত্র ও আলোকিত ভবিষ্যতের পথে এগিয়ে নিতে নিবেদিত।",
      badge: "ভ্যারিটাস ফাউন্ডেশন-এর একটি উদ্যোগ",
      sitemapLinks: [
        { name: "Home", href: "/" },
        { name: "Our Story", href: "/our-story" },
        { name: "Our Teachers", href: "/meet-our-teachers" },
        { name: "Board of Directors", href: "/board-of-directors" },
        { name: "Gallery", href: "/gallery" },
        { name: "Contact Us", href: "/contact-us" },
      ],
      importantLinks: [
        { name: "Admission", href: "/admission" },
        { name: "Class Routine", href: "/our-classes" },
        { name: "Notice", href: "/notice" },
        { name: "Online Quran Lessons", href: "/online-quran-lessons" },
        { name: "Offline Quran Lessons", href: "/offline-quran-lessons" },
        { name: "Application Form", href: "/admission/form", highlight: true },
      ],
      bannerBismillah: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
      bannerCta: "ভর্তি চলছে, আবেদন করুন",
      bannerHref: "/admission",
      copyright:
        "©২০২৬ আফটার স্কুল মাকতাব ইশ্বরগঞ্জ শাখা কর্তৃক সর্বস্বত্ব সংরক্ষিত।",
    },

    leadership: {
      chiefAdvisor: {
        roleBn: "প্রধান উপদেষ্টা",
        roleEn: "Chief Advisor",
        nameBn: "প্রফেসর ডক্টর ফজলে ইলাহী",
      },
      chiefCoordinator: {
        roleBn: "প্রধান সমন্বয়ক",
        roleEn: "Chief Coordinator",
        nameBn: "ব্রিঃ জেঃ (অবঃ) হাসান মোঃ শামসুদ্দীন",
        messageBn:
          "সন্তান আল্লাহর পক্ষ থেকে এক মহান নেয়ামত ও আমানত। বর্তমান সময়ে প্রযুক্তি আসক্তি, নৈতিক অবক্ষয় ও দ্বীন থেকে দূরত্বের কারণে সন্তানদের সঠিক দ্বীনি শিক্ষায় গড়ে তোলা অত্যন্ত জরুরি। এই দায়িত্ববোধ থেকেই ভ্যারিটাস ফাউন্ডেশনের উদ্যোগে “আফটার স্কুল মাকতাব” — স্কুল শিক্ষার্থীদের জন্য কুরআন ও বেসিক দ্বীন শিক্ষার একটি সুন্দর প্রয়াস। ইশ্বরগঞ্জ শাখায় আপনার সন্তানের সুন্দর ভবিষ্যৎ গড়ার এই যাত্রায় আপনিও আমাদের সাথে যুক্ত হোন। আল্লাহ আমাদের এই প্রচেষ্টা কবুল করুন। আমীন।",
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 7B. HOME PAGE CONTENT (Highlights, Department Wings, CTA Banner)
  // ---------------------------------------------------------------------------
  home: {
    departmentsSummaryBn:
      "কুরআনুল কারীমের বিশুদ্ধ তিলাওয়াত, হিফজ এবং আধুনিক সাধারণ শিক্ষার সমন্বয়ে পরিচালিত ৬টি সুসংগঠিত বিভাগ।",
    departmentGroups: {
      hifz: {
        titleBn: "কুরআন ও হিফজ বিভাগসমূহ",
        subtitleEn: "Pre-Hifz, Hifzul Quran & 6-Month Special Hifz Wing",
      },
      academic: {
        titleBn: "ইবতেদায়ী, মুতাওয়াসসিতা ও বিশেষ কোর্স",
        subtitleEn:
          "Ibtedayi (Play–Class 5), Mutawassita (Class 6–10) & Special Arabic Course",
      },
    },
    highlights: [
      {
        iconName: "GraduationCap",
        tag: "দক্ষ শিক্ষকমণ্ডলী",
        title: "বিদেশি বিশ্ববিদ্যালয় থেকে ডিগ্রিপ্রাপ্ত শিক্ষক",
        description:
          "বিদেশি বিশ্ববিদ্যালয় থেকে ডিগ্রিপ্রাপ্ত, অভিজ্ঞ ও আন্তরিক শিক্ষকমণ্ডলী দ্বারা মাতৃ স্নেহে ধৈর্যসহকারে পাঠদান।",
      },
      {
        iconName: "Languages",
        tag: "দ্বিভাষিক দক্ষতা",
        title: "আরবি ও ইংরেজি ভার্সনে ক্লাস",
        description:
          "আরবি ও ইংরেজি ক্লাস আরবি ও ইংরেজি ভার্সনে প্রদান এবং আরবি, বাংলা ও ইংরেজি হস্তলিপির নিয়মিত অনুশীলন।",
      },
      {
        iconName: "MonitorPlay",
        tag: "ডিজিটাল শিক্ষা",
        title: "মাল্টিমিডিয়া ক্লাসরুম ও কম্পিউটার প্রশিক্ষণ",
        description:
          "মাল্টিমিডিয়া ক্লাসরুমের সুবিধা, প্রতি ক্লাসেই পূর্ব পাঠের পর্যালোচনা এবং শিক্ষার্থীদের কম্পিউটার প্রশিক্ষণের বিশেষ ব্যবস্থা।",
      },
      {
        iconName: "ShieldCheck",
        tag: "নিরাপদ ক্যাম্পাস",
        title: "সিসি ক্যামেরা ও সার্বক্ষণিক নিরাপত্তা প্রহরী",
        description:
          "সার্বক্ষণিক সিসি ক্যামেরা দ্বারা পর্যবেক্ষণ, নিরাপত্তা প্রহরী, আইপিএস/জেনারেটর এবং নিজস্ব পরিবহনের সু-ব্যবস্থা।",
      },
      {
        iconName: "Library",
        tag: "প্রতিভা বিকাশ",
        title: "আলাদা পাঠাগার ও সাপ্তাহিক বক্তৃতা প্রশিক্ষণ",
        description:
          "উন্মুক্ত পড়াশোনার জন্য আলাদা পাঠাগার, প্রতি শনিবার বাধ্যতামূলক আঞ্জুমানে বক্তৃতা প্রশিক্ষণ এবং শিক্ষা সফরের ব্যবস্থা।",
      },
      {
        iconName: "HandHeart",
        tag: "মানবিক সহায়তা",
        title: "এতিমদের জন্য সম্পূর্ণ ফ্রি ব্যবস্থা",
        description:
          "বিভিন্ন স্পন্সরের মাধ্যমে এতিম শিক্ষার্থীদের জন্য সম্পূর্ণ ফ্রি পড়ালেখা ও আবাসনের ব্যবস্থা।",
      },
    ],
    cta: {
      badgeBn: "ভর্তি চলছে • আবাসিক, অনাবাসিক ও ডে-কেয়ার",
      titleBn:
        "দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে আপনার সন্তানের উজ্জ্বল ভবিষ্যৎ গড়ুন",
      descriptionBn:
        "প্রি-হিফজ, হিফজ, ইবতেদায়ী (প্লে–৫ম), মুতাওয়াসসিতা (৬ষ্ঠ–৯ম) ও আরবি ভাষা বিশেষ কোর্সে ভর্তি সংক্রান্ত বিস্তারিত তথ্য ও অনলাইন আবেদন।",
    },
  },

  // ---------------------------------------------------------------------------
  // 7C. HOSTEL / RESIDENTIAL PAGE CONFIGURATION
  // ---------------------------------------------------------------------------
  hostel: {
    visitingHoursBn: "সাক্ষাতের সময়: শুধু আসর থেকে মাগরিব পর্যন্ত",
    mealFeeBannerBn: "আবাসিক খাবার বাবদ: ৪০০০/- (মাসিক ফি পরিশোধের নিয়ম)",
    highlights: [
      {
        iconName: "UtensilsCrossed",
        titleBn: "আবাসিক খাবার ব্যবস্থা",
        badgeBn: "মাসিক ৪০০০/-",
        descriptionBn:
          "আবাসিক ছাত্রদের জন্য সুশৃঙ্খল ও স্বাস্থ্যসম্মত খাবারের ব্যবস্থা। আবাসিক খাবার বাবদ মাসিক ৪০০০/- টাকা নির্ধারিত।",
      },
      {
        iconName: "Stethoscope",
        titleBn: "সার্বক্ষণিক প্রাথমিক চিকিৎসা",
        badgeBn: "২৪/৭ স্বাস্থ্যসেবা",
        descriptionBn:
          "আবাসিক ছাত্রদের সার্বক্ষণিক প্রাথমিক চিকিৎসার সু-ব্যবস্থা ও নিবিড় তদারকি।",
      },
      {
        iconName: "ShieldCheck",
        titleBn: "সিসি ক্যামেরা ও নিরাপত্তা প্রহরী",
        badgeBn: "নিরাপদ ক্যাম্পাস",
        descriptionBn:
          "সার্বক্ষণিক সিসি ক্যামেরা দ্বারা পর্যবেক্ষণ এবং সার্বক্ষণিক নিরাপত্তা প্রহরীর সু-ব্যবস্থা।",
      },
      {
        iconName: "Bus",
        titleBn: "আইপিএস / জেনারেটর ও পরিবহন",
        badgeBn: "নিরবচ্ছিন্ন সুবিধা",
        descriptionBn:
          "বিদ্যুৎ বিভ্রাটে নিরবচ্ছিন্ন পড়াশোনার জন্য আইপিএস / জেনারেটর সুবিধা এবং নিজস্ব পরিবহনের ব্যবস্থা।",
      },
      {
        iconName: "MapPin",
        titleBn: "নিরিবিলি ও স্বাস্থ্যকর পরিবেশ",
        badgeBn: "দক্ষিণ শ্যামলী, হবিগঞ্জ",
        descriptionBn:
          "কোলাহলমুক্ত, মনোরম ও প্রাকৃতিক পরিবেশে ঘেরা দক্ষিণ শ্যামলী আবাসিক এলাকায় অবস্থিত ক্যাম্পাস।",
      },
      {
        iconName: "HandHeart",
        titleBn: "এতিমদের জন্য সম্পূর্ণ ফ্রি",
        badgeBn: "স্পন্সর সহায়তা",
        descriptionBn:
          "বিভিন্ন স্পন্সরের মাধ্যমে এতিম শিক্ষার্থীদের জন্য সম্পূর্ণ ফ্রি পড়ালেখা ও আবাসনের ব্যবস্থা।",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. PDF THEME BRIDGE (For @react-pdf/renderer documents which cannot read CSS vars)
  // Keep in sync with `src/app/globals.css` `:root` palette when rebranding.
  // ---------------------------------------------------------------------------
  pdfTheme: {
    primary: "#0D47A1",
    primaryDark: "#0A3880",
    accent: "#2196F3",
    accentHover: "#1976D2",
    borderSoft: "#90CAF9",
    surfaceTint: "#E3F2FD",
    surfaceSubtle: "#F8FAFC",
    textBody: "#1E293B",
    textMuted: "#475569",
    white: "#FFFFFF",
    black: "#000000",
    goldAccent: "#C5A059",
    danger: "#DC2626",
    success: "#047857",
    fonts: {
      bnRegular: "/fonts/Bornomala-Regular.woff2",
      bnBold: "/fonts/Bornomala-Bold.woff2",
      enRegular: "/fonts/UbuntuSans.woff2",
    },
  },

  // ---------------------------------------------------------------------------
  // 9. MARKSHEET COLOR THEMES (Mirrors `src/app/globals.css` CSS variables)
  // ---------------------------------------------------------------------------
  marksheetThemes: {
    semester: {
      borderOuter: "#C5A059",
      borderInner: "#C5A059",
      surface: "#FDFBF7",
      badgeBg: "#082C66",
      badgeText: "#FFFDF7",
      accentText: "#082C66",
    },
    ct: {
      borderOuter: "#0D47A1",
      borderInner: "#2196F3",
      borderSoft: "#90CAF9",
      surface: "#E3F2FD",
      surfaceSubtle: "#F5FAFF",
      badgeBg: "#0D47A1",
      badgeText: "#FFFFFF",
      accentText: "#0D47A1",
    },
    modelTest: {
      primary: "#6D1B3B",
      dark: "#4A1027",
      accent: "#AD3B63",
      borderSoft: "#E2B8C7",
      surface: "#FCF2F5",
      surfaceSubtle: "#FDF8FA",
      badgeText: "#FEF3C7",
    },
  },
};

// -----------------------------------------------------------------------------
// 10. OFFICIAL PROSPECTUS DATA (Single Source of Truth derived from siteConfig)
// -----------------------------------------------------------------------------
siteConfig.prospectus = {
  hero: {
    bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    nameBn: siteConfig.name.headerBn,
    nameEn: siteConfig.name.headerEn,
    motto: siteConfig.slogan.en,
    ethos: "দল নিরপেক্ষ, কুসংস্কার ও রাজনীতিমুক্ত আদর্শ শিক্ষা প্রতিষ্ঠান।",
    verse: {
      labelBn: "পবিত্র কুরআনের বাণী",
      labelEn: "Foundational Verse",
      text: "“পড়ো তোমার রবের নামে, যিনি সৃষ্টি করেছেন”",
      reference: "সূরা আল আলাক্ব, আয়াত-০১।",
    },
    hadith: {
      labelBn: "হাদিসে নববী (সা.)",
      labelEn: "Prophetic Hadith",
      text: "“মানুষ যখন মারা যায় তখন তিনটি পথ ব্যতীত তার আমলের সকল পথ বন্ধ হয়ে যায়। সাদকায়ে জারিয়া, এমন ইলম যার মাধ্যমে উপকৃত হওয়া যায় অথবা নেক সন্তান যে তার জন্য দোয়া করে।”",
      reference: "সহীহ মুসলিম-৪০৭৭ (ইফা)।",
    },
    quickNav: [
      { id: "vision", labelBn: "অভিভাবকদের প্রতি ও লক্ষ্য" },
      { id: "departments", labelBn: "বিভাগসমূহ" },
      { id: "features", labelBn: "পাঠদান ও সুবিধাসমূহ" },
      { id: "committee", labelBn: "পরিচালনা পর্ষদ" },
      { id: "fees", labelBn: "বয়সসীমা ও ফি" },
      { id: "policies", labelBn: "ভর্তি ও নিয়মাবলী" },
      { id: "donation", labelBn: "যাকাত ও যোগাযোগ" },
    ],
  },

  principalMessage: {
    badge: {
      bn: "প্রিন্সিপালের বাণী",
      en: "Principal's Message",
      ar: "كلمة المدير",
    },
    heading: {
      bn: "দ্বীনি ও আধুনিক শিক্ষার সমন্বিত প্রয়াস",
      en: "Harmonizing Sacred & Modern Education",
      ar: "الجمع بين التعليم الشرعي والحديث",
    },
    principal: {
      name: {
        bn: "মোহাম্মদ তারেক হাসান মাদানী",
        en: "Mohammad Tareq Hasan Madani",
        ar: "محمد طارق حسن مدني",
      },
      designation: {
        bn: "প্রিন্সিপাল",
        en: "Principal",
        ar: "مدير المدرسة",
      },
      photo: "",
      signature: siteConfig.assets.principalSignature,
    },
    greeting: "আস-সালামু আলাইকুম।",
    body: "সন্তানকে সুশিক্ষায় শিক্ষিত করে আদর্শ মানুষ হিসেবে গড়ে তোলা প্রত্যেক পিতা-মাতার পরম স্বপ্ন। বর্তমান শিক্ষা ব্যবস্থায় দ্বীনি ও আধুনিক শিক্ষার সমন্বয় অত্যন্ত প্রয়োজনীয়। কুরআন ও সুন্নাহর সঠিক শিক্ষা ছাড়া একজন সন্তানকে নৈতিক গুণাবলিসম্পন্ন মানুষ হিসেবে গড়ে তোলা সময়ের বড় চ্যালেঞ্জ। সময়ের এই চ্যালেঞ্জকে সামনে রেখে কুরআন-সুন্নাহর সঠিক পথনির্দেশনা এবং সমকালীন শিক্ষার মেলবন্ধনে আমরা গড়ে তুলেছি “আস-সালাম আইডিয়াল মাদ্রাসা (এইম)”। আমাদের উদ্দেশ্য আপনার সন্তানকে এমনভাবে গড়ে তোলা, যেন সে দ্বীনদারী ও আধুনিক যোগ্যতায় অনন্য হয়ে ওঠে। আমরা দৃঢ়ভাবে বিশ্বাস করি, দ্বীনি শিক্ষা ও আধুনিক জ্ঞানচর্চার এই সমন্বিত প্রয়াস আপনার সন্তানের সুসংহত ভবিষ্যৎ নির্মাণে সফল ভূমিকা রাখবে, ইন-শা-আল্লাহ।",
  },

  guardianAndVision: {
    sectionTitleBn: "অভিভাবকদের প্রতি আহ্বান",
    sectionSubtitleEn: "Guardian Message, Mission & Campus Environment",
    guardianMessage: {
      badgeBn: "সম্মানিত অভিভাবকবৃন্দ",
      badgeEn: "Message for Guardians",
      greeting: "আস-সালামু আলাইকুম।",
      body: "সন্তানকে সুশিক্ষায় শিক্ষিত করে আদর্শ মানুষ হিসেবে গড়ে তোলা প্রত্যেক পিতা-মাতার পরম স্বপ্ন। বর্তমান শিক্ষা ব্যবস্থায় দ্বীনি ও আধুনিক শিক্ষার সমন্বয় অত্যন্ত প্রয়োজনীয়। কুরআন ও সুন্নাহর সঠিক শিক্ষা ছাড়া একজন সন্তানকে নৈতিক গুণাবলিসম্পন্ন মানুষ হিসেবে গড়ে তোলা সময়ের বড় চ্যালেঞ্জ। সময়ের এই চ্যালেঞ্জকে সামনে রেখে কুরআন-সুন্নাহর সঠিক পথনির্দেশনা এবং সমকালীন শিক্ষার মেলবন্ধনে আমরা গড়ে তুলেছি “আস-সালাম আইডিয়াল মাদ্রাসা (এইম)”। আমাদের উদ্দেশ্য আপনার সন্তানকে এমনভাবে গড়ে তোলা, যেন সে দ্বীনদারী ও আধুনিক যোগ্যতায় অনন্য হয়ে ওঠে। আমরা দৃঢ়ভাবে বিশ্বাস করি, দ্বীনি শিক্ষা ও আধুনিক জ্ঞানচর্চার এই সমন্বিত প্রয়াস আপনার সন্তানের সুসংহত ভবিষ্যৎ নির্মাণে সফল ভূমিকা রাখবে, ইন-শা-আল্লাহ।",
    },
    aimObjective: {
      titleBn: "লক্ষ্য ও উদ্দেশ্য",
      titleEn: "Aim & Objective",
      text: "আল্লাহ তাআলার সন্তুষ্টি লাভে দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে শিক্ষার্থীকে সুচরিত্রবান ও আদর্শ মানুষ হিসেবে গড়ে তোলা।",
    },
    locationFeature: {
      titleBn: "অবস্থানগত বৈশিষ্ট্য",
      titleEn: "Campus Environment & Location",
      text: "কোলাহলমুক্ত, মনোরম ও প্রাকৃতিক পরিবেশে ঘেরা হবিগঞ্জের প্রাণকেন্দ্র দক্ষিণ শ্যামলী আবাসিক এলাকায় অবস্থিত “আস-সালাম আইডিয়াল মাদ্রাসা (এইম)”। যা পড়ালেখার জন্য সম্পূর্ণ নিরিবিলি ও স্বাস্থ্যকর।",
      addressLine: siteConfig.address.prospectusBn,
    },
  },

  departments: {
    titleBn: "প্রতিষ্ঠানের বিভাগসমূহ",
    subtitleEn: "Academic Departments & Specialized Programs",
    programModes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
    categories: [
      { id: "all", labelBn: "সকল বিভাগ" },
      { id: "hifz", labelBn: "কুরআন ও হিফজ" },
      { id: "academic", labelBn: "ইবতেদায়ী ও মুতাওয়াসসিতা" },
      { id: "special", labelBn: "বিশেষ কোর্স" },
    ],
    items: [
      {
        id: "pre-hifz",
        numberBn: "০১",
        category: "hifz",
        titleBn: "প্রি-হিফজ বিভাগ",
        subLabelBn: "কায়দা, আম্মাপারা, নাযেরা",
        titleEn: "Pre-Hifz Department",
        descriptionBn:
          "প্রথম বছরে কোমলমতি শিশুদের কায়দা, আম্মাপারা, সম্পূর্ণ কুরআন, বিশুদ্ধ ও সাবলীলভাবে তিলাওয়াত সম্পন্ন করে হিফজের উপযোগী করে গড়ে তোলা হয়। পাশাপাশি তাদের বয়স উপযোগী বাংলা, ইংরেজি, আরবি ও গণিত শিক্ষা নিশ্চিত করা হয়।",
        modes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
        iconName: "BookOpen",
      },
      {
        id: "hifz",
        numberBn: "০২",
        category: "hifz",
        titleBn: "হিফজ বিভাগ",
        subLabelBn: "সবক ও রিভিশন",
        titleEn: "Hifzul Quran Department",
        descriptionBn:
          "প্রি-হিফজ বিভাগে নাযেরা সম্পন্নকারী শিক্ষার্থী ২ থেকে ৩ বছরের মধ্যে হিফজ সম্পন্ন করতে পারবে। হিফজের পাশাপাশি প্রতিটি ছাত্র জেনারেল বিষয়েও যথাযথ পারদর্শী হবে-ইনশাআল্লাহ্।",
        modes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
        iconName: "BookMarked",
      },
      {
        id: "hifz-special",
        numberBn: "০৩",
        category: "hifz",
        titleBn: "হিফজের বিশেষ শাখা",
        subLabelBn: "নিবিড় তত্ত্বাবধানে দ্রুত হিফজ",
        titleEn: "Accelerated Special Hifz Wing",
        descriptionBn:
          "বিশেষ পদ্ধতিতে নাযেরা সম্পন্ন করা একজন শিক্ষার্থী নিবিড় তত্ত্বাবধানে ছয় মাসেই হিফজ সম্পন্ন করতে সক্ষম হবে ইনশা-আল্লাহ্।",
        modes: ["আবাসিক", "ডে-কেয়ার"],
        iconName: "Sparkles",
      },
      {
        id: "ibtedayi",
        numberBn: "০৪",
        category: "academic",
        titleBn: "ইবতেদায়ী বিভাগ",
        subLabelBn: "প্রাথমিক — প্লে, নার্সারি ও ১ম থেকে ৫ম শ্রেণি",
        titleEn: "Ibtedayi (Primary) Department",
        descriptionBn:
          "সাধারণ ও দ্বীনি শিক্ষার চমৎকার সমন্বয়ে আধুনিক ও বিজ্ঞানসম্মত উপায়ে আনন্দঘন পরিবেশে পাঠদান, যা শিশুর মানসিক ও নৈতিক বিকাশ সুনিশ্চিত করে। আধুনিক সিলেবাসের পাশাপাশি বিশুদ্ধভাবে কুরআন ও হাদিস শিক্ষা এবং আরবি ও ইংরেজি ভাষায় মৌলিক যোগাযোগ দক্ষতা বৃদ্ধি করা হয়। এছাড়া ইবতেদায়ী সমাপনকারী শিক্ষার্থীর জন্য অন্তত ১/২ পারা কুরআন হিফজ সম্পন্ন করার বিশেষ সুযোগ রয়েছে।",
        modes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
        iconName: "GraduationCap",
      },
      {
        id: "mutawassita",
        numberBn: "০৫",
        category: "academic",
        titleBn: "মুতাওয়াসসিতা বিভাগ",
        subLabelBn: "মাধ্যমিক — ৬ষ্ঠ থেকে ১০ম শ্রেণি",
        titleEn: "Mutawassita (Secondary) Department",
        descriptionBn:
          "৬ষ্ঠ থেকে ১০ম শ্রেণি পর্যন্ত (এ বছর শুধু নবম শ্রেণি পর্যন্ত ভর্তি কার্যক্রম চলমান থাকবে)। পর্যায়ক্রমে শ্রেণি বৃদ্ধিসহ ডিজিটাল পদ্ধতিতে পাঠদান করানো হবে। স্বাভাবিক পাঠদানের পাশাপাশি সিলেবাস ভিত্তিক কুরআন ও হাদিস হিফজ করানো হবে।",
        modes: ["আবাসিক", "অনাবাসিক", "ডে-কেয়ার"],
        iconName: "School",
      },
      {
        id: "arabic-special",
        numberBn: "০৬",
        category: "special",
        titleBn: "বিশেষ কোর্স",
        subLabelBn: "আরবি ভাষা শিক্ষার বিশেষ কোর্স",
        titleEn: "Special Arabic Language Course",
        descriptionBn:
          "স্কুল থেকে আসা/স্কুলে অধ্যয়নরত শিক্ষার্থীদের বিশুদ্ধ ও সাবলীলভাবে আরবি পড়া, বোঝা এবং ব্যবহারিক যোগাযোগ দক্ষতা অর্জনের জন্য পরিচালিত বিশেষ কোর্স।",
        modes: ["অনাবাসিক", "ডে-কেয়ার"],
        iconName: "Languages",
      },
    ],
  },

  features: {
    titleBn: "পাঠদান পদ্ধতি ও বিশেষ সুবিধাসমূহ",
    subtitleEn: "Teaching Methodology & Campus Facilities",
    academicGroup: {
      titleBn: "একাডেমিক ও পাঠদান পদ্ধতি",
      subtitleEn: "Academic & Teaching Methodology",
      items: [
        {
          iconName: "GraduationCap",
          text: "বিদেশি বিশ্ববিদ্যালয় থেকে ডিগ্রিপ্রাপ্ত, অভিজ্ঞ ও আন্তরিক শিক্ষকমণ্ডলী দ্বারা পাঠদান",
        },
        {
          iconName: "Languages",
          text: "আরবি ও ইংরেজি ক্লাস আরবি ও ইংরেজি ভার্সনে প্রদান",
        },
        {
          iconName: "MonitorPlay",
          text: "মাল্টিমিডিয়া ক্লাসরুমের সুবিধা ও প্রতি ক্লাসেই পূর্ব পাঠের পর্যালোচনা",
        },
        {
          iconName: "PenTool",
          text: "আরবি, বাংলা ও ইংরেজি হস্তলিপির নিয়মিত অনুশীলন",
        },
        {
          iconName: "Laptop",
          text: "শিক্ষার্থীদের কম্পিউটার প্রশিক্ষণের বিশেষ ব্যবস্থা",
        },
        {
          iconName: "HeartHandshake",
          text: "ছাত্র-ছাত্রীদেরকে মাতৃ স্নেহের সাথে ধৈর্যসহকারে পাঠদান",
        },
        {
          iconName: "Award",
          text: "মাসিক ক্লাস টেস্ট ও প্রতি সেমিস্টারে মডেল টেস্টের ব্যবস্থা; ভালো ফলাফলের জন্য পুরস্কারের মাধ্যমে উৎসাহ প্রদান",
        },
        {
          iconName: "Mic",
          text: "প্রতিভা বিকাশের জন্য সাপ্তাহিক বক্তৃতা প্রশিক্ষণ (আঞ্জুমানে — প্রতি শনিবার বাধ্যতামূলক), বাৎসরিক সাংস্কৃতিক অনুষ্ঠান ও পুরস্কারের ব্যবস্থা",
        },
        {
          iconName: "Library",
          text: "উন্মুক্ত পড়াশোনার জন্য আলাদা পাঠাগারের সু-ব্যবস্থা ও ষান্মাসিক/বাৎসরিক শিক্ষা সফরের সু-ব্যবস্থা",
        },
      ],
    },
    campusGroup: {
      titleBn: "ক্যাম্পাস, নিরাপত্তা ও শিক্ষার্থী কল্যাণ",
      subtitleEn: "Campus, Security & Student Care",
      items: [
        {
          iconName: "ShieldCheck",
          text: "সার্বক্ষণিক সিসি ক্যামেরা দ্বারা পর্যবেক্ষণ ও সার্বক্ষণিক নিরাপত্তা প্রহরীর ব্যবস্থা",
        },
        {
          iconName: "Bus",
          text: "আইপিএস / জেনারেটর সুবিধা ও নিজস্ব পরিবহনের ব্যবস্থা",
        },
        {
          iconName: "Stethoscope",
          text: "আবাসিক ছাত্রদের সার্বক্ষণিক প্রাথমিক চিকিৎসার সু-ব্যবস্থা",
        },
        {
          iconName: "Dumbbell",
          text: "দক্ষ প্রশিক্ষক দ্বারা নিয়মিত শরীর চর্চা/এসেম্বলির ব্যবস্থা ও মানসিক বিকাশে নিয়মিত খেলাধুলা ও বিনোদনের ব্যবস্থা",
        },
        {
          iconName: "Globe",
          text: "অনলাইন ভিত্তিক ছাত্র-ছাত্রীর বিভিন্ন প্রোগ্রাম সম্প্রচার ও নিজস্ব ওয়েব-সাইটে ফলাফলসহ যাবতীয় বিষয় সম্প্রচার",
        },
        {
          iconName: "Users",
          text: "অভিভাবকদের সাথে নিয়মিত মতবিনিময় সভার আয়োজন",
        },
        {
          iconName: "HandHeart",
          text: "বিভিন্ন স্পন্সরের মাধ্যমে এতিমদের জন্য সম্পূর্ণ ফ্রি এর ব্যবস্থা",
        },
      ],
    },
  },

  governingBody: {
    titleBn: "পরিচালনা পর্ষদ",
    subtitleEn: "Governing Body & Institutional Leadership",
    subtitleBn: `${siteConfig.name.headerBn}-এর নীতি-নির্ধারণ ও সুশৃঙ্খল পরিচালনায় নিয়োজিত সম্মানিত দায়িত্বশীলবৃন্দ`,
    members: siteConfig.governingBody,
  },

  feeStructure: {
    titleBn: "শ্রেণিভিত্তিক বয়সসীমা ও একাডেমিক ফি",
    subtitleEn: "Class-Wise Age Limit & Academic Fee Structure",
    headers: [
      "শ্রেণি",
      "বয়স",
      "সেশন (নতুন)",
      "সেশন (পুরাতন)",
      "মাসিক বেতন (নতুন)",
      "মোট (নতুন)",
      "মোট (পুরাতন)",
    ],
    rows: [
      {
        className: "প্লে",
        age: "৪ (চার) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "—",
        monthlyNew: "৮০০/-",
        totalNew: "—",
        totalOld: "—",
      },
      {
        className: "নার্সারি",
        age: "৫ (পাঁচ) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "৮০০/-",
        totalNew: "৬৪০০/-",
        totalOld: "৫৪০০/-",
      },
      {
        className: "গ্রেড ওয়ান",
        age: "৬ (ছয়) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১১০০/-",
        totalNew: "৬৭০০/-",
        totalOld: "৫৭০০/-",
      },
      {
        className: "গ্রেড টু",
        age: "৭ (সাত) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১১০০/-",
        totalNew: "৬৭০০/-",
        totalOld: "৫৭০০/-",
      },
      {
        className: "গ্রেড থ্রি",
        age: "৮ (আট) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১২০০/-",
        totalNew: "৬৮০০/-",
        totalOld: "৫৮০০/-",
      },
      {
        className: "গ্রেড ফোর",
        age: "৯ (নয়) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১২০০/-",
        totalNew: "৬৮০০/-",
        totalOld: "৫৮০০/-",
      },
      {
        className: "গ্রেড ফাইভ",
        age: "১০ (দশ) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৩০০/-",
        totalNew: "৬৯০০/-",
        totalOld: "৫৯০০/-",
      },
      {
        className: "স্ট্যান্ডার্ড সিক্স",
        age: "১১ (এগার) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৪০০/-",
        totalNew: "৭০০০/-",
        totalOld: "৬০০০/-",
      },
      {
        className: "স্ট্যান্ডার্ড সেভেন",
        age: "১২ (বার) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৪০০/-",
        totalNew: "৭০০০/-",
        totalOld: "৬০০০/-",
      },
      {
        className: "স্ট্যান্ডার্ড এইট",
        age: "১৩ (তের) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৫০০/-",
        totalNew: "৭১০০/-",
        totalOld: "৬১০০/-",
      },
      {
        className: "স্ট্যান্ডার্ড নাইন",
        age: "১৪ (চৌদ্দ) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৫০০/-",
        totalNew: "৭১০০/-",
        totalOld: "৬১০০/-",
      },
      {
        className: "বিশেষ ক্লাস",
        age: "—",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৫০০/-",
        totalNew: "৭১০০/-",
        totalOld: "৬১০০/-",
      },
      {
        className: "প্রি-হিফজ",
        age: "৬-৮ (ছয়-আট) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৫০০/-",
        totalNew: "৭১০০/-",
        totalOld: "৬১০০/-",
      },
      {
        className: "হিফজ",
        age: "৯-১০ (নয়-দশ) বছর",
        sessionNew: "৫৬০০/-",
        sessionOld: "৪৫০০/-",
        monthlyNew: "১৫০০/-",
        totalNew: "৭১০০/-",
        totalOld: "৬১০০/-",
      },
    ],
    additionalFees: [
      { label: "ভর্তি ফরম ফি (সকল শ্রেণিতে)", amount: "১৫০/-" },
      { label: "লাইব্রেরি ফি", amount: "১০০/-" },
      { label: "সফটওয়্যার চার্জ (মাসিক)", amount: "৩০/-" },
      { label: "আবাসিক খাবার বাবদ", amount: "৪০০০/-" },
    ],
    lateFeeNote:
      "বি.দ্র: প্রতি মাসের ১৫ তারিখের মধ্যে বেতন পরিশোধ করতে হবে। ১৫ তারিখের পর পরিশোধ করলে ১৫০৳ বিলম্ব ফি এবং ২ বা ততোধিক মাস বকেয়া থাকলে ২০০৳ বিলম্ব ফি প্রযোজ্য হবে।",
  },

  policies: {
    titleBn: "ভর্তি, পোশাক ও নিয়মাবলী",
    subtitleEn: "Admission Requirements, Uniform & Institutional Rules",
    sections: [
      {
        id: "admission-docs",
        titleBn: "আবেদনের সাথে যা দিতে হবে",
        titleEn: "Required Documents for Admission",
        iconName: "FileCheck2",
        type: "list",
        items: [
          "সদ্য তোলা দুই কপি পাসপোর্ট সাইজের রঙিন ছবি",
          "জন্মসনদ পত্রের ফটোকপি",
          "ইয়াতিম শিক্ষার্থীদের জন্য ইয়াতিম সনদপত্র আবশ্যক",
          "পিতা-মাতার এনআইডি কার্ডের ফটোকপি ও ১ কপি ছবি",
        ],
      },
      {
        id: "uniform",
        titleBn: "ইউনিফর্ম (প্রাতিষ্ঠানিক পোশাক)",
        titleEn: "Institutional Dress Code",
        iconName: "Shirt",
        type: "uniform",
        items: [
          {
            group: "বালিকা (ছোট)",
            details:
              "আকাশী কালার গোল জামা, বেগুনি কালার সেলোয়ার ও হিজাব, কেস (সাদা) ও আই.ডি. কার্ড।",
            winter: "শীতকালীন: নেভি ব্লু সুয়েটার",
          },
          {
            group: "বালিকা (বড়)",
            details:
              "কালো বোরকা ও হিজাব, হাত-পা মোজা, কেস (সাদা) ও আই.ডি. কার্ড।",
            winter: "শীতকালীন: নেভি ব্লু সুয়েটার",
          },
        ],
      },
      {
        id: "residential-rules",
        titleBn: "আবাসিক ছাত্রদের অবশ্য করণীয়",
        titleEn: "Mandatory Rules for Residential Students",
        iconName: "Home",
        type: "list",
        items: [
          "কোনো প্রকার তর্ক-বিতর্ক বা ঝগড়ায় লিপ্ত হওয়া যাবে না; সমস্যা হলে সাথে সাথেই দায়িত্বশীলকে অবহিত করতে হবে।",
          "শিক্ষার্থীদের কাছে টাকা-পয়সা, মোবাইল বা কোনো প্রকার ইলেকট্রনিক ডিভাইস রাখা সম্পূর্ণ নিষেধ; অনুমতি ব্যতীত পাঠ্যক্রমের বাইরের বই-পুস্তক রাখা যাবে না।",
          "নির্ধারিত 'গেট পাস' ছাড়া ক্যাম্পাস ত্যাগ করা যাবে না।",
          "জামাআতের সাথে পাঁচ ওয়াক্ত সালাত আদায় ও নিয়মিত তালিম/আমলে উপস্থিত থাকা বাধ্যতামূলক।",
          "নিজের বিছানা, কাপড়-চোপড় ও অন্যান্য জিনিস সর্বদা পরিষ্কার-পরিচ্ছন্ন রাখা এবং মাদ্রাসার নির্ধারিত সময়সূচি মেনে চলা।",
        ],
      },
      {
        id: "visiting-guardian-rules",
        titleBn:
          "আবাসিক ছাত্রদের সাথে সাক্ষাতের নিয়মাবলী ও অভিভাবকদের জন্য জ্ঞাতব্য বিষয়সমূহ",
        titleEn: "Visiting Hours & Guidelines for Guardians",
        iconName: "Users",
        type: "list",
        items: [
          "সাক্ষাতের সময়: শুধু আসর থেকে মাগরিব পর্যন্ত (মহিলা অভিভাবকদের শালীন পোশাকে আসা বাঞ্ছনীয়, গেটে পরিচয় লিপিবদ্ধ করতে হবে, অনুমতি ছাড়া বাইরে বা নির্ধারিত মাসিক ছুটি ও জরুরি প্রয়োজন ছাড়া বাড়ি নেওয়া যাবে না)।",
          "অনাবাসিক শিক্ষার্থীদের ক্লাস শুরুর অন্তত ২০ মিনিট পূর্বে প্রতিষ্ঠানে পৌঁছে দিন; প্রতিদিনের পড়া ও বাড়ির কাজ নিয়মিত তদারকি করুন।",
          "বিনা অনুমতিতে ক্লাসে অনুপস্থিত থাকা যাবে না; প্রয়োজনে পূর্বেই ছুটি মঞ্জুর করে নিন।",
          "শুক্রবার ও শনিবার প্রাতিষ্ঠানিক শ্রেণি কার্যক্রম বন্ধ থাকবে। তবে শনিবারের সাপ্তাহিক বক্তৃতা প্রশিক্ষণে (আঞ্জুমানে) শিক্ষার্থীদের অংশগ্রহণ বাধ্যতামূলক।",
          "পূর্বানুমতি ছাড়া আবাসিক শিক্ষার্থী ক্যাম্পাস ত্যাগ করলে বা গুরুতর শৃঙ্খলাভঙ্গ করলে প্রাতিষ্ঠানিক নিয়মানুযায়ী ব্যবস্থা/ভর্তি বাতিল হতে পারে।",
        ],
      },
    ],
  },

  donationAndContact: {
    donation: {
      titleBn: "যাকাত ও সাদাকাহ তহবিল",
      titleEn: "Zakat & Sadaqah Fund",
      appealBn:
        "আপনার যাকাত/যাকাতের অংশবিশেষ মাদ্রাসায় দান করুন — ইয়াতিম/অসহায়/দরিদ্র মেধাবী শিক্ষার্থীদের সাহায্যে এগিয়ে আসুন।",
      ...siteConfig.donation,
    },
    contact: {
      titleBn: "ঠিকানা ও যোগাযোগ",
      titleEn: "Address & Official Contact",
      addressBn: siteConfig.address.prospectusBn,
      phonesEn: siteConfig.contacts.phone,
      phonesBn: siteConfig.contacts.phoneBn,
      websiteLabel: `www.${siteConfig.contacts.domain}`,
      websiteUrl: siteConfig.contacts.website,
      email: siteConfig.contacts.email,
      facebookLabel: siteConfig.socials.facebookLabel || siteConfig.socials.facebookHandle,
      facebookUrl: siteConfig.socials.facebook,
      youtubeLabel: siteConfig.socials.youtubeLabel || siteConfig.socials.youtubeHandle,
      youtubeUrl: siteConfig.socials.youtube,
    },
  },
};

/**
 * Localized helper function to retrieve translated field cleanly
 * @param {Object|string} fieldObject - e.g. siteConfig.name
 * @param {string} lang - 'bn' | 'en' | 'ar'
 * @param {string} fallback - 'bn'
 * @returns {string}
 */
export function getSiteText(fieldObject, lang = "bn", fallback = "bn") {
  if (!fieldObject) return "";
  if (typeof fieldObject === "string") return fieldObject;
  return fieldObject[lang] || fieldObject[fallback] || fieldObject.bn || "";
}

/**
 * Builds Next.js App Router metadata dynamically from siteConfig.
 * @param {Object} [overrides]
 */
export function getSiteMetadata(overrides = {}) {
  const baseUrl = siteConfig.seo.siteUrl;
  const title = overrides.title || {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  };
  const description = overrides.description || siteConfig.description.shortBn;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    keywords: overrides.keywords || siteConfig.seo.keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title:
        typeof title === "string" ? title : siteConfig.seo.defaultTitle,
      description,
      url: baseUrl,
      siteName: siteConfig.name.headerEn,
      images: [
        {
          url: siteConfig.seo.ogImage,
          width: siteConfig.seo.ogImageWidth,
          height: siteConfig.seo.ogImageHeight,
          alt: siteConfig.seo.ogImageAlt,
        },
      ],
      locale: siteConfig.seo.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.name.fullEn,
      description,
      images: [siteConfig.seo.ogImage],
    },
    alternates: {
      canonical: baseUrl,
    },
  };
}

/**
 * Resolves `{{path.to.value}}` placeholders inside locale strings using siteConfig.
 * Example: "{{name.headerBn}} মেনু" -> "আস-সালাম আইডিয়াল মাদরাসা (এইম) মেনু"
 */
export function interpolateSiteTokens(value) {
  if (typeof value !== "string" || !value.includes("{{")) {
    return value;
  }
  return value.replace(/\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g, (_, tokenPath) => {
    const parts = tokenPath.split(".");
    let cur = siteConfig;
    for (const part of parts) {
      if (cur && typeof cur === "object" && part in cur) {
        cur = cur[part];
      } else {
        return "";
      }
    }
    return cur == null ? "" : String(cur);
  });
}

export default siteConfig;
