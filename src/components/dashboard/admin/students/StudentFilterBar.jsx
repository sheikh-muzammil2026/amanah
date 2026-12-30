"use client";

import {
  MAKTAB_DEPARTMENT_LIST,
  YEAR_LEVELS,
  getMaktabBatchOptions,
} from "@/lib/studentUtils";

const THEME_MAP = {
  emerald: {
    containerCard: "border-emerald-900/10",
    ring: "focus:ring-emerald-600/20 focus:border-emerald-600",
    resetHover: "hover:text-emerald-700",
  },
  rose: {
    containerCard: "border-rose-900/10",
    ring: "focus:ring-rose-600/20 focus:border-rose-600",
    resetHover: "hover:text-rose-700",
  },
  primary: {
    containerCard: "border-primary/10",
    ring: "focus:ring-primary/20 focus:border-primary",
    resetHover: "hover:text-primary",
  },
};

export default function StudentFilterBar({
  variant = "card",
  theme = "emerald",

  // Search
  searchTerm = "",
  onSearchChange,
  searchPlaceholder = "নাম, ভর্তি নং, ফরম নং বা মোবাইল...",

  // Session year
  selectedSession = "all",
  onSessionChange,
  sessionYears = [],
  sessionAllLabel = "সকল শিক্ষাবর্ষ",

  // After School Maktab Department / Course (also accepts legacy selectedDivision fallback)
  selectedDepartment,
  onDepartmentChange,
  selectedDivision = "all",
  onDivisionChange,

  // After School Maktab Year Level (বর্ষ: ১ম বর্ষ – ৫ম বর্ষ)
  showYearLevel = true,
  selectedYearLevel = "all",
  onYearLevelChange,

  // After School Maktab Batch / Shift (also accepts legacy selectedClass fallback)
  selectedBatch,
  onBatchChange,
  selectedClass = "all",
  onClassChange,

  // Student Status (নতুন / পুরাতন)
  showStudentStatus = true,
  selectedStudentStatus = "all",
  onStudentStatusChange,

  // Gender (ছেলে / মেয়ে)
  showGender = true,
  selectedGender = "all",
  onGenderChange,

  // Activity filter (used by Inactive Students page)
  showActivity = false,
  selectedActivity = "all",
  onActivityChange,

  // Reset pagination helper
  onResetPage,
}) {
  const t = THEME_MAP[theme] || THEME_MAP.emerald;

  const activeDepartment =
    selectedDepartment !== undefined ? selectedDepartment : selectedDivision;
  const handleDepartmentChange = onDepartmentChange || onDivisionChange;

  const activeBatch =
    selectedBatch !== undefined ? selectedBatch : selectedClass;
  const handleBatchChange = onBatchChange || onClassChange;

  const batchOptions = getMaktabBatchOptions(activeDepartment);

  const selectClass = `w-full px-3 py-2 text-xs font-semibold border border-slate-300 rounded-xl bg-white ${t.ring} outline-none transition-all cursor-pointer`;
  const inputClass = `w-full pl-9 pr-3 py-2 text-xs font-medium border border-slate-300 rounded-xl bg-white ${t.ring} outline-none transition-all`;

  const hasActiveFilter =
    Boolean(searchTerm) ||
    selectedSession !== "all" ||
    activeDepartment !== "all" ||
    (showYearLevel && selectedYearLevel !== "all") ||
    activeBatch !== "all" ||
    (showStudentStatus && selectedStudentStatus !== "all") ||
    (showGender && selectedGender !== "all") ||
    (showActivity && selectedActivity !== "all");

  const handleResetAll = () => {
    onSearchChange?.("");
    onSessionChange?.("all");
    handleDepartmentChange?.("all");
    onYearLevelChange?.("all");
    handleBatchChange?.("all");
    onStudentStatusChange?.("all");
    onGenderChange?.("all");
    onActivityChange?.("all");
    onResetPage?.();
  };

  const wrapperClass =
    variant === "card"
      ? `bg-white p-4 sm:p-5 rounded-2xl border ${t.containerCard} shadow-xs space-y-3`
      : "space-y-3";

  return (
    <div className={wrapperClass}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {/* ১. সার্চ বক্স */}
        <div className="sm:col-span-2 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              onSearchChange?.(e.target.value);
              onResetPage?.();
            }}
            placeholder={searchPlaceholder}
            className={inputClass}
          />
        </div>

        {/* ২. বিভাগ / কোর্স */}
        <div>
          <select
            value={activeDepartment}
            onChange={(e) => {
              handleDepartmentChange?.(e.target.value);
              handleBatchChange?.("all");
              onResetPage?.();
            }}
            className={selectClass}
          >
            <option value="all">সকল বিভাগ ও কোর্স</option>
            {MAKTAB_DEPARTMENT_LIST.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* ৩. বর্ষ (Year Level) */}
        {showYearLevel && onYearLevelChange && (
          <div>
            <select
              value={selectedYearLevel}
              onChange={(e) => {
                onYearLevelChange(e.target.value);
                onResetPage?.();
              }}
              className={selectClass}
            >
              <option value="all">সকল বর্ষ</option>
              {YEAR_LEVELS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* ৪. ব্যাচ / শিফট */}
        <div>
          <select
            value={activeBatch}
            onChange={(e) => {
              handleBatchChange?.(e.target.value);
              onResetPage?.();
            }}
            className={selectClass}
          >
            <option value="all">সকল ব্যাচ / শিফট</option>
            {batchOptions.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        {/* ৪. নতুন / পুরাতন */}
        {showStudentStatus && onStudentStatusChange && (
          <div>
            <select
              value={selectedStudentStatus}
              onChange={(e) => {
                onStudentStatusChange(e.target.value);
                onResetPage?.();
              }}
              className={selectClass}
            >
              <option value="all">নতুন / পুরাতন (সব)</option>
              <option value="নতুন">নতুন শিক্ষার্থী</option>
              <option value="পুরাতন">পুরাতন শিক্ষার্থী</option>
            </select>
          </div>
        )}

        {/* ৫. লিঙ্গ (ছেলে / মেয়ে) */}
        {showGender && onGenderChange && (
          <div>
            <select
              value={selectedGender}
              onChange={(e) => {
                onGenderChange(e.target.value);
                onResetPage?.();
              }}
              className={selectClass}
            >
              <option value="all">ছেলে / মেয়ে (সব)</option>
              <option value="ছেলে">ছেলে</option>
              <option value="মেয়ে">মেয়ে</option>
            </select>
          </div>
        )}
      </div>

      {/* সেকেন্ডারি রো: শিক্ষাবর্ষ, অ্যাক্টিভিটি ও রিসেট */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          {onSessionChange && (
            <select
              value={selectedSession}
              onChange={(e) => {
                onSessionChange(e.target.value);
                onResetPage?.();
              }}
              className={`px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white ${t.ring} outline-none cursor-pointer`}
            >
              <option value="all">{sessionAllLabel}</option>
              {sessionYears.map((yr) => (
                <option key={yr} value={yr}>
                  শিক্ষাবর্ষ: {yr}
                </option>
              ))}
            </select>
          )}

          {showActivity && onActivityChange && (
            <select
              value={selectedActivity}
              onChange={(e) => {
                onActivityChange(e.target.value);
                onResetPage?.();
              }}
              className={`px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white ${t.ring} outline-none cursor-pointer`}
            >
              <option value="all">সকল অ্যাক্টিভিটি স্ট্যাটাস</option>
              <option value="active">সক্রিয় (Active)</option>
              <option value="inactive">সকল নিষ্ক্রিয়</option>
              <option value="temporary_inactive">সাময়িক নিষ্ক্রিয়</option>
              <option value="permanent_inactive">স্থায়ী নিষ্ক্রিয়</option>
            </select>
          )}
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={handleResetAll}
            className={`text-xs font-bold text-slate-500 ${t.resetHover} underline underline-offset-2 cursor-pointer`}
          >
            ✕ ফিল্টার রিসেট করুন
          </button>
        )}
      </div>
    </div>
  );
}
