/**
 * Centralized role normalization & dashboard home route resolver.
 * Supports `superadmin`, `super_admin`, `super-admin`, and `super admin` seamlessly
 * on the unified `/dashboard/admin` while keeping role display labels consistent.
 */

export function normalizeRole(rawRole = "") {
  const cleaned = String(rawRole || "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_")
    .replace(/_+/g, "_");
  if (cleaned === "superadmin") return "super_admin";
  return cleaned;
}

export function isSuperAdminRole(rawRole = "") {
  const role = normalizeRole(rawRole);
  return role === "superadmin" || role === "super_admin";
}

export function isAdminOrSuperRole(rawRole = "") {
  const role = normalizeRole(rawRole);
  return (
    role === "admin" ||
    role === "superadmin" ||
    role === "super_admin" ||
    role === "administrator"
  );
}

export function getRoleDashboardPath(rawRole = "") {
  const role = normalizeRole(rawRole);
  if (!role) return "/";
  if (isAdminOrSuperRole(role)) return "/dashboard/admin";
  if (role === "teacher") return "/dashboard/teacher";
  if (role === "staff") return "/dashboard/staff";
  if (role === "accountant") return "/dashboard/accountant/finance";
  if (role === "parent" || role === "student") return "/dashboard/parent";
  return "/dashboard/parent";
}

export function getRoleDisplayName(rawRole = "", { bilingual = false } = {}) {
  const role = normalizeRole(rawRole);
  switch (role) {
    case "superadmin":
    case "super_admin":
      return bilingual ? "সুপার অ্যাডমিন (Super Admin)" : "Super Admin";
    case "admin":
    case "administrator":
      return bilingual ? "অ্যাডমিন (Admin)" : "Admin";
    case "teacher":
      return bilingual ? "শিক্ষক (Teacher)" : "Teacher";
    case "staff":
      return bilingual ? "স্টাফ (Staff)" : "Staff";
    case "accountant":
      return bilingual ? "হিসাবরক্ষক (Accountant)" : "Accountant";
    case "parent":
      return bilingual ? "অভিভাবক (Parent)" : "Parent";
    case "student":
      return bilingual ? "শিক্ষার্থী (Student)" : "Student";
    default:
      return rawRole || "User";
  }
}
