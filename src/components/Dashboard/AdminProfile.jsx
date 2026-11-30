import React, { useState } from "react";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

const compressImage = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read the selected image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const maxDim = 256;
        let { width, height } = img;
        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Image processing is not supported in this browser."));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

const buildFormState = (admin) => ({
  firstName: admin?.firstName || "Admin",
  phone: admin?.phone || "",
  dob: admin?.dob || "",
  gender: admin?.gender || "",
  address: admin?.address || "",
  email: admin?.email || "",
  profilePicture: admin?.profilePicture || "",
});

const AdminProfile = ({ adminData, onAdminUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [formData, setFormData] = useState(() => buildFormState(adminData));
  const [feedback, setFeedback] = useState(null);

  const fullName =
    adminData?.firstName ||
    adminData?.name ||
    adminData?.email ||
    "Administrator";
  const email = adminData?.email || "Not provided";
  const adminId = adminData?.Id ? `ADM-${adminData.Id}` : "Not available";
  const savedSession = (() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser") || "{}");
    } catch {
      return {};
    }
  })();
  const roleBadge =
    savedSession?.role === "employee" ? "Employee" : "Administrator";
  const initials =
    (isEditing ? formData.firstName || fullName : fullName)
      .trim()
      .charAt(0)
      .toUpperCase() || "A";
  const displayedAvatar = isEditing
    ? formData.profilePicture
    : adminData?.profilePicture || "";

  const handleStartEdit = () => {
    setFormData(buildFormState(adminData));
    setFeedback(null);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(buildFormState(adminData));
    setFeedback(null);
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (feedback?.type === "error") {
      setFeedback(null);
    }
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setFeedback({
        type: "error",
        message: "Please select a valid image file (JPG, PNG, WEBP, or GIF).",
      });
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFeedback({
        type: "error",
        message: "Image size must be 5 MB or smaller.",
      });
      return;
    }

    setIsProcessingImage(true);
    setFeedback(null);
    try {
      const compressedDataUrl = await compressImage(file);
      setFormData((prev) => ({ ...prev, profilePicture: compressedDataUrl }));
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Could not process the selected image.",
      });
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleSave = () => {
    const trimmedName = formData.firstName.trim();
    if (!trimmedName) {
      setFeedback({
        type: "error",
        message: "Full Name cannot be empty.",
      });
      return;
    }

    const storedAdmins = JSON.parse(localStorage.getItem("admin") || "[]");
    const targetIndex = storedAdmins.length > 0 ? 0 : -1;

    setIsSaving(true);
    setFeedback(null);

    const baseAdmin = targetIndex !== -1 ? storedAdmins[targetIndex] : adminData || {};
    const updatedAdmin = {
      ...baseAdmin,
      firstName: trimmedName,
      phone: formData.phone.trim(),
      dob: formData.dob,
      gender: formData.gender,
      address: formData.address.trim(),
      email: formData.email.trim() || baseAdmin.email || "",
      profilePicture: formData.profilePicture,
    };

    const updatedAdmins =
      targetIndex !== -1
        ? storedAdmins.map((item, idx) => (idx === targetIndex ? updatedAdmin : item))
        : [updatedAdmin];

    try {
      localStorage.setItem("admin", JSON.stringify(updatedAdmins));
      if (onAdminUpdate) {
        onAdminUpdate(updatedAdmin);
      }
      setIsEditing(false);
      setFeedback({
        type: "success",
        message: "Admin profile updated successfully.",
      });
    } catch (err) {
      const isQuotaError =
        err?.name === "QuotaExceededError" ||
        err?.name === "NS_ERROR_DOM_QUOTA_REACHED";
      setFeedback({
        type: "error",
        message: isQuotaError
          ? "Storage limit exceeded. Please choose a smaller profile picture."
          : "Failed to save changes to localStorage.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            My Profile
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            View your personal information and account details.
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={handleStartEdit}
            className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving || isProcessingImage}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={`px-4 py-3 rounded-xl border text-xs font-medium flex items-center justify-between gap-3 ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-rose-50 border-rose-200 text-rose-700"
          }`}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-current opacity-70 hover:opacity-100 cursor-pointer"
            aria-label="Dismiss message"
          >
            ✕
          </button>
        </div>
      )}

      {/* Top Profile Summary Card */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
          {displayedAvatar ? (
            <img
              src={displayedAvatar}
              alt={fullName}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-blue-100"
            />
          ) : (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center font-bold text-xl sm:text-2xl">
              {initials}
            </div>
          )}

          {isEditing ? (
            <label
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#2563EB] text-white border-2 border-white shadow-sm flex items-center justify-center cursor-pointer hover:bg-[#1D4ED8] transition-colors"
              title="Change profile picture"
            >
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageSelect}
                className="hidden"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </label>
          ) : (
            <button
              type="button"
              onClick={handleStartEdit}
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-white text-slate-600 border border-slate-200 shadow-sm flex items-center justify-center cursor-pointer hover:text-[#2563EB] hover:border-blue-200 transition-colors"
              title="Upload profile picture"
              aria-label="Upload profile picture"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </button>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900 leading-tight">
              {fullName}
            </h2>
            <span className="inline-flex items-center bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {roleBadge}
            </span>
          </div>

          <p className="text-xs text-slate-500 mt-1">Task Workspace</p>

          <div className="flex flex-wrap items-center gap-2.5 mt-2.5">
            {adminData?.Id && (
              <span className="inline-block bg-slate-100 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-md">
                ID: {adminId}
              </span>
            )}
            {isEditing && (isProcessingImage || formData.profilePicture) && (
              <div className="flex flex-wrap items-center gap-2.5">
                {isProcessingImage && (
                  <span className="text-[11px] text-[#2563EB] font-medium">
                    Processing image...
                  </span>
                )}
                {formData.profilePicture && !isProcessingImage && (
                  <button
                    type="button"
                    onClick={() => handleInputChange("profilePicture", "")}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-medium transition-colors cursor-pointer"
                  >
                    Remove Photo
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* A. Personal Information (Editable in Edit Mode) */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-[#2563EB] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="2" />
              <path d="M15 8h2" />
              <path d="M15 12h2" />
              <path d="M7 16h10" />
            </svg>
            <h3 className="text-sm font-bold text-slate-900">
              Personal Information
            </h3>
          </div>

          <span
            className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
              isEditing
                ? "bg-[#EFF6FF] text-[#2563EB]"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {isEditing ? "Editing Enabled" : "Editable"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-5">
          <div>
            <label className="text-xs font-medium text-slate-500 block">
              Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="mt-1.5 w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            ) : (
              <p className="text-sm font-medium text-slate-900 mt-1">
                {fullName}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 block">
              Email Address
            </label>
            {isEditing ? (
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter email address"
                className="mt-1.5 w-full px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            ) : (
              <p className="text-sm font-medium text-slate-900 mt-1 break-all">
                {email}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 block">
              Phone Number
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter phone number"
                className="mt-1.5 w-full px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            ) : (
              <p className="text-sm font-medium text-slate-900 mt-1">
                {adminData?.phone || "Not provided"}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 block">
              Date of Birth
            </label>
            {isEditing ? (
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => handleInputChange("dob", e.target.value)}
                className="mt-1.5 w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            ) : (
              <p className="text-sm font-medium text-slate-900 mt-1">
                {adminData?.dob || "Not specified"}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 block">
              Gender
            </label>
            {isEditing ? (
              <select
                value={formData.gender}
                onChange={(e) => handleInputChange("gender", e.target.value)}
                className="mt-1.5 w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : (
              <p className="text-sm font-medium text-slate-900 mt-1">
                {adminData?.gender || "Not specified"}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 block">
              Address
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Enter your address"
                className="mt-1.5 w-full px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            ) : (
              <p className="text-sm font-medium text-slate-900 mt-1">
                {adminData?.address || "Not provided"}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* B. Admin Information (Read-Only) */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-[#2563EB] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
            <h3 className="text-sm font-bold text-slate-900">
              Admin Information
            </h3>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3 h-3 text-slate-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Read-only
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 pt-5">
          <div>
            <p className="text-xs font-medium text-slate-500">Account Role</p>
            <span className="inline-flex items-center bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold px-2.5 py-0.5 rounded-full mt-1.5">
              Administrator
            </span>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Admin ID</p>
            <p className="text-sm font-medium text-slate-900 mt-1">
              {adminId}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Department</p>
            <p className="text-sm font-medium text-slate-900 mt-1">
              {adminData?.department || "Not assigned"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Designation</p>
            <p className="text-sm font-medium text-slate-900 mt-1">
              {adminData?.designation || "Not assigned"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Joining Date</p>
            <p className="text-sm font-medium text-slate-900 mt-1">
              {adminData?.joiningDate || "Not available"}
            </p>
          </div>
        </div>
      </div>

      {/* C. Account Information (Read-Only) */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-[#2563EB] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <h3 className="text-sm font-bold text-slate-900">
              Account Information
            </h3>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3 h-3 text-slate-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Read-only
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Registered Email
            </p>
            <p className="text-sm font-medium text-slate-900 mt-1 break-all">
              {email}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Account Created Date
            </p>
            <p className="text-sm font-medium text-slate-900 mt-1">
              {adminData?.accountCreatedDate || "Not available"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Account Role</p>
            <span className="inline-flex items-center bg-[#EFF6FF] text-[#2563EB] text-xs font-semibold px-2.5 py-0.5 rounded-full mt-1.5">
              Administrator
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
