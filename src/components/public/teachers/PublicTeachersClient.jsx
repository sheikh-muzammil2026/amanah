"use client";

import { useState, useMemo } from "react";
import { Search, Users, RotateCcw } from "lucide-react";
import PersonDetailsModal from "@/components/common/PersonDetailsModal";
import TeacherCard from "@/components/common/TeacherCard";
import SectionEmptyState from "@/components/common/SectionEmptyState";
import PageHero from "@/components/public/shared/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export default function TeachersPage({ initialData = {} }) {
  const { t, dir, formatNumber } = useLanguage();
  const teachers = useMemo(() => {
    if (Array.isArray(initialData?.teachers?.data))
      return initialData.teachers.data;
    if (Array.isArray(initialData?.teachers)) return initialData.teachers;
    return [];
  }, [initialData]);
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const departments = useMemo(() => {
    const set = new Set();
    teachers.forEach((item) => {
      const dept = item.department || item.subject;
      if (dept && dept.trim()) set.add(dept.trim());
    });
    return Array.from(set);
  }, [teachers]);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((item) => {
      const query = search.trim().toLowerCase();
      const matchSearch =
        !query ||
        item.name?.toLowerCase().includes(query) ||
        item.fullName?.toLowerCase().includes(query) ||
        item.designation?.toLowerCase().includes(query) ||
        item.department?.toLowerCase().includes(query) ||
        item.subject?.toLowerCase().includes(query) ||
        item.education?.toLowerCase().includes(query) ||
        item.phone?.includes(query);

      const dept = item.department || item.subject || "";
      const matchDept = selectedDept === "all" || dept.trim() === selectedDept;
      return matchSearch && matchDept;
    });
  }, [teachers, search, selectedDept]);

  const handleOpenModal = (teacher) => {
    setSelectedTeacher(teacher);
    setModalOpen(true);
  };

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE] pb-16">
      <PageHero
        eyebrowKey="pages.teachers.badge"
        titleKey="pages.teachers.title"
        subtitleKey="pages.teachers.subtitle"
        parentTrail={{ labelKey: "common.about", href: "/our-story" }}
      />

      <section className="as-container py-10 sm:py-14">
        <div className="as-card p-4 sm:p-5 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9C7426]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("pages.teachers.searchPlaceholder")}
                className="as-input ps-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setSelectedDept("all")}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                  selectedDept === "all"
                    ? "bg-[#0E2A4A] text-[#E6C97F] border-[#0E2A4A]"
                    : "bg-[#FBF7EE] text-[#13233B] border-[#C79A3E]/35 hover:border-[#C79A3E]"
                }`}
              >
                {t("common.all")} ({formatNumber(teachers.length)})
              </button>
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    selectedDept === dept
                      ? "bg-[#0E2A4A] text-[#E6C97F] border-[#0E2A4A]"
                      : "bg-[#FBF7EE] text-[#13233B] border-[#C79A3E]/35 hover:border-[#C79A3E]"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>

        {teachers.length === 0 ? (
          <SectionEmptyState icon={Users} />
        ) : filteredTeachers.length === 0 ? (
          <div className="as-card border-dashed p-12 text-center">
            <Users className="w-11 h-11 text-[#C79A3E] mx-auto mb-3 opacity-85" />
            <h3 className="as-disp text-base font-bold text-[#13233B]">
              {t("pages.teachers.noMatch")}
            </h3>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedDept("all");
              }}
              className="mt-4 as-btn-navy text-xs py-2.5 px-5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#E6C97F]" />
              <span>{t("pages.teachers.reset")}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTeachers.map((teacher, index) => (
              <TeacherCard
                key={teacher.id || teacher.email || index}
                teacher={teacher}
                onSelect={handleOpenModal}
              />
            ))}
          </div>
        )}
      </section>

      <PersonDetailsModal
        person={selectedTeacher}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type="teacher"
      />
    </div>
  );
}
