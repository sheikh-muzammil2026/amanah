"use client";

import React, { useState, useCallback, useMemo } from "react";
import { serverRequest } from "@/lib/serverActionClient";
import {
  UserCheck,
  GraduationCap,
  Trash2,
  RefreshCw,
  Plus,
  Users,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  MAKTAB_DEPARTMENT_LIST,
  getMaktabBatchOptions,
  RECENT_SESSION_YEARS,
} from "@/lib/studentUtils";
import siteConfig from "@/config/siteConfig";

const API_BASE =
  process.env.NEXT_PUBLIC_SERVER_API || "http://localhost:8000";

export default function ClassTeachersManagementClient({
  initialAssignments = [],
  initialTeachers = [],
}) {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [teachers] = useState(initialTeachers);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    teacherEmail: "",
    department: "",
    batch: "",
    sessionYear: siteConfig.academicSession.currentBn,
  });

  const batchOptions = useMemo(
    () => getMaktabBatchOptions(formData.department || "all"),
    [formData.department],
  );

  const refreshAssignments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await serverRequest(`${API_BASE}/api/admin/class-teachers`, {
        cache: "no-store",
      });
      const json = await res.json();
      if (json?.success && Array.isArray(json.data)) {
        setAssignments(json.data);
      }
    } catch (err) {
      console.error("Refresh class teachers error:", err);
      toast.error("তালিকা রিফ্রেশ করতে সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!formData.teacherEmail || !formData.department) {
      toast.warn("শিক্ষক এবং বিভাগ/কোর্স উভয়ই নির্বাচন করুন।");
      return;
    }

    const matchedTeacher = teachers.find(
      (t) =>
        String(t.email || "").toLowerCase() ===
        String(formData.teacherEmail).toLowerCase(),
    );

    const compositeLabel = formData.batch
      ? `${formData.department} — ${formData.batch}`
      : formData.department;

    try {
      setSaving(true);
      const res = await serverRequest(`${API_BASE}/api/admin/class-teachers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teacherEmail: formData.teacherEmail,
          teacherName: matchedTeacher?.fullName || formData.teacherEmail,
          teacherUserId: matchedTeacher?._id || "",
          department: formData.department,
          batch: formData.batch,
          className: compositeLabel,
          division: formData.department,
          section: formData.batch,
          sessionYear: formData.sessionYear,
        }),
      });
      const json = await res.json();
      if (json?.success) {
        toast.success(json.message || "ব্যাচ শিক্ষক নির্ধারিত হয়েছে!");
        setFormData((prev) => ({ ...prev, department: "", batch: "" }));
        await refreshAssignments();
      } else {
        toast.error(json?.message || "সংরক্ষণ ব্যর্থ হয়েছে।");
      }
    } catch (err) {
      console.error("Assign class teacher error:", err);
      toast.error("সার্ভারে সমস্যা হয়েছে।");
    } finally {
      setSaving(false);
    }
  };

  const handleRevoke = async (asgn) => {
    const label = asgn.department
      ? `${asgn.department}${asgn.batch ? ` (${asgn.batch})` : ""}`
      : asgn.className;
    if (
      !confirm(
        `আপনি কি "${label}" থেকে ${asgn.teacherName}-এর দায়িত্ব সরাতে চান?`,
      )
    ) {
      return;
    }

    try {
      const res = await serverRequest(
        `${API_BASE}/api/admin/class-teachers/${asgn._id}`,
        { method: "DELETE" },
      );
      const json = await res.json();
      if (json?.success) {
        toast.success(json.message);
        setAssignments((prev) => prev.filter((item) => item._id !== asgn._id));
      } else {
        toast.error(json?.message || "দায়িত্ব সরানো যায়নি।");
      }
    } catch (err) {
      console.error("Revoke assignment error:", err);
      toast.error("সার্ভারে সমস্যা হয়েছে।");
    }
  };

  return (
    <div className="dashboard-container font-bornomala space-y-6 text-text-body">
      {/* Header */}
      <div className="bg-surface-card p-6 rounded-3xl border border-border-soft/50 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent">
            <UserCheck className="w-4 h-4" />
            <span>শিক্ষক ও ব্যাচ ব্যবস্থাপনা</span>
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-primary">
            বিভাগ ও ব্যাচভিত্তিক শিক্ষক নির্ধারণ
          </h1>
          <p className="text-xs text-text-muted">
            {siteConfig.name.bn}-এর প্রতিটি বিভাগ ও ব্যাচের জন্য দায়িত্বপ্রাপ্ত শিক্ষক নির্ধারণ করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={refreshAssignments}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-tint hover:bg-border-soft/30 text-primary text-xs font-bold transition-colors cursor-pointer self-start sm:self-center"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          <span>রিফ্রেশ</span>
        </button>
      </div>

      {/* Assign Form */}
      <form
        onSubmit={handleAssign}
        className="bg-surface-card p-6 rounded-3xl border border-border-soft/50 shadow-xs space-y-4"
      >
        <h2 className="text-base font-black text-primary flex items-center gap-2">
          <Plus className="w-4 h-4 text-accent" />
          <span>নতুন বিভাগ / ব্যাচ শিক্ষক নির্ধারণ করুন</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold text-primary mb-1">
              শিক্ষক নির্বাচন করুন *
            </label>
            <select
              required
              value={formData.teacherEmail}
              onChange={(e) =>
                setFormData({ ...formData, teacherEmail: e.target.value })
              }
              className="w-full px-3 py-2.5 text-xs bg-surface-subtle border border-border-soft rounded-xl text-text-body focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">-- শিক্ষক নির্বাচন করুন --</option>
              {teachers
                .filter((t) => t.email)
                .map((t) => (
                  <option key={t._id || t.email} value={t.email}>
                    {t.fullName} ({t.designation || "শিক্ষক"}) — {t.email}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-primary mb-1">
              বিভাগ / কোর্স নির্বাচন করুন *
            </label>
            <select
              required
              value={formData.department}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  department: e.target.value,
                  batch: "",
                })
              }
              className="w-full px-3 py-2.5 text-xs bg-surface-subtle border border-border-soft rounded-xl text-text-body focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">-- বিভাগ / কোর্স --</option>
              {MAKTAB_DEPARTMENT_LIST.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-primary mb-1">
              ব্যাচ / শিফট
            </label>
            <select
              value={formData.batch}
              onChange={(e) =>
                setFormData({ ...formData, batch: e.target.value })
              }
              className="w-full px-3 py-2.5 text-xs bg-surface-subtle border border-border-soft rounded-xl text-text-body focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">সকল ব্যাচ (ঐচ্ছিক)</option>
              {batchOptions.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-primary mb-1">
              শিক্ষাবর্ষ
            </label>
            <select
              value={formData.sessionYear}
              onChange={(e) =>
                setFormData({ ...formData, sessionYear: e.target.value })
              }
              className="w-full px-3 py-2.5 text-xs bg-surface-subtle border border-border-soft rounded-xl text-text-body focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {RECENT_SESSION_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
          >
            <UserCheck className="w-4 h-4" />
            <span>
              {saving ? "সংরক্ষণ হচ্ছে..." : "ব্যাচ শিক্ষক নির্ধারণ করুন"}
            </span>
          </button>
        </div>
      </form>

      {/* Active Assignments Table */}
      <div className="bg-surface-card rounded-3xl border border-border-soft/50 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-border-soft/40 flex items-center justify-between">
          <h2 className="text-base font-black text-primary flex items-center gap-2">
            <Users className="w-4 h-4 text-accent" />
            <span>বর্তমান বিভাগ ও ব্যাচ শিক্ষক তালিকা</span>
          </h2>
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-surface-tint text-primary">
            মোট {assignments.length} টি অ্যাসাইনমেন্ট
          </span>
        </div>

        {assignments.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <GraduationCap className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-text-body">
              এখনো কোনো ব্যাচ শিক্ষক নির্ধারিত হয়নি
            </p>
            <p className="text-xs text-text-muted">
              উপরের ফরম থেকে যেকোনো বিভাগ ও ব্যাচে শিক্ষক নির্ধারণ করুন।
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-surface-tint/60 text-primary font-bold border-b border-border-soft/40">
                  <th className="py-3 px-4">বিভাগ / কোর্স</th>
                  <th className="py-3 px-4">ব্যাচ / শিফট</th>
                  <th className="py-3 px-4">দায়িত্বপ্রাপ্ত শিক্ষক</th>
                  <th className="py-3 px-4">ইমেইল</th>
                  <th className="py-3 px-4">শিক্ষাবর্ষ</th>
                  <th className="py-3 px-4 text-right">পদক্ষেপ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {assignments.map((asgn) => (
                  <tr key={asgn._id} className="hover:bg-surface-subtle">
                    <td className="py-3 px-4 font-black text-primary">
                      {asgn.department || asgn.className}
                    </td>
                    <td className="py-3 px-4">
                      {asgn.batch || asgn.section ? (
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                          {asgn.batch || asgn.section}
                        </span>
                      ) : (
                        <span className="text-text-muted text-xs">সকল ব্যাচ</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-bold text-text-body">
                      {asgn.teacherName}
                    </td>
                    <td className="py-3 px-4 text-text-muted font-mono text-xs">
                      {asgn.teacherEmail}
                    </td>
                    <td className="py-3 px-4 text-text-muted">
                      {asgn.sessionYear || "—"}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleRevoke(asgn)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>অপসারণ</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
