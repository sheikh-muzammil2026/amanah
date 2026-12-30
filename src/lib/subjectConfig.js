import { formatSubjectName } from "@/lib/subjectFormatter";
import { toEnglishDigits } from "@/lib/studentUtils";

export const YEAR_LEVELS = [
  "১ম বর্ষ",
  "২য় বর্ষ",
  "৩য় বর্ষ",
  "৪র্থ বর্ষ",
  "৫ম বর্ষ",
];

export const MAKTAB_FIXED_SUBJECTS = [
  "কায়দা",
  "তাজভীদ",
  "সূরা মুখস্থ",
  "মাসনুন দোয়া",
  "আকাইদ",
  "সালাত",
  "ফিক্বহ",
  "হাদীস মুখস্থ",
];

export const MAKTAB_COURSE_NAMES = [
  "আফটার স্কুল মাকতাব",
  "আফটার স্কুল হিফজ",
  "ফরজে আইন বিভাগ",
  "মাস্তুরাত বিভাগ",
  "এস.এস.সি পরীক্ষা পরবর্তী কোর্স",
  "এইচ.এস.সি পরীক্ষা পরবর্তী কোর্স",
  "রমযান মাসের বিশেষ কোর্স",
  "ভ্যাকেশন কোর্স",
];

/**
 * Centralized subject sequence per After School Maktab course.
 * Every course uses the exact 8 fixed After School Maktab subjects.
 */
export const DEFAULT_CLASS_SUBJECTS = MAKTAB_COURSE_NAMES.reduce((acc, course) => {
  acc[course] = [...MAKTAB_FIXED_SUBJECTS];
  return acc;
}, {});

/**
 * Extracts a clean subject name string from either a string or subject object.
 */
export function extractSubjectName(entry) {
  if (typeof entry === "string") return entry.trim();
  if (entry && typeof entry === "object") {
    return String(
      entry.subject || entry.subjectName || entry.name || "",
    ).trim();
  }
  return "";
}

/**
 * Normalizes a subject name for resilient comparison across minor spacing,
 * dash, or Bengali/English digit variations.
 */
export function normalizeSubjectKey(name) {
  if (!name || typeof name !== "string") return "";
  return toEnglishDigits(name)
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[\s\-–—_]+/g, "")
    .toLowerCase()
    .trim();
}

export const CLASS_FOUR_EXCLUDED_BGS_NAMES = [
  "বাংলাদেশ ও বিশ্বপরিচয়",
  "বাংলাদেশ ও বিশ্ব পরিচয়",
  "বাউবি",
];

export function isClassFour(className) {
  if (!className) return false;
  const norm = toEnglishDigits(String(className))
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim()
    .toLowerCase();
  return (
    norm === "চতুর্থ" ||
    norm === "৪র্থ" ||
    norm === "4" ||
    norm === "four" ||
    norm === "class 4" ||
    norm === "class four" ||
    norm === "grade 4" ||
    norm === "grade four" ||
    norm === "4th"
  );
}

export function isBgsSubject(subjectOrItem) {
  const raw = extractSubjectName(subjectOrItem);
  if (!raw) return false;
  const trimmed = raw
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return (
    trimmed === "বাউবি" ||
    trimmed === "বাংলাদেশ ও বিশ্বপরিচয়" ||
    trimmed === "বাংলাদেশ ও বিশ্ব পরিচয়" ||
    /^বাংলাদেশ\s*ও\s*বিশ্ব\s*পরিচয়$/u.test(trimmed)
  );
}

export function isExcludedSubjectForClass(subjectOrItem, className) {
  return isClassFour(className) && isBgsSubject(subjectOrItem);
}

/**
 * Resolves the canonical ordered subject list for a given class.
 * Prefers dynamic `/api/syllabus` data (`syllabusMap[className]`) and falls back
 * to `DEFAULT_CLASS_SUBJECTS[className]`.
 *
 * @param {string} className
 * @param {Record<string, Array<string|object>>} [syllabusMap]
 * @returns {string[]}
 */
export function getOrderedSubjectsForClass(className, syllabusMap = null) {
  const key = typeof className === "string" ? className.trim() : "";
  if (!key) return [...MAKTAB_FIXED_SUBJECTS];

  if (MAKTAB_COURSE_NAMES.includes(key)) {
    return [...MAKTAB_FIXED_SUBJECTS];
  }

  const dynamicList =
    syllabusMap && Array.isArray(syllabusMap[key]) && syllabusMap[key].length > 0
      ? syllabusMap[key]
      : null;

  const sourceList = dynamicList || DEFAULT_CLASS_SUBJECTS[key] || MAKTAB_FIXED_SUBJECTS;
  return sourceList
    .map(extractSubjectName)
    .filter((subj) => Boolean(subj) && !isExcludedSubjectForClass(subj, key));
}

/**
 * Stably sorts an array of subject names or subject-result objects according to
 * the canonical class subject sequence. Unrecognized/legacy subjects are kept at
 * the end in their original relative order.
 *
 * @template T
 * @param {T[]} items
 * @param {string} className
 * @param {Record<string, Array<string|object>>} [syllabusMap]
 * @param {(item: T) => string} [getSubjectName]
 * @returns {T[]}
 */
export function sortSubjectsByClassOrder(
  items = [],
  className = "",
  syllabusMap = null,
  getSubjectName = (item) => extractSubjectName(item),
) {
  if (!Array.isArray(items)) return [];

  const filteredItems = className
    ? items.filter((item) => !isExcludedSubjectForClass(getSubjectName(item), className))
    : [...items];

  if (filteredItems.length <= 1) {
    return filteredItems;
  }

  const orderedSubjects = getOrderedSubjectsForClass(className, syllabusMap);
  if (orderedSubjects.length === 0) {
    return filteredItems;
  }

  const exactIndexMap = new Map();
  const normalizedIndexMap = new Map();
  const formattedIndexMap = new Map();

  orderedSubjects.forEach((subj, idx) => {
    const trimmed = subj.trim();
    if (!exactIndexMap.has(trimmed)) exactIndexMap.set(trimmed, idx);

    const norm = normalizeSubjectKey(trimmed);
    if (norm && !normalizedIndexMap.has(norm)) {
      normalizedIndexMap.set(norm, idx);
    }

    const formatted = normalizeSubjectKey(formatSubjectName(trimmed));
    if (formatted && !formattedIndexMap.has(formatted)) {
      formattedIndexMap.set(formatted, idx);
    }
  });

  const getRank = (item) => {
    const rawName = String(getSubjectName(item) || "").trim();
    if (!rawName) return Number.MAX_SAFE_INTEGER;

    if (exactIndexMap.has(rawName)) {
      return exactIndexMap.get(rawName);
    }

    const norm = normalizeSubjectKey(rawName);
    if (norm && normalizedIndexMap.has(norm)) {
      return normalizedIndexMap.get(norm);
    }

    const formatted = normalizeSubjectKey(formatSubjectName(rawName));
    if (formatted && formattedIndexMap.has(formatted)) {
      return formattedIndexMap.get(formatted);
    }

    return Number.MAX_SAFE_INTEGER;
  };

  return filteredItems
    .map((item, originalIndex) => ({
      item,
      rank: getRank(item),
      originalIndex,
    }))
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      return a.originalIndex - b.originalIndex;
    })
    .map((entry) => entry.item);
}
