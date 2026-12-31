import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useDashboardModalTheme } from "@/components/modals/DashboardModalTheme";
import styles from "@/components/modals/DashboardModalTheme.module.css";
import {
  ArrowUpTrayIcon,
  CheckIcon,
  PencilSquareIcon,
  XMarkIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import {
  validateNoticeForm,
  parseBackendErrors,
  scrollToFirstError,
  type ValidationErrors,
} from "@/lib/validation";

interface EditNoticeModalProps {
  notice: any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: FormData) => Promise<void>;
  isSubmitting?: boolean;
}

export default function EditNoticeModal({
  notice,
  isOpen,
  onClose,
  onSave,
  isSubmitting = false,
}: EditNoticeModalProps) {
  const theme = useDashboardModalTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [audience, setAudience] = useState("ALL");
  const [flyer, setFlyer] = useState<File | null>(null);
  const [document, setDocument] = useState<File | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (notice) {
      setTitle(notice.title || "");
      setContent(notice.content || "");
      setAudience(notice.audience || "ALL");
      setFlyer(null);
      setDocument(null);
      setErrors({});
    }
  }, [notice]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation with isUpdate flag
    const validationErrors = validateNoticeForm({
      title,
      content,
      flyer,
      document,
      isUpdate: true, // This makes files optional
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      scrollToFirstError();
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("audience", audience);
      if (flyer) {
        formData.append("flyer", flyer);
      }
      if (document) {
        formData.append("document", document);
      }
      await onSave(formData);
    } catch (error: any) {
      if (error.response?.data) {
        const backendErrors = parseBackendErrors(error.response.data);
        setErrors(backendErrors);
        scrollToFirstError();
      }
    }
  };

  if (!isOpen) return null;

  // Portal to body so the navbar can't cover the modal.
  // `window.document` because the `document` state above shadows the global.
  return createPortal(
    <div
      className={`${theme.className} fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4`}
      data-content-section={theme.section}
    >
      <div className={`${styles.panel} bg-slate-800 border border-slate-600 rounded-xl shadow-2xl max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden`}>
        <div className={`${styles.header} shrink-0 border-b border-slate-600 p-4 flex items-center justify-between`}>
          <div className={styles.heading}>
            <h2 className={`${styles.title} font-bold text-base flex items-center gap-2 text-white`}>
              <PencilSquareIcon className="w-4 h-4 text-blue-400" />
              Edit Notice
            </h2>
            {theme.section && (
              <p className={styles.subtitle}>Update your community announcement.</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`${styles.closeButton} p-1.5 text-gray-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors`}
          >
            <XMarkIcon className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="min-h-0 flex flex-col">
          <div className={`${styles.body} min-h-0 overflow-y-auto custom-scrollbar p-6 space-y-4`}>
            {/* Title */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Notice Title
              </label>
              <input
                type="text"
                required
                className={`w-full bg-slate-900 px-3 py-2 rounded-lg border ${errors.title ? "border-red-500" : "border-slate-600"
                  } focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm font-medium text-slate-100 placeholder:text-slate-400 transition-all`}
                placeholder="Enter notice title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) {
                    const { title, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
              {errors.title && (
                <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                  <XCircleIcon className="w-4 h-4" />
                  {errors.title}
                </p>
              )}
            </div>

            {/* Content */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Content
              </label>
              <textarea
                required
                className={`w-full bg-slate-900 px-3 py-2 rounded-lg border ${errors.content ? "border-red-500" : "border-slate-600"
                  } focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none text-sm font-medium text-slate-100 placeholder:text-slate-400 transition-all`}
                placeholder="Enter notice content"
                rows={6}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (errors.content) {
                    const { content, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
              {errors.content && (
                <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                  <XCircleIcon className="w-4 h-4" />
                  {errors.content}
                </p>
              )}
            </div>

            {/* Audience */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Target Audience
              </label>
              <select
                className="w-full bg-slate-900 px-3 py-2 rounded-lg border border-slate-600 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm font-medium text-slate-100 [color-scheme:dark] transition-all"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
              >
                <option value="ALL">All Members</option>
                <option value="MEMBERS">Members Only</option>
                <option value="AMBASSADORS">Ambassadors Only</option>
              </select>
            </div>

            {/* Flyer Upload */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <ArrowUpTrayIcon className="w-4 h-4 text-blue-400" />
                Update Flyer Image{" "}
                {flyer && (
                  <span className="text-green-400 normal-case">
                    ({flyer.name})
                  </span>
                )}
                {notice?.flyer && !flyer && (
                  <span className="text-slate-400 normal-case">
                    (Current: {notice.flyer.split("/").pop()})
                  </span>
                )}
              </label>
              <input
                type="file"
                accept="image/*"
                className="w-full p-2 bg-slate-900 border border-slate-600 rounded-lg hover:border-purple-400 transition-colors file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-slate-700 file:text-slate-100 hover:file:bg-slate-600 cursor-pointer text-sm text-slate-300"
                onChange={(e) => {
                  setFlyer(e.target.files?.[0] || null);
                  if (errors.flyer) {
                    const { flyer, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
              {errors.flyer && (
                <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                  <XCircleIcon className="w-4 h-4" />
                  {errors.flyer}
                </p>
              )}
              {flyer && flyer.type?.startsWith("image/") && (
                <div className="mt-3">
                  <img
                    src={URL.createObjectURL(flyer)}
                    alt="New flyer preview"
                    className="max-h-48 rounded-lg border border-slate-600"
                  />
                </div>
              )}
              <p className="text-xs text-slate-400 mt-1">
                Supported: JPG, PNG, GIF, WebP (Max 10MB) - Used for popups
              </p>
            </div>

            {/* Document Upload */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <ArrowUpTrayIcon className="w-4 h-4 text-blue-400" />
                Update Document{" "}
                {document && (
                  <span className="text-green-400 normal-case">
                    ({document.name})
                  </span>
                )}
                {notice?.document && !document && (
                  <span className="text-slate-400 normal-case">
                    (Current: {notice.document.split("/").pop()})
                  </span>
                )}
              </label>
              <input
                type="file"
                accept="application/pdf,.doc,.docx"
                className="w-full p-2 bg-slate-900 border border-slate-600 rounded-lg hover:border-purple-400 transition-colors file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-slate-700 file:text-slate-100 hover:file:bg-slate-600 cursor-pointer text-sm text-slate-300"
                onChange={(e) => {
                  setDocument(e.target.files?.[0] || null);
                  if (errors.document) {
                    const { document, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
              {errors.document && (
                <p className="error-message text-red-400 text-sm mt-1 flex items-center gap-1">
                  <XCircleIcon className="w-4 h-4" />
                  {errors.document}
                </p>
              )}
              <p className="text-xs text-slate-400 mt-1">
                Supported: PDF, DOC, DOCX (Max 10MB)
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className={`${styles.actions} shrink-0 border-t border-slate-600 p-4 flex gap-3`}>
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Saving...
                </>
              ) : (
                <>
                  <CheckIcon className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>,
    window.document.body,
  );
}
