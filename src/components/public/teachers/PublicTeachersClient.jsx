"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ChevronRight, Home, Users, RotateCcw } from "lucide-react";
import PersonDetailsModal from "@/components/common/PersonDetailsModal";
import TeacherCard from "@/components/common/TeacherCard";
import SectionEmptyState from "@/components/common/SectionEmptyState";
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
    <div dir={dir} className="page-wrapper pb-16">
      <div className="bg-gradient-to-b from-primary via-primary-hover to-primary text-white py-12 relative overflow-hidden border-b border-border-soft/40">
        <div className="site-container relative z-10">
          <nav className="flex items-center gap-2 text-xs text-border-soft mb-4">
            <Link href="/" className="hover:text-white flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              <span>{t("common.home")}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-border-soft/60 rtl:rotate-180" />
            <Link href="/about" className="hover:text-white">
              {t("common.about")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-border-soft/60 rtl:rotate-180" />
            <span className="text-white font-semibold">
              {t("pages.teachers.breadcrumb")}
            </span>
          </nav>

          <div className="text-center sm:text-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/30 border border-border-soft/40 text-surface-tint text-xs font-semibold mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>{t("pages.teachers.badge")}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t("pages.teachers.title")}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-surface-tint/90 max-w-2xl">
              {t("pages.teachers.subtitle")}
            </p>
          </div>
        </div>
      </div>

      <div className="site-container -mt-6 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-border-soft p-4 sm:p-5 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("pages.teachers.searchPlaceholder")}
                className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-border-soft bg-white text-text-body text-sm focus:outline-hidden focus:ring-2 focus:ring-accent transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setSelectedDept("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                  selectedDept === "all"
                    ? "bg-accent text-white border-accent"
                    : "bg-surface-tint text-primary border-border-soft/40 hover:bg-border-soft/20"
                }`}
              >
                {t("common.all")} ({formatNumber(teachers.length)})
              </button>
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                    selectedDept === dept
                      ? "bg-accent text-white border-accent"
                      : "bg-surface-tint text-primary border-border-soft/40 hover:bg-border-soft/20"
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
          <div className="bg-white rounded-2xl border border-dashed border-border-soft p-12 text-center">
            <Users className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-primary">
              {t("pages.teachers.noMatch")}
            </h3>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedDept("all");
              }}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-hover transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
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
      </div>

      <PersonDetailsModal
        person={selectedTeacher}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type="teacher"
      />
    </div>
  );
}
