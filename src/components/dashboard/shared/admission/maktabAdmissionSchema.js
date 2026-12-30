import siteConfig from "@/config/siteConfig";

export const MAKTAB_YEAR_LEVELS = [
  "১ম বর্ষ",
  "২য় বর্ষ",
  "৩য় বর্ষ",
  "৪র্থ বর্ষ",
  "৫ম বর্ষ",
];

export const MAKTAB_DEPARTMENTS = [
  { id: "after_school_maktab", label: "আফটার স্কুল মাকতাব" },
  { id: "after_school_hifz", label: "আফটার স্কুল হিফজ" },
  { id: "farze_ain", label: "ফরজে আইন বিভাগ" },
  { id: "masturat", label: "মাস্তুরাত বিভাগ" },
  { id: "post_ssc", label: "এস.এস.সি পরীক্ষা পরবর্তী কোর্স" },
  { id: "post_hsc", label: "এইচ.এস.সি পরীক্ষা পরবর্তী কোর্স" },
  { id: "ramadan_special", label: "রমযান মাসের বিশেষ কোর্স" },
  { id: "vacation_course", label: "ভ্যাকেশন কোর্স" },
];

export const MAKTAB_BATCH_COLUMNS = [
  {
    key: "afterSchoolMaktab",
    label: "আফটার স্কুল মাকতাব",
    accentBg: "bg-[#0F766E]",
    lightBg: "bg-[#F0FDFA]",
    border: "border-[#0F766E]/40",
    text: "text-[#0F766E]",
    slots: ["সকাল", "দুপুর", "বিকাল", "সন্ধ্যা"],
  },
  {
    key: "afterSchoolHifz",
    label: "আফটার স্কুল হিফজ",
    accentBg: "bg-[#1E40AF]",
    lightBg: "bg-[#EFF6FF]",
    border: "border-[#1E40AF]/40",
    text: "text-[#1E40AF]",
    slots: ["মর্নিং শিফট: ৩ ঘণ্টা", "ডে শিফট: ৩ ঘণ্টা"],
  },
  {
    key: "farzeAin",
    label: "ফরজে আইন বিভাগ",
    accentBg: "bg-[#B45309]",
    lightBg: "bg-[#FFFBEB]",
    border: "border-[#B45309]/40",
    text: "text-[#B45309]",
    slots: ["বাদ ফজর", "বাদ মাগরিব", "বাদ ইশা"],
  },
  {
    key: "masturat",
    label: "মাস্তুরাত বিভাগ",
    accentBg: "bg-[#9D174D]",
    lightBg: "bg-[#FDF2F8]",
    border: "border-[#9D174D]/40",
    text: "text-[#9D174D]",
    slots: ["সকাল", "দুপুর", "বিকাল", "সন্ধ্যা"],
  },
];

export const MAKTAB_PLEDGE_TERMS = [
  "প্রতি শিক্ষাবর্ষের শুরুতে নির্ধারিত নবায়ন ফি প্রদান করে শিক্ষার্থীর বার্ষিক ভর্তি নবায়ন করতে হবে।",
  "ভর্তির সময় নির্ধারিত ভর্তি ফিসহ প্রথম ৩ (তিন) মাসের অগ্রিম বেতন একত্রে পরিশোধ করতে হবে।",
  "রমযান, ঈদ ও অন্যান্য প্রাতিষ্ঠানিক ছুটির মাসসহ পূর্ণ বছরের (১২ মাসের) বেতন নিয়মিতভাবে পরিশোধ করতে হবে।",
  "প্রতি মাসের নির্ধারিত মাসিক বেতন চলতি ইংরেজি মাসের ৫ (পাঁচ) তারিখের মধ্যে অফিসে পরিশোধ করতে হবে।",
  "কোনো শিক্ষার্থী ব্যাচ পরিবর্তন করতে চাইলে অবশ্যই কর্তৃপক্ষের পূর্বানুমতি সাপেক্ষে নির্ধারিত নিয়মে আবেদন করতে হবে।",
  "আফটার স্কুল মাকতাবের ৫ (পাঁচ) বছর মেয়াদি নির্ধারিত সিলেবাস ও পাঠ্যক্রম অনুসরণ করে সম্পূর্ণ কোর্স সমাপ্ত করতে সচেষ্ট থাকতে হবে।",
  "প্রতিদিন নির্ধারিত ব্যাচের ক্লাস শুরু হওয়ার সময়ের পূর্বে (কমপক্ষে ৫–১০ মিনিট আগে) শিক্ষার্থীকে মাকতাবে উপস্থিত হতে হবে।",
  "শিক্ষার্থী ক্লাসে অনুপস্থিত থাকলে কিংবা পড়াশোনায় অমনোযোগী হলে তার পাঠ্যক্রমের ক্ষতির জন্য প্রতিষ্ঠান দায়ী থাকবে না।",
  "অনিবার্য কারণে অনুপস্থিত থাকতে হলে অভিভাবকের লিখিত আবেদন বা পূর্বে অফিসকে অবহিত করে ছুটি নিতে হবে; বিনা অনুমতিতে দীর্ঘদিন অনুপস্থিত থাকলে ভর্তি বাতিল বলে গণ্য হবে।",
  "মাকতাবে আসার সময় শিক্ষার্থীকে অবশ্যই প্রতিষ্ঠানের নির্ধারিত মার্জিত ইসলামী ইউনিফর্ম ও টুপি/হিজাব পরিধান করে আসতে হবে।",
  "প্রতিষ্ঠান কর্তৃক আয়োজিত প্রতিটি অভিভাবক সম্মেলন ও মতবিনিময় সভায় অভিভাবকের অংশগ্রহণ বাধ্যতামূলক।",
  "শিক্ষার্থীর বাসা থেকে মাকতাবে আসা এবং ক্লাস শেষে বাসায় ফিরে যাওয়ার সম্পূর্ণ যাতায়াত ও নিরাপত্তার দায়িত্ব অভিভাবককে নিজে বহন করতে হবে।",
  "সাময়িক ও বার্ষিক পরীক্ষায় অংশগ্রহণের জন্য শিক্ষার্থীর ক্লাসে কমপক্ষে ৮০% (আশি শতাংশ) উপস্থিতি থাকা বাধ্যতামূলক।",
];

export const MAKTAB_GUARDIAN_DECLARATION =
  "আমি একজন অভিভাবক হিসেবে দারুল আরকাম ইনস্টিটিউট (আফটার স্কুল মাকতাব) এর সকল নীতিমালা জেনে বুঝে আমার সন্তান/আত্মীয়কে অত্র প্রতিষ্ঠানে ভর্তি করাচ্ছি এবং উপরোক্ত সকল শর্তাবলী ও নিয়মকানুন যথাযথভাবে মেনে চলতে অঙ্গীকারবদ্ধ থাকছি।";

export function createInitialMaktabAdmissionData() {
  return {
    formSchemaVersion: "darul_arqam_maktab_v1",
    sessionYear: siteConfig.academicSession.currentBn || "২০২৬",
    admissionType: "নতুন", // "নতুন" | "পুরাতন"
    formNo: "",
    admissionNo: "",
    admissionDate: "",
    status: "Pending",
    studentId: "",
    studentImage: "",

    // Section 1: নাম ও ঠিকানা
    studentNameBangla: "",
    studentNameEnglish: "",
    dateOfBirth: "",
    age: "",
    gender: "", // "ছেলে" | "মেয়ে"
    currentAddress: {
      house: "",
      road: "",
      area: "",
      village: "",
      thana: "",
      district: "",
    },
    permanentAddress: {
      village: "",
      thana: "",
      district: "",
    },

    // Section 2: কোথায় পড়ে
    currentSchool: "",
    currentClass: "",
    classPosition: "",

    // Section 3: যে বিভাগ ও কোর্সে পড়তে আগ্রহী ও বর্ষ
    interestedDepartments: [],
    yearLevel: "১ম বর্ষ",

    // Section 4: যে ব্যাচে পড়তে আগ্রহী
    selectedBatches: {
      afterSchoolMaktab: [],
      afterSchoolHifz: [],
      farzeAin: [],
      masturat: [],
    },

    // Section 5: অভিভাবক
    fatherNameBangla: "",
    fatherProfession: "",
    fatherMobile: "",
    guardianNameAbsentParents: "",
    guardianRelation: "",
    guardianProfession: "",
    guardianMobile: "",

    // Page 2: অঙ্গীকার পত্র ও অফিস কর্তৃক পূরণীয়
    pledgeAccepted: false,
    guardianSignatureDate: "",
    officeUse: {
      admissionFee: "",
      monthlyFee: "",
      initialArabicStatus: "",
      branchInChargeDate: "",
      directorDate: "",
    },
  };
}

/**
 * Hydrates any existing admission document (new or legacy) into the 2-page Maktab schema
 * so Admin view/edit never drops data.
 */
export function hydrateMaktabAdmissionData(raw = {}) {
  const base = createInitialMaktabAdmissionData();
  if (!raw || typeof raw !== "object") return base;

  const legacyDepts = [];
  if (Array.isArray(raw.interestedDepartments) && raw.interestedDepartments.length > 0) {
    legacyDepts.push(...raw.interestedDepartments);
  } else {
    if (raw.divisionPreHifz?.active || raw.divisionAcademy?.active) {
      legacyDepts.push("আফটার স্কুল মাকতাব");
    }
    if (raw.divisionHifz?.active) {
      legacyDepts.push("আফটার স্কুল হিফজ");
    }
  }

  return {
    ...base,
    ...raw,
    sessionYear: raw.sessionYear || base.sessionYear,
    admissionType: raw.admissionType || base.admissionType,
    currentAddress: {
      ...base.currentAddress,
      ...(raw.currentAddress || {}),
      area: raw.currentAddress?.area || raw.currentAddress?.village || "",
    },
    permanentAddress: {
      ...base.permanentAddress,
      ...(raw.permanentAddress || {}),
    },
    currentSchool: raw.currentSchool || raw.previousInstitutionName || "",
    currentClass: raw.currentClass || raw.previousClass || "",
    interestedDepartments: Array.from(new Set(legacyDepts)),
    yearLevel: raw.yearLevel || base.yearLevel,
    selectedBatches: {
      afterSchoolMaktab: Array.isArray(raw.selectedBatches?.afterSchoolMaktab)
        ? raw.selectedBatches.afterSchoolMaktab
        : [],
      afterSchoolHifz: Array.isArray(raw.selectedBatches?.afterSchoolHifz)
        ? raw.selectedBatches.afterSchoolHifz
        : [],
      farzeAin: Array.isArray(raw.selectedBatches?.farzeAin)
        ? raw.selectedBatches.farzeAin
        : [],
      masturat: Array.isArray(raw.selectedBatches?.masturat)
        ? raw.selectedBatches.masturat
        : [],
    },
    officeUse: {
      ...base.officeUse,
      ...(raw.officeUse || {}),
    },
  };
}
