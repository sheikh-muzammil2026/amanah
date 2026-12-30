"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import TeacherCard from "@/components/common/TeacherCard";
import PersonDetailsModal from "@/components/common/PersonDetailsModal";
import SectionEmptyState from "@/components/common/SectionEmptyState";
import { useLanguage } from "@/context/LanguageContext";

export default function ClassTeachers({ initialTeachers = [] }) {
  const { t, dir } = useLanguage();
  const teachersList = useMemo(() => {
    if (Array.isArray(initialTeachers?.data)) return initialTeachers.data;
    if (Array.isArray(initialTeachers)) return initialTeachers;
    return [];
  }, [initialTeachers]);

  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const previewTeachers = teachersList.slice(0, 6);

  const handleOpenDetails = (teacher) => {
    setSelectedTeacher(teacher);
    setModalOpen(true);
  };

  return (
    <div dir={dir} className="site-container">
      <div className="text-center mb-10 space-y-3">
        <span className="badge-accent">
          <Users className="w-3.5 h-3.5" />
          <span>{t("pages.academicsPage.teachersBadge")}</span>
        </span>
        <h2 className="heading-primary dark:text-accent-soft">
          {t("pages.academicsPage.teachersTitle")}
        </h2>
        <p className="text-sm text-text-muted max-w-2xl mx-auto">
          {t("pages.teachers.subtitle")}
        </p>
        <div className="w-24 h-1 bg-accent mx-auto mt-3 rounded-full relative">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 border border-border-soft" />
        </div>
      </div>

      {previewTeachers.length === 0 ? (
        <SectionEmptyState icon={Users} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewTeachers.map((teacher, idx) => (
              <TeacherCard
                key={teacher._id || teacher.id || teacher.email || idx}
                teacher={teacher}
                onSelect={handleOpenDetails}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/teachers"
              className="btn-navy inline-flex text-xs sm:text-sm py-2.5 px-6"
            >
              <span>{t("pages.aboutPage.viewAllTeachers")}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </>
      )}

      <PersonDetailsModal
        person={selectedTeacher}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type="teacher"
      />
    </div>
  );
}
