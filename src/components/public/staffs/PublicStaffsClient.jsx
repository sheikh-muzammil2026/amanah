"use client";

import { useState, useMemo } from "react";
import { Search, UserCheck, RotateCcw } from "lucide-react";
import PersonDetailsModal from "@/components/common/PersonDetailsModal";
import StaffCard from "@/components/common/StaffCard";
import SectionEmptyState from "@/components/common/SectionEmptyState";
import PageHero from "@/components/public/shared/PageHero";
import { useLanguage } from "@/context/LanguageContext";

export default function StaffsPage({ initialData = {} }) {
  const { t, dir, formatNumber } = useLanguage();
  const staffList = useMemo(() => {
    if (Array.isArray(initialData?.staffs?.data)) return initialData.staffs.data;
    if (Array.isArray(initialData?.staffs)) return initialData.staffs;
    return [];
  }, [initialData]);
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const roles = useMemo(() => {
    const set = new Set();
    staffList.forEach((s) => {
      const role = s.designation || s.role;
      if (role && role.trim()) set.add(role.trim());
    });
    return Array.from(set);
  }, [staffList]);

  const filteredStaff = useMemo(() => {
    return staffList.filter((s) => {
      const query = search.trim().toLowerCase();
      const matchSearch =
        !query ||
        s.name?.toLowerCase().includes(query) ||
        s.fullName?.toLowerCase().includes(query) ||
        s.designation?.toLowerCase().includes(query) ||
        s.role?.toLowerCase().includes(query) ||
        s.staffId?.toLowerCase().includes(query) ||
        s.phone?.includes(query);

      const r = s.designation || s.role || "";
      const matchRole = selectedRole === "all" || r.trim() === selectedRole;
      return matchSearch && matchRole;
    });
  }, [staffList, search, selectedRole]);

  const handleOpenModal = (staff) => {
    setSelectedStaff(staff);
    setModalOpen(true);
  };

  return (
    <div dir={dir} className="w-full bg-[#FBF7EE] pb-16">
      <PageHero
        eyebrowKey="pages.staffs.badge"
        titleKey="pages.staffs.title"
        subtitleKey="pages.staffs.subtitle"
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
                placeholder={t("pages.staffs.searchPlaceholder")}
                className="as-input ps-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setSelectedRole("all")}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                  selectedRole === "all"
                    ? "bg-[#0E2A4A] text-[#E6C97F] border-[#0E2A4A]"
                    : "bg-[#FBF7EE] text-[#13233B] border-[#C79A3E]/35 hover:border-[#C79A3E]"
                }`}
              >
                {t("common.all")} ({formatNumber(staffList.length)})
              </button>
              {roles.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRole(r)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    selectedRole === r
                      ? "bg-[#0E2A4A] text-[#E6C97F] border-[#0E2A4A]"
                      : "bg-[#FBF7EE] text-[#13233B] border-[#C79A3E]/35 hover:border-[#C79A3E]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {staffList.length === 0 ? (
          <SectionEmptyState icon={UserCheck} />
        ) : filteredStaff.length === 0 ? (
          <div className="as-card border-dashed p-12 text-center">
            <UserCheck className="w-11 h-11 text-[#C79A3E] mx-auto mb-3 opacity-85" />
            <h3 className="as-disp text-base font-bold text-[#13233B]">
              {t("pages.staffs.noMatch")}
            </h3>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedRole("all");
              }}
              className="mt-4 as-btn-navy text-xs py-2.5 px-5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#E6C97F]" />
              <span>{t("pages.staffs.reset")}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStaff.map((staff, index) => (
              <StaffCard
                key={staff.id || staff.email || index}
                staff={staff}
                index={index}
                onSelect={handleOpenModal}
              />
            ))}
          </div>
        )}
      </section>

      <PersonDetailsModal
        person={selectedStaff}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type="staff"
      />
    </div>
  );
}
