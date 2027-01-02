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
  dbName: process.env.MONGODB_DB_NAME || "amanah",

  // ---------------------------------------------------------------------------
  // 1. INSTITUTION IDENTITY (Amanah Academy – Single Source of Truth)
  // ---------------------------------------------------------------------------
  name: {
    bn: "আমানাহ অ্যাকাডেমি",
    en: "Amanah Academy",
    ar: "أكاديمية أمانة",
    branchBn: "ঈশ্বরগঞ্জ, ময়মনসিংহ",
    branchEn: "Ishwarganj, Mymensingh",
    branchAr: "إيشوارغنج، ميمنسينغ",
    short: "AA",
    shortBn: "(ঈশ্বরগঞ্জ, ময়মনসিংহ)",
    initials: "AA",
    fullBn: "আমানাহ অ্যাকাডেমি",
    fullEn: "Amanah Academy",
    fullAr: "أكاديمية أمانة",
    headerBn: "আমানাহ অ্যাকাডেমি",
    headerEn: "Amanah Academy",
    headerAr: "أكاديمية أمانة",
    upperEn: "AMANAH ACADEMY – ISHWARGANJ",
  },

  slogan: {
    bn: "প্রজন্মের আলোকিত পাঠশালা",
    en: "Enlightened School for the Generation",
    ar: "مدرسة الجيل المشرق",
    taglineBn: "“প্রজন্মের আলোকিত পাঠশালা”",
    taglineEn: "Enlightened School for the Generation",
    taglineAr: "مدرسة الجيل المشرق",
  },

  description: {
    bn: "কিন্ডারগার্টেন, স্কুল, কলেজ ও বিশ্ববিদ্যালয় শিক্ষার্থী এবং সববয়সী মানুষের জন্য ব্যাচভিত্তিক কুরআন ও দ্বীন শিক্ষার অনন্য আয়োজন।",
    en: "A unique batch-based Quran and Islamic education initiative for kindergarten, school, college, and university students as well as learners of all ages at Amanah Academy.",
    ar: "مبادرة متميزة لتعليم القرآن والعلوم الإسلامية بنظام الدفعات لطلاب رياض الأطفال والمدارس والكليات والجامعات وجميع الأعمار في أكاديمية أمانة.",
    shortBn:
      "কিন্ডারগার্টেন, স্কুল, কলেজ ও বিশ্ববিদ্যালয় শিক্ষার্থী এবং সববয়সী মানুষের জন্য ব্যাচভিত্তিক কুরআন ও দ্বীন শিক্ষার অনন্য আয়োজন।",
    shortEn:
      "A unique batch-based Quran and Islamic education initiative for students and learners of all ages at Amanah Academy, Ishwarganj, Mymensingh.",
  },

  establishedYear: {
    bn: "২০২৬",
    en: "2026",
    displayBn: "২০২৬",
    displayEn: "Est. 2026",
  },

  eiin: "",
  registrationNo: {
    bn: "ঈশ্বরগঞ্জ, ময়মনসিংহ",
    en: "Ishwarganj, Mymensingh",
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
    staff: "ID NO-AA ST-",
    teacher: "AA-T-",
    certificateRefExample: "AA/2026/COM-001",
  },

  // ---------------------------------------------------------------------------
  // 1B. DIRECTORS / MANAGEMENT, BATCH TIMINGS & PROSPECTUS PROGRAMS
  // ---------------------------------------------------------------------------
  directors: [
    {
      id: "maruf-al-mahmud",
      nameBn: "মারুফ আল মাহমুদ",
      nameEn: "Maruf Al Mahmud",
      nameAr: "معروف المحمود",
      roleBn: "পরিচালক",
      roleEn: "Director",
      roleAr: "المدير",
      credentialBn: "পরিচালনায় — আমানাহ অ্যাকাডেমি",
      credentialEn: "Management — Amanah Academy",
      credentialAr: "الإدارة — أكاديمية أمانة",
    },
    {
      id: "mujaddid-sanim",
      nameBn: "মুজাদ্দিদ সানীম",
      nameEn: "Mujaddid Sanim",
      nameAr: "مجدد سنيم",
      roleBn: "পরিচালক",
      roleEn: "Director",
      roleAr: "المدير",
      credentialBn: "পরিচালনায় — আমানাহ অ্যাকাডেমি",
      credentialEn: "Management — Amanah Academy",
      credentialAr: "الإدارة — أكاديمية أمانة",
    },
  ],

  batchTimings: {
    dailyDurationBn: "প্রতিদিন মাত্র ১ ঘণ্টা",
    dailyDurationEn: "Daily only 1 hour",
    dailyDurationAr: "ساعة واحدة فقط يومياً",
    shiftsSummaryBn: "সকাল-বিকাল, সন্ধ্যা — একাধিক ব্যাচের ব্যবস্থা",
    shiftsSummaryEn: "Morning, Afternoon & Evening — Multiple Batches",
    shiftsSummaryAr: "صباحاً وعصراً ومساءً — دفعات متعددة",
    admissionStatusBn: "ভর্তি চলছে",
    admissionStatusEn: "Admission Going On",
    admissionStatusAr: "باب القبول مفتوح",
    audienceBn:
      "কিন্ডারগার্টেন, স্কুল, কলেজ ও বিশ্ববিদ্যালয় শিক্ষার্থী এবং সববয়সী মানুষের জন্য ব্যাচভিত্তিক কুরআন ও দ্বীন শিক্ষার অনন্য আয়োজন",
    audienceEn:
      "A unique batch-based Quran and Islamic education initiative for kindergarten, school, college, and university students and learners of all ages",
  },

  guardianMessage: {
    titleBn: "প্রিয় অভিভাবকগণ",
    titleEn: "Dear Guardians",
    paragraphsBn: [
      "আমাদের সন্তানরা কেবল ভবিষ্যৎ এর উত্তরসূরি নয়। আমাদের সন্তানরা এক একটি পবিত্র আমানত—যাদের অন্তরে ঈমানের আলো জ্বালানো, চরিত্রে পবিত্রতা আনা এবং জীবনকে দ্বীনের ছায়ায় গড়ে তোলা, আমাদের সবার দায়িত্ব—আর সেই দায়িত্ব পালন করা মানেই একটি বড়ো ইবাদাতে শরিক হওয়া। আজকের সমাজে কেবল ভালো রেজাল্ট নয়, বরং প্রয়োজন এমন এক প্রজন্ম যারা সর্বদা আল্লাহভীরু, মা-বাবার অনুগত, নৈতিকভাবে দৃঢ়, এবং জীবনের প্রতিটি পদক্ষেপে দ্বীনের অনুসরণকারী হয়ে উঠবে।",
      "এই বিশ্বাস ও দায়বদ্ধতা থেকেই আমানাহ অ্যাকাডেমির পথচলা। যেখানে শিশু-কিশোররা পাবে বিশুদ্ধ কুরআন শিক্ষা, ইসলামি ফিকহ, ইসলামি আকিদা, আদব-আখলাকের চর্চা এবং সুন্নাহভিত্তিক একটি দ্বীনি পরিবেশ। আমরা শুধু পড়ানোর মধ্যে সীমাবদ্ধ নই। আমরা গড়ে তুলতে চাই এমন এক আলোকিত প্রজন্ম, যারা হবে দুনিয়ার সৌন্দর্য ও আখিরাতের সফলতা।",
    ],
  },

  visionExtended: {
    titleBn: "আমাদের লক্ষ্য শুধু শিশুদের দ্বীন শিক্ষা নয়",
    titleEn: "Our Mission Goes Beyond Children's Islamic Education",
    paragraphsBn: [
      "আমরা বিশ্বাস করি: সমাজের প্রতিটি মানুষ দ্বীন জানার অধিকার রাখে এবং দ্বীন শেখার প্রয়োজনও তাদের সবার। তাই আমানাহ অ্যাকাডেমিতে আমরা চালু করেছি সব বয়স ও শ্রেণি-পেশার মানুষের জন্য বিশেষ দ্বীনি শিক্ষার আয়োজন। বিভিন্ন কোর্সে চব্বিশ ঘণ্টা হতে মাত্র এক ঘণ্টা হতে পারে আপনার এবং আপনার সন্তানের দুনিয়া ও আখিরাতের পুঁজি।",
      "আমরা শিক্ষক—আপনারা অভিভাবক ও দ্বীন প্রিয় মুসলমান। এই মহৎ যাত্রা আমাদের সম্মিলিত দায়িত্ব। একটি সিদ্ধান্ত—আপনার সন্তানের ভবিষ্যৎ যেমন বদলে দিতে পারে, তেমনি আপনার নিজের জীবনকেও আলোকিত করতে পারে।",
      "আমানাহ অ্যাকাডেমির দরজা খোলা আপনার জন্য, আপনার সন্তানের জন্য এবং এই সমাজের প্রতিটি মানুষের হৃদয়ে দ্বীনের আলো পৌঁছে দেওয়ার জন্য। আজই যুক্ত হোন এই আলোর কাফেলায়। আপনার সন্তানকে দিন দ্বীনের ছায়ায় বেড়ে ওঠার সুযোগ, এবং নিজেকেও দিন; দ্বীনকে জানার ও ভালোবাসার সুযোগ।",
    ],
  },

  programs: [
    {
      id: "after-school-maktab",
      numberBn: "০১",
      badgeBn: "শিশু ও কিশোর-কিশোরী · দৈনিক ১ ঘণ্টা",
      badgeEn: "Children & Teens · Daily 1 Hour",
      titleBn: "আফটার স্কুল মাকতাব",
      titleEn: "After School Maktab",
      descriptionBn:
        "এই কোর্সটি কচিকাঁচা শিশু এবং কিশোর-কিশোরীদের জন্য বয়স আনুপাতিক উপযোগী সিলেবাসে প্রস্তুত করা হয়েছে। এখানে দৈনিক ১ ঘণ্টা করে কুরআনের অক্ষরজ্ঞান থেকে শুরু করে সম্পূর্ণ নাযেরায়ে কুরআন শেখানো হবে। পাশাপাশি কুরআনের মৌলিক ও ফজিলতপূর্ণ সূরা মুখস্থ, প্রয়োজনীয় দোয়া ও নির্বাচিত হাদিস মুখস্থ, মৌলিক আকিদা, প্রয়োজনীয় মাসআলা-মাসায়েলসহ প্রাথমিক ফিকহ ও আদব-আখলাক (ইসলামী শিষ্টাচার) শেখানো হবে।",
      href: "/admission/form",
      image: "/nice_campas.jpg",
    },
    {
      id: "after-school-hifz",
      numberBn: "০২",
      badgeBn: "সাধারণ শিক্ষার পাশাপাশি হিফজ",
      badgeEn: "Hifz Alongside Regular Schooling",
      titleBn: "আফটার স্কুল হিফজ প্রোগ্রাম",
      titleEn: "After School Hifz Program",
      descriptionBn:
        "অনেক অভিভাবকের স্বপ্ন—তাদের সন্তান যেন প্রাতিষ্ঠানিক পড়াশোনার ক্ষতি না করেই সাধারণ শিক্ষার পাশাপাশি একজন হাফেজে কুরআন হিসেবে গড়ে ওঠে। এই মহৎ চাওয়াকে সম্মান জানিয়ে আমরা চালু করেছি একটি বিশেষ হিফজ প্রোগ্রাম। এই প্রোগ্রামে অভিজ্ঞ ও যত্নশীল হাফেজ শিক্ষকদের তত্ত্বাবধানে শিক্ষার্থীরা প্রতিদিন নির্ধারিত সময় হিফজের পাঠ গ্রহণ করবে। বিশুদ্ধ উচ্চারণ, তাজবিদের সঠিক প্রয়োগ, এবং ইসলামি আদব-আখলাকের বাস্তবচর্চার মাধ্যমে শিক্ষার্থীদের জন্য ভারসাম্যপূর্ণ, অনুপ্রেরণামূলক ও সুন্নাহসম্মত পরিবেশে হিফজ করানো হবে, ইন শা আল্লাহ।",
      href: "/admission/form",
      image: "/assembly1.jpg",
    },
    {
      id: "adult-education",
      numberBn: "০৩",
      badgeBn: "নারী ও পুরুষ · পৃথক ব্যাচ",
      badgeEn: "Men & Women · Separate Batches",
      titleBn: "বয়স্ক শিক্ষা কোর্স (নারী-পুরুষ)",
      titleEn: "Adult Education Course (Men & Women)",
      descriptionBn:
        "যেসব প্রাপ্তবয়স্ক নারী ও পুরুষ শৈশবে মৌলিক দ্বীনি শিক্ষা অর্জনের সুযোগ থেকে বঞ্চিত হয়েছেন, তাদের জন্য এই কোর্সটি অত্যন্ত সহায়ক। দৈনিক মাত্র এক ঘণ্টার পরিকল্পিত পাঠদানের মাধ্যমে শিক্ষার্থীরা কুরআনের অক্ষরজ্ঞান থেকে বিশুদ্ধভাবে নাযেরা পড়তে পারা, গুরুত্বপূর্ণ দোয়া, আমল, ঈমান, আকিদা ও নামাজসহ অন্যান্য ইবাদাত সংশ্লিষ্ট মাসায়েল, এবং ইসলামি জীবনব্যবস্থার মৌলিক আদব-আখলাক শিখতে সক্ষম হবে। নারী ও পুরুষদের জন্য পৃথক যুগোপযোগী সিলেবাসের মাধ্যমে সম্মানজনক ও সহজবোধ্য পরিবেশে শিক্ষা প্রদান নিশ্চিত করা হবে, ইন শা আল্লাহ।",
      href: "/admission/form",
      image: "/teachers_training.jpg",
    },
    {
      id: "tajweed-course",
      numberBn: "০৪",
      badgeBn: "মেয়াদ: ৩ মাস",
      badgeEn: "Duration: 3 Months",
      titleBn: "তাজবিদ কোর্স",
      titleEn: "Tajweed Course",
      descriptionBn:
        "কুরআন তিলাওয়াতের সৌন্দর্য ও বিশুদ্ধতা অর্জনে তাজবিদের বিকল্প নেই। সব বয়সী শিক্ষার্থীদের জন্য উপযোগী এ কোর্সে তাজবিদের গুরুত্বপূর্ণ নিয়মাবলি সহজ ও বাস্তবসম্মতভাবে শেখানো হবে। তিন মাস মেয়াদি এ কোর্সটি শুধুমাত্র প্রাথমিক শিক্ষার্থীদের জন্য নয়, বরং যারা ইতিমধ্যে কুরআন তিলাওয়াত করতে পারেন তাদের জন্যও। এই কোর্সটি তিলাওয়াতকে আরও বিশুদ্ধ ও হৃদয়গ্রাহী করে তুলবে, ইন শা আল্লাহ।",
      href: "/admission/form",
      image: "/assembly3.jpg",
    },
    {
      id: "arabic-quran-understanding",
      numberBn: "০৫",
      badgeBn: "মেয়াদ: ৬ মাস",
      badgeEn: "Duration: 6 Months",
      titleBn: "প্রাথমিক আরবি ভাষা শিক্ষা ও কুরআন অনুধাবন কোর্স",
      titleEn: "Elementary Arabic Language & Quran Understanding Course",
      descriptionBn:
        "পবিত্র কুরআন শুধু তিলাওয়াতের গ্রন্থ নয়, বরং জীবন পরিচালনার সর্বোত্তম দিক-নির্দেশনা। সেই নির্দেশনা বুঝে গ্রহণ করতে হলে প্রয়োজন আরবি ভাষাগত দক্ষতা। ছয় মাস মেয়াদি এই কোর্সে আরবি ভাষার বুনিয়াদি ও প্রাসঙ্গিক ব্যাকরণ, শব্দার্থ ও বাক্যগঠন ইত্যাদির মাধ্যমে শিক্ষার্থীদের কুরআন বোঝার প্রাথমিক সক্ষমতা গড়ে তোলা হবে। এ কোর্স কুরআন পাঠে গভীরতা ও হৃদয়ঙ্গম উপলব্ধি এনে দেবে, ইন শা আল্লাহ।",
      href: "/admission/form",
      image: "/price.jpg",
    },
    {
      id: "post-ssc-hsc-farze-ain",
      numberBn: "০৬",
      badgeBn: "মেয়াদ: ৪০ দিন",
      badgeEn: "Duration: 40 Days",
      titleBn: "এসএসসি ও এইচএসসি পরীক্ষা পরবর্তী ফরজে আইন কোর্স",
      titleEn: "Post-SSC & HSC Farze Ain Course",
      descriptionBn:
        "এসএসসি ও এইচএসসি পরীক্ষার পর শিক্ষার্থীরা একটি দীর্ঘ ছুটি পেয়ে থাকে, যা অনেকেই অবহেলায় নষ্ট করে ফেলে। অথচ এই সময়টি হতে পারে আত্মগঠনের জন্য এক অনন্য সুযোগ। সে প্রেক্ষিতে আমাদের থাকছে ৪০ দিনের \"কোরআন শিক্ষা ও ফরজে আইন কোর্স\"। এ কোর্সে শিক্ষার্থীরা বিশুদ্ধভাবে কুরআন তিলাওয়াত শেখার পাশাপাশি ঈমান, নামাজ, রোজা, হালাল-হারাম, পর্দা, আখলাকসহ ইসলামের মৌলিক বিষয়গুলো সম্পর্কে পরিষ্কার ধারণা লাভ করবে। অ্যাকাডেমিক জীবনের গুরুত্বপূর্ণ এক সন্ধিক্ষণে এসে কোর্সটি শিক্ষার্থীদের দ্বীনি ভিত্তি গড়তে সহায়ক হবে, ইন শা আল্লাহ।",
      href: "/admission/form",
      image: "/Assembly2.jpg",
    },
    {
      id: "fiqh-course",
      numberBn: "০৭",
      badgeBn: "সব বয়সী মানুষের জন্য",
      badgeEn: "For All Ages",
      titleBn: "ফিকহ শিক্ষা কোর্স",
      titleEn: "Fiqh Education Course",
      descriptionBn:
        "ইসলামি জীবনযাপনে শরীয়তের সঠিক জ্ঞান অপরিহার্য। তাই আমাদের ফিকহ কোর্সে অন্তর্ভুক্ত করা হয়েছে নামাজ, রোজা, যাকাত, হজ্জসহ ইসলামী জীবনের মূল ভিত্তি ও আহকামের বিস্তারিত আলোচনা। এছাড়াও দৈনন্দিন জীবনে প্রযোজ্য হালাল-হারামের বিধানসমূহ সহজভাবে উপস্থাপন করা হবে। সব বয়সী মানুষের জন্য এটি হবে এক উপকারী ও প্রয়োজনীয় কোর্স, ইন শা আল্লাহ।",
      href: "/admission/form",
      image: "/prise.jpg",
    },
    {
      id: "vacation-course",
      numberBn: "০৮",
      badgeBn: "স্কুল, কলেজ ও বিশ্ববিদ্যালয় শিক্ষার্থী",
      badgeEn: "School, College & University Students",
      titleBn: "ভ্যাকেশন কোর্স",
      titleEn: "Vacation Course",
      descriptionBn:
        "স্কুল, কলেজ ও বিশ্ববিদ্যালয়ে অধ্যয়নরত শিক্ষার্থীদের বিভিন্ন অ্যাকাডেমিক ছুটিকে কাজে লাগিয়ে প্রয়োজনীয় দ্বীন শেখানোর লক্ষ্যেই এই কোর্সটি তৈরি করা হয়েছে। এখানে শিক্ষার্থীরা বিশুদ্ধভাবে কুরআন তিলাওয়াত শিখার পাশাপাশি, ঈমান-ইবাদাত, লেনদেন, সামাজিকতা ও ইসলামি শিষ্টাচার বিষয়ে মৌলিক জ্ঞান অর্জন করবে এবং প্রয়োজনীয় দু'আ ও মাসআলা-মাসায়েল জানতে পারবে। যা তাদের দৈনন্দিন জীবনে দ্বীনের উপর দৃঢ়ভাবে চলতে সহায়ক হবে। তাই ছুটির সময়টুকু হয়ে উঠবে এক অর্থবহ ও বরকতময় আত্মগঠনের অনন্য সফর।",
      href: "/admission/form",
      image: "/nice_campas.jpg",
    },
    {
      id: "dawah-course",
      numberBn: "০৯",
      badgeBn: "মেয়াদ: ৬ মাস",
      badgeEn: "Duration: 6 Months",
      titleBn: "দাওয়াহ কোর্স",
      titleEn: "Dawah Course",
      descriptionBn:
        "দিকে দিকে ইসলামের বাণী পৌঁছে দিতে প্রয়োজন অসংখ্য দাঈ। সেই লক্ষ্যেই আমানাহ অ্যাকাডেমির উদ্যোগে চালু হয়েছে ৬ মাসের \"দাওয়াহ কোর্স\"। এ কোর্সে ধাপে ধাপে অন্তর্ভুক্ত রয়েছে দাওয়াহর মৌলিক শিক্ষা, কুরআন-হাদীস অধ্যয়ন, কার্যকর যোগাযোগ ও বক্তৃতা কৌশল, এবং তুলনামূলক ধর্মতত্ত্ব। অভিজ্ঞ দাঈ, আলেম ও প্রশিক্ষকদের তত্ত্বাবধানে গড়ে উঠবে এমন এক প্রজন্ম, যারা সঠিক জ্ঞান, উত্তম চরিত্র ও দক্ষতার সাথে ঘরে ঘরে ইসলামের সুমহান বার্তা পৌঁছে দিতে সক্ষম হবে ইন শা আল্লাহ।",
      href: "/admission/form",
      image: "/teachers_training.jpg",
    },
  ],

  libraryAndActivities: {
    libraryTitleBn: "পাঠাগার ও পাঠচক্র কার্যক্রম",
    libraryDescriptionBn:
      "বর্তমান ডিভাইস নির্ভর যুগে বই পড়ার অভ্যাস দ্রুত হারিয়ে যাচ্ছে; ফলে অল্প বয়সেই শিশুরা মোবাইলে আসক্ত হয়ে পড়ছে। একটি বইপ্রেমী প্রজন্ম গড়ে তুলতে আমানাহ অ্যাকাডেমি চালু করেছে শিশু-কিশোর বিশেষায়িত নিজস্ব পাঠাগার। এখানে শিক্ষার্থীরা বয়স উপযোগী ইসলামি গল্প, ইতিহাস, সিরাত, ইসলামি জ্ঞান, বিজ্ঞান ও সাহিত্যসহ নানা বিষয়ভিত্তিক বইয়ের সঙ্গে পরিচিত হবে। নিয়মিত পাঠাভ্যাস গড়ে তুলবে দৃঢ় কল্পনাশক্তি, সৃজনশীলতা ও পরিশীলিত মানসিকতা। সে লক্ষ্যেই থাকবে ধারাবাহিক পাঠচক্র, বিষয়ভিত্তিক আলোচনা সভা ও পাঠ প্রতিযোগিতা—যা পাঠাভ্যাসকে করবে আনন্দময় ও প্রাণবন্ত।",
    otherTitleBn: "অন্যান্য কার্যক্রম",
    otherDescriptionBn:
      "এছাড়াও আমাদের এখানে থাকছে নফসের আত্মশুদ্ধির উদ্দেশ্যে নিয়মিত মাসিক ইসলাহি মজলিস, নারীদের জন্য বিশেষ তালীমের ব্যবস্থা, সময়ে সময়ে বিষয়ভিত্তিক সভা-সেমিনার, বিভিন্ন প্রতিযোগিতা এবং শিক্ষার্থীদের মানসিক ও চারিত্রিক উন্নয়নের জন্য কাউন্সেলিং কার্যক্রম, দক্ষতা বিকাশমূলক ওয়ার্কশপ ও বিভিন্ন সৃজনশীল অনুষ্ঠান।",
  },

  // ---------------------------------------------------------------------------
  // 2. SEO, AUTH & STORAGE CONFIGURATION
  // ---------------------------------------------------------------------------
  auth: {
    trustedOrigins: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      process.env.NEXT_PUBLIC_SITE_URL || "https://amanahacademy.edu.bd",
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
      process.env.NEXT_PUBLIC_SITE_URL || "https://amanahacademy.edu.bd",
    defaultTitle: "Amanah Academy",
    titleTemplate: "%s | আমানাহ অ্যাকাডেমি (Amanah Academy)",
    ogImage: "/og-image.png",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: "Amanah Academy – Enlightened School for the Generation",
    locale: "bn_BD",
    keywords: [
      "Amanah Academy",
      "আমানাহ অ্যাকাডেমি",
      "প্রজন্মের আলোকিত পাঠশালা",
      "Amanah Academy Ishwarganj",
      "ঈশ্বরগঞ্জ কুরআন শিক্ষা",
      "After School Maktab Ishwarganj",
      "After School Hifz Program",
      "Tajweed Course",
      "Dawah Course",
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. BRANDING, MEDIA & FONT ASSETS
  // ---------------------------------------------------------------------------
  assets: {
    logo: "/logo.jpg",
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
      badgeBn: "ভর্তি চলছে · প্রতিদিন মাত্র ১ ঘণ্টা",
      badgeEn: "Admission Going On · Daily 1 Hour",
      badgeAr: "باب القبول مفتوح · ساعة واحدة يومياً",
      titleBn: "আমানাহ অ্যাকাডেমি",
      titleEn: "Amanah Academy",
      titleAr: "أكاديمية أمانة",
      subtitleBn: "প্রজন্মের আলোকিত পাঠশালা",
      subtitleEn: "Enlightened School for the Generation",
      subtitleAr: "مدرسة الجيل المشرق",
    },
    {
      image: "/teachers_training.jpg",
      badgeBn: "ব্যাচভিত্তিক কুরআন ও দ্বীন শিক্ষা",
      badgeEn: "Batch-Based Quran & Islamic Education",
      badgeAr: "تعليم القرآن والعلوم الإسلامية بالدفعات",
      titleBn: "সকাল-বিকাল, সন্ধ্যা",
      titleEn: "Morning, Afternoon & Evening",
      titleAr: "صباحاً وعصراً ومساءً",
      subtitleBn: "সববয়সী শিক্ষার্থীদের জন্য একাধিক ব্যাচের ব্যবস্থা",
      subtitleEn: "Multiple batches for learners of all ages",
      subtitleAr: "دفعات متعددة لجميع الأعمار",
    },
    {
      image: "/nice_campas.jpg",
      badgeBn: "পাঠাগার ও পাঠচক্র কার্যক্রম",
      badgeEn: "Library & Reading Circle",
      badgeAr: "المكتبة وحلقات القراءة",
      titleBn: "শিশু-কিশোর বিশেষায়িত পাঠাগার",
      titleEn: "Dedicated Youth Library",
      titleAr: "مكتبة مخصصة للأطفال والناشئة",
      subtitleBn: "বইপ্রেমী ও আলোকিত প্রজন্ম গড়ে তোলার প্রয়াস",
      subtitleEn: "Nurturing a book-loving and enlightened generation",
      subtitleAr: "بناء جيل محب للقراءة ومستنير",
    },
  ],

  // ---------------------------------------------------------------------------
  // 4. CONTACT & LOCATION INFO
  // ---------------------------------------------------------------------------
  contacts: {
    phone: ["01602-121642", "01744-652513"],
    phoneBn: ["০১৬০২-১২১ ৬৪২", "০১৭৪৪-৬৫২৫১৩"],
    primaryPhone: "01602-121642, 01744-652513",
    primaryPhoneIntl: "+8801602-121642, +8801744-652513",
    primaryPhoneBn: "০১৬০২-১২১ ৬৪২, ০১৭৪৪-৬৫২৫১৩",
    primaryPhoneAr: "٠١٦٠٢-١٢١٦٤٢، ٠١٧٤٤-٦٥٢٥١٣",
    officePhone: "01602-121642, 01744-652513",
    officePhoneBn: "০১৬০২-১২১ ৬৪২, ০১৭৪৪-৬৫২৫১৩",
    officePhoneAr: "٠١٦٠٢-١٢١٦٤٢، ٠١٧٤٤-٦٥٢٥١٣",
    whatsapp: "01602-121642",
    whatsappRaw: "8801602121642",
    whatsappBn: "০১৬০২-১২১ ৬৪২, ০১৭৪৪-৬৫২৫১৩",
    email: "info@amanahacademy.edu.bd",
    emailHref: "mailto:info@amanahacademy.edu.bd",
    website: "https://amanahacademy.edu.bd",
    domain: "amanahacademy.edu.bd",
    portalEmailDomain:
      process.env.NEXT_PUBLIC_PORTAL_EMAIL_DOMAIN || "portal.amanah.local",
  },

  address: {
    bn: "কালীবাড়ি রোড [মন্দির সংলগ্ন] ঈশ্বরগঞ্জ, ময়মনসিংহ",
    prospectusBn: "কালীবাড়ি রোড [মন্দির সংলগ্ন] ঈশ্বরগঞ্জ, ময়মনসিংহ",
    en: "Kalibari Road (Adjacent to Mandir), Ishwarganj, Mymensingh",
    ar: "طريق كاليباري [بجوار المعبد]، إيشوارغنج، ميمنسينغ",
    shortBn: "ঈশ্বরগঞ্জ, ময়মনসিংহ",
    shortEn: "Ishwarganj, Mymensingh",
    shortAr: "إيشوارغنج، ميمنسينغ",
    campusAddressBn: "কালীবাড়ি রোড [মন্দির সংলগ্ন] ঈশ্বরগঞ্জ, ময়মনসিংহ",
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
    nameBn: "আমানাহ অ্যাকাডেমি ক্যাম্পাস",
    nameEn: "Amanah Academy Campus",
    timezone: "Asia/Dhaka",
  },

  officeHours: {
    bn: "শনিবার - বৃহস্পতিবার, সকাল-বিকাল ও সন্ধ্যা",
    en: "Saturday - Thursday, Morning, Afternoon & Evening",
    ar: "السبت - الخميس، صباحاً وعصراً ومساءً",
  },

  googleMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57975.0!2d90.58!3d24.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQxJzI5LjQiTiA5MMKwMzYnMDQuMyJF!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd",

  // ---------------------------------------------------------------------------
  // 5. SOCIAL MEDIA & DEVELOPER CREDIT
  // ---------------------------------------------------------------------------
  socials: {
    facebook: "https://www.facebook.com/",
    facebookHandle: "amanahacademy.ishwarganj",
    facebookLabel: "Amanah Academy – Ishwarganj",
    youtube: "https://www.youtube.com/",
    youtubeHandle: "@amanahacademy-ishwarganj",
    youtubeLabel: "Amanah Academy – Ishwarganj",
    whatsapp: "https://wa.me/8801602121642",
  },

  // ---------------------------------------------------------------------------
  // 5B. OFFICIAL GOVERNING BODY & ZAKAT / SADAQAH DONATION DETAILS
  // ---------------------------------------------------------------------------
  governingBody: [
    {
      id: "maruf-al-mahmud",
      nameBn: "মারুফ আল মাহমুদ",
      nameEn: "Maruf Al Mahmud",
      roleBn: "পরিচালক",
      roleEn: "Director",
      credentialBn: "পরিচালনায় — আমানাহ অ্যাকাডেমি",
    },
    {
      id: "mujaddid-sanim",
      nameBn: "মুজাদ্দিদ সানীম",
      nameEn: "Mujaddid Sanim",
      roleBn: "পরিচালক",
      roleEn: "Director",
      credentialBn: "পরিচালনায় — আমানাহ অ্যাকাডেমি",
    },
  ],

  donation: {
    accountName: "Amanah Academy",
    accountNumber: "190712100000015",
    bankName: "Shahjalal Islami Bank PLC",
    branchName: "Ishwarganj Branch",
    bankFull: "Shahjalal Islami Bank PLC, Ishwarganj",
    mobileBankingLabel: "bKash / Nagad",
    mobileBankingShortLabel: "bKash / Nagad",
    mobileBankingNumber: "01602-121642",
    mobileBankingNumberBn: "০১৬০২-১২১ ৬৪২",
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
        name: "Amanah Academy",
        nameBn: "জেনারেল ব্যাংক হিসাব-১৫",
        openingBalance: 25069.02,
        isDefault: true,
        headKeywords: ["১৫", "জেনারেল"],
      },
      {
        fundKey: "future_fund",
        accountNumber: "19071213000673",
        name: "Amanah Academy (Future Fund)",
        nameBn: "ফিউচার ফান্ড ব্যাংক হিসাব-৬৭৩",
        openingBalance: 38220.52,
        isDefault: false,
        headKeywords: ["৬৭৩", "673", "ফিউচার"],
      },
      {
        fundKey: "donation_fund",
        accountNumber: "19071210000674",
        name: "Amanah Academy (Donation Fund)",
        nameBn: "ডোনেশন ফান্ড ব্যাংক হিসাব-৬৭৪",
        openingBalance: 202892.51,
        isDefault: false,
        headKeywords: ["৬৭৪", "674", "ডোনেশন", "সাদাকাহ"],
      },
      {
        fundKey: "zakath_fund",
        accountNumber: "19071210000675",
        name: "Amanah Academy (Zakath Fund)",
        nameBn: "যাকাত ফান্ড ব্যাংক হিসাব-৬৭৫",
        openingBalance: 9371.1,
        isDefault: false,
        headKeywords: ["৬৭৫", "675", "যাকাত"],
      },
      {
        fundKey: "yeatim_fund",
        accountNumber: "19071210000804",
        name: "Amanah Academy (Yeatim Fund)",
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
      bn: "ভর্তি চলছে • আমানাহ অ্যাকাডেমি",
      en: "Admission Going On • Amanah Academy",
      ar: "باب القبول مفتوح • أكاديمية أمانة",
    },
    urgentNoticeBn:
      "আমানাহ অ্যাকাডেমিতে সকাল-বিকাল ও সন্ধ্যা একাধিক ব্যাচে ভর্তি চলছে! প্রতিদিন মাত্র ১ ঘণ্টা।",
    urgentNoticeEn:
      "Admission is going on at Amanah Academy across morning, afternoon, and evening batches — daily only 1 hour!",
    urgentNoticeAr:
      "باب القبول مفتوح الآن في أكاديمية أمانة للفترات الصباحية والعصرية والمسائية — ساعة واحدة فقط يومياً!",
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
    orgCode: "AA",
    lostReturnNoteEn:
      "If found, please return this card to the Amanah Academy Office (Kalibari Road, Ishwarganj, Mymensingh) or contact the official number listed below.",
    lostReturnNoteBn:
      "কার্ডটি হারানো অবস্থায় পাওয়া গেলে অনুগ্রহ করে আমানাহ অ্যাকাডেমি অফিসে (কালীবাড়ি রোড [মন্দির সংলগ্ন] ঈশ্বরগঞ্জ, ময়মনসিংহ) জমা দিন অথবা নিচের নম্বরে যোগাযোগ করুন।",
    whatsappDefaultMessage:
      "আসসালামু আলাইকুম, আমি আমানাহ অ্যাকাডেমি সম্পর্কে জানতে চাই।",
    whatsappDefaultMessageEn:
      "Assalamu Alaikum, I would like to know more about Amanah Academy.",
    whatsappDefaultMessageAr:
      "السلام عليكم، أود معرفة المزيد عن أكاديمية أمانة.",
  },

  assistant: {
    chatbotWelcomeBn:
      "আস-সালামু আলাইকুম! আমি আমানাহ অ্যাকাডেমির এআই সহকারী। ভর্তি, কোর্স, ক্লাসের সময়সূচি, সিলেবাস বা নোটিশ সম্পর্কে যেকোনো প্রশ্ন করুন।",
    chatbotWelcomeEn:
      "Assalamu Alaikum! I am the AI assistant of Amanah Academy. Ask me anything about admission, courses, class schedule, syllabus, or notices.",
    chatbotWelcomeAr:
      "السلام عليكم! أنا المساعد الذكي لأكاديمية أمانة. اسألني أي شيء حول القبول أو الدورات أو مواعيد الفصول أو المنهج أو الإعلانات.",
    fatwaHeaderBadgeBn: "শরয়ী ফতোয়া অনুসন্ধান ও রেফারেন্স সেবা",
  },

  // ---------------------------------------------------------------------------
  // 7A. AMANAH ACADEMY WEBSITE CONTENT (Derived from Prospectus)
  // ---------------------------------------------------------------------------
  maktab: {
    hero: {
      bismillah: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
      badge: "ভর্তি চলছে",
      headlinePrefix: "আমানাহ",
      headlineAccent: "অ্যাকাডেমি",
      branchBadge: "ঈশ্বরগঞ্জ, ময়মনসিংহ",
      description:
        "কিন্ডারগার্টেন, স্কুল, কলেজ ও বিশ্ববিদ্যালয় শিক্ষার্থী এবং সববয়সী মানুষের জন্য ব্যাচভিত্তিক কুরআন ও দ্বীন শিক্ষার অনন্য আয়োজন।",
      primaryCta: { label: "ভর্তি আবেদন", href: "/admission/form" },
      secondaryCta: { label: "আরও জানুন", href: "/our-story" },
      quickPills: [
        "প্রতিদিন মাত্র ১ ঘণ্টা",
        "সকাল-বিকাল, সন্ধ্যা — একাধিক ব্যাচের ব্যবস্থা",
        "ভর্তি চলছে",
      ],
      floatingCards: [
        { title: "তাজবীদসহ", subtitle: "কুরআন শিক্ষা ও খতম" },
        { title: "৯টি", subtitle: "ব্যাচভিত্তিক দ্বীনি কোর্স" },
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
      eyebrow: "প্রিয় অভিভাবকগণ",
      headingPrefix: "জ্ঞান, চরিত্র ও",
      headingAccent: "ঈমানের",
      headingSuffix: "আলোকিত পাঠশালা",
      paragraphs: [
        "আমাদের সন্তানরা কেবল ভবিষ্যৎ এর উত্তরসূরি নয়। আমাদের সন্তানরা এক একটি পবিত্র আমানত—যাদের অন্তরে ঈমানের আলো জ্বালানো, চরিত্রে পবিত্রতা আনা এবং জীবনকে দ্বীনের ছায়ায় গড়ে তোলা, আমাদের সবার দায়িত্ব—আর সেই দায়িত্ব পালন করা মানেই একটি বড়ো ইবাদাতে শরিক হওয়া। আজকের সমাজে কেবল ভালো রেজাল্ট নয়, বরং প্রয়োজন এমন এক প্রজন্ম যারা সর্বদা আল্লাহভীরু, মা-বাবার অনুগত, নৈতিকভাবে দৃঢ়, এবং জীবনের প্রতিটি পদক্ষেপে দ্বীনের অনুসরণকারী হয়ে উঠবে।",
        "এই বিশ্বাস ও দায়বদ্ধতা থেকেই আমানাহ অ্যাকাডেমির পথচলা। যেখানে শিশু-কিশোররা পাবে বিশুদ্ধ কুরআন শিক্ষা, ইসলামি ফিকহ, ইসলামি আকিদা, আদব-আখলাকের চর্চা এবং সুন্নাহভিত্তিক একটি দ্বীনি পরিবেশ। আমরা শুধু পড়ানোর মধ্যে সীমাবদ্ধ নই। আমরা গড়ে তুলতে চাই এমন এক আলোকিত প্রজন্ম, যারা হবে দুনিয়ার সৌন্দর্য ও আখিরাতের সফলতা।",
        "আমরা বিশ্বাস করি: সমাজের প্রতিটি মানুষ দ্বীন জানার অধিকার রাখে এবং দ্বীন শেখার প্রয়োজনও তাদের সবার। তাই আমানাহ অ্যাকাডেমিতে আমরা চালু করেছি সব বয়স ও শ্রেণি-পেশার মানুষের জন্য বিশেষ দ্বীনি শিক্ষার আয়োজন। বিভিন্ন কোর্সে চব্বিশ ঘণ্টা হতে মাত্র এক ঘণ্টা হতে পারে আপনার এবং আপনার সন্তানের দুনিয়া ও আখিরাতের পুঁজি।",
      ],
      routineHighlight: {
        label: "ক্লাসের সময় ও ব্যাচ",
        value: "প্রতিদিন মাত্র ১ ঘণ্টা | সকাল-বিকাল, সন্ধ্যা — একাধিক ব্যাচের ব্যবস্থা",
      },
      quote:
        "আমানাহ অ্যাকাডেমির দরজা খোলা আপনার জন্য, আপনার সন্তানের জন্য এবং এই সমাজের প্রতিটি মানুষের হৃদয়ে দ্বীনের আলো পৌঁছে দেওয়ার জন্য। আজই যুক্ত হোন এই আলোর কাফেলায়।",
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
      eyebrow: "Life at Amanah Academy",
      headingPrefix: "আমানাহ অ্যাকাডেমির",
      headingAccent: "প্রতিদিনের",
      headingSuffix: "জীবন",
      cta: { label: "View Gallery", href: "/gallery" },
      highlights: [
        { caption: "ক্লাসরুম", image: "/nice_campas.jpg" },
        { caption: "নামাজ শিক্ষা", image: "/assembly1.jpg" },
        { caption: "সনদ বিতরণী", image: "/prise.jpg" },
        { caption: "বিষয়ভিত্তিক সেমিনার", image: "/teachers_training.jpg" },
        { caption: "অভিভাবক সভা", image: "/Assembly2.jpg" },
        { caption: "পাঠাগার ও পাঠচক্র", image: "/assembly3.jpg" },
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
            "আমানাহ অ্যাকাডেমি আমাদের পরিবারের জন্য সত্যিই এক বড় আশীর্বাদ। আমার সন্তান বিশুদ্ধ কুরআন তিলাওয়াতের পাশাপাশি চমৎকার ইসলামি আদব-কায়দা এবং দ্বীনের প্রতি অকৃত্রিম ভালোবাসা অর্জন করেছে।",
          author: "একজন অভিভাবক",
          role: "আমানাহ অ্যাকাডেমি",
        },
        {
          quote:
            "যত্নশীল ও সুন্নাহভিত্তিক পরিবেশটি আমার সন্তানকে সাধারণ স্কুল-পাঠ্য বিষয়ের পাশাপাশি ইসলামের মৌলিক মূল্যবোধগুলো শেখার সুযোগ করে দেয়। এখানকার শিক্ষকরা অত্যন্ত ধৈর্যশীল ও নিবেদিতপ্রাণ।",
          author: "একজন অভিভাবক",
          role: "আমানাহ অ্যাকাডেমি",
        },
        {
          quote:
            "দৈনিক মাত্র ১ ঘণ্টার পরিকল্পিত পাঠদান ও পাঠাগার-পাঠচক্র কার্যক্রম আমার সন্তানের মোবাইল আসক্তি কমিয়ে বই ও দ্বীনের প্রতি আগ্রহ তৈরি করেছে।",
          author: "একজন অভিভাবক",
          role: "আমানাহ অ্যাকাডেমি",
        },
      ],
    },

    contact: {
      eyebrow: "যোগাযোগ",
      heading: "আমাদের সাথে যোগাযোগ করুন",
      intro:
        "কোনো প্রশ্ন থাকলে অথবা আপনার সন্তানকে ও নিজেকে আমানাহ অ্যাকাডেমির যেকোনো কোর্সে ভর্তি করাতে চাইলে, আজই আমাদের সঙ্গে যোগাযোগ করুন।",
      formTitle: "বার্তা পাঠান",
      formSubtitle: "ফর্মটি পূরণ করুন, আমরা দ্রুত আপনার সাথে যোগাযোগ করব।",
      submitLabel: "বার্তা পাঠান",
    },

    footer: {
      description:
        "কিন্ডারগার্টেন, স্কুল, কলেজ ও বিশ্ববিদ্যালয় শিক্ষার্থী এবং সববয়সী মানুষের জন্য ব্যাচভিত্তিক কুরআন ও দ্বীন শিক্ষার অনন্য আয়োজন।",
      badge: "“প্রজন্মের আলোকিত পাঠশালা”",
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
        "©২০২৬ আমানাহ অ্যাকাডেমি কর্তৃক সর্বস্বত্ব সংরক্ষিত।",
    },

    leadership: {
      boardMembers: [
        {
          id: "maruf-al-mahmud",
          nameBn: "মারুফ আল মাহমুদ",
          nameEn: "Maruf Al Mahmud",
          roleBn: "পরিচালক",
          roleEn: "Director",
          credentialBn: "পরিচালনায় — আমানাহ অ্যাকাডেমি",
        },
        {
          id: "mujaddid-sanim",
          nameBn: "মুজাদ্দিদ সানীম",
          nameEn: "Mujaddid Sanim",
          roleBn: "পরিচালক",
          roleEn: "Director",
          credentialBn: "পরিচালনায় — আমানাহ অ্যাকাডেমি",
        },
      ],
      chiefAdvisor: null,
      chiefCoordinator: null,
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
        badgeBn: "ঈশ্বরগঞ্জ, ময়মনসিংহ",
        descriptionBn:
          "কোলাহলমুক্ত, মনোরম ও নিরাপদ পরিবেশে কালীবাড়ি রোড [মন্দির সংলগ্ন] ঈশ্বরগঞ্জ, ময়মনসিংহে অবস্থিত আমানাহ অ্যাকাডেমি ক্যাম্পাস।",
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
    body: "আমাদের সন্তানরা কেবল ভবিষ্যৎ এর উত্তরসূরি নয়। আমাদের সন্তানরা এক একটি পবিত্র আমানত—যাদের অন্তরে ঈমানের আলো জ্বালানো, চরিত্রে পবিত্রতা আনা এবং জীবনকে দ্বীনের ছায়ায় গড়ে তোলা, আমাদের সবার দায়িত্ব। এই বিশ্বাস ও দায়বদ্ধতা থেকেই আমানাহ অ্যাকাডেমির পথচলা। আমরা গড়ে তুলতে চাই এমন এক আলোকিত প্রজন্ম, যারা হবে দুনিয়ার সৌন্দর্য ও আখিরাতের সফলতা।",
  },

  guardianAndVision: {
    sectionTitleBn: "প্রিয় অভিভাবকগণ",
    sectionSubtitleEn: "Guardian Message, Mission & Campus Environment",
    guardianMessage: {
      badgeBn: "প্রিয় অভিভাবকগণ",
      badgeEn: "Message for Guardians",
      greeting: "আস-সালামু আলাইকুম।",
      body: "আমাদের সন্তানরা কেবল ভবিষ্যৎ এর উত্তরসূরি নয়। আমাদের সন্তানরা এক একটি পবিত্র আমানত—যাদের অন্তরে ঈমানের আলো জ্বালানো, চরিত্রে পবিত্রতা আনা এবং জীবনকে দ্বীনের ছায়ায় গড়ে তোলা, আমাদের সবার দায়িত্ব—আর সেই দায়িত্ব পালন করা মানেই একটি বড়ো ইবাদাতে শরিক হওয়া। আজকের সমাজে কেবল ভালো রেজাল্ট নয়, বরং প্রয়োজন এমন এক প্রজন্ম যারা সর্বদা আল্লাহভীরু, মা-বাবার অনুগত, নৈতিকভাবে দৃঢ়, এবং জীবনের প্রতিটি পদক্ষেপে দ্বীনের অনুসরণকারী হয়ে উঠবে। এই বিশ্বাস ও দায়বদ্ধতা থেকেই আমানাহ অ্যাকাডেমির পথচলা। যেখানে শিশু-কিশোররা পাবে বিশুদ্ধ কুরআন শিক্ষা, ইসলামি ফিকহ, ইসলামি আকিদা, আদব-আখলাকের চর্চা এবং সুন্নাহভিত্তিক একটি দ্বীনি পরিবেশ। আমরা শুধু পড়ানোর মধ্যে সীমাবদ্ধ নই। আমরা গড়ে তুলতে চাই এমন এক আলোকিত প্রজন্ম, যারা হবে দুনিয়ার সৌন্দর্য ও আখিরাতের সফলতা।",
    },
    aimObjective: {
      titleBn: "আমাদের লক্ষ্য শুধু শিশুদের দ্বীন শিক্ষা নয়",
      titleEn: "Our Mission Goes Beyond Children's Islamic Education",
      text: "আমরা বিশ্বাস করি: সমাজের প্রতিটি মানুষ দ্বীন জানার অধিকার রাখে এবং দ্বীন শেখার প্রয়োজনও তাদের সবার। তাই আমানাহ অ্যাকাডেমিতে আমরা চালু করেছি সব বয়স ও শ্রেণি-পেশার মানুষের জন্য বিশেষ দ্বীনি শিক্ষার আয়োজন। বিভিন্ন কোর্সে চব্বিশ ঘণ্টা হতে মাত্র এক ঘণ্টা হতে পারে আপনার এবং আপনার সন্তানের দুনিয়া ও আখিরাতের পুঁজি।",
    },
    locationFeature: {
      titleBn: "অবস্থানগত বৈশিষ্ট্য",
      titleEn: "Campus Environment & Location",
      text: "কোলাহলমুক্ত, মনোরম ও নিরাপদ পরিবেশে কালীবাড়ি রোড [মন্দির সংলগ্ন] ঈশ্বরগঞ্জ, ময়মনসিংহে অবস্থিত “আমানাহ অ্যাকাডেমি”। যা সব বয়সী শিক্ষার্থীদের কুরআন ও দ্বীন শিক্ষার জন্য অত্যন্ত উপযোগী।",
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
