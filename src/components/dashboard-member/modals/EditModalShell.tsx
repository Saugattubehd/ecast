import { createPortal } from "react-dom";
import {
  CheckIcon,
  PencilSquareIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useDashboardModalTheme } from "@/components/modals/DashboardModalTheme";
import styles from "@/components/modals/DashboardModalTheme.module.css";

export const labelClass =
  "block text-xs font-bold text-slate-300 uppercase tracking-wider";

export const iconLabelClass =
  "flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider";

export const fieldClass = (error?: unknown) =>
  `w-full bg-slate-900 px-3 py-2 rounded-lg border ${
    error ? "border-red-500" : "border-slate-600"
  } focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm font-medium text-slate-100 placeholder:text-slate-400 [color-scheme:dark] transition-all`;

export const fileClass = (error?: unknown) =>
  `w-full p-2 bg-slate-900 border ${
    error ? "border-red-500" : "border-slate-600"
  } rounded-lg hover:border-purple-400 transition-colors file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-slate-700 file:text-slate-100 hover:file:bg-slate-600 cursor-pointer text-sm text-slate-300`;

interface EditModalShellProps {
  title: string;
  description?: string;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  wide?: boolean;
  children: React.ReactNode;
}

export default function EditModalShell({
  title,
  description,
  onClose,
  onSubmit,
  isSubmitting,
  wide = false,
  children,
}: EditModalShellProps) {
  const theme = useDashboardModalTheme();
  // Portal to body so the navbar can't cover the modal.
  return createPortal(
    <div
      className={`${theme.className} fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4`}
      data-content-section={theme.section}
    >
      <div
        className={`${styles.panel} bg-slate-800 border border-slate-600 rounded-xl shadow-2xl w-full max-h-[90vh] flex flex-col overflow-hidden ${wide ? "max-w-3xl" : "max-w-xl"
          }`}
      >
        <div className={`${styles.header} shrink-0 border-b border-slate-600 p-4 flex items-center justify-between`}>
          <div className={styles.heading}>
            <h2 className={`${styles.title} font-bold text-base flex items-center gap-2 text-white`}>
              <PencilSquareIcon className="w-4 h-4 text-blue-400" />
              {title}
            </h2>
            {theme.section && (
              <p className={styles.subtitle}>
                {description || "Review and update your submission details."}
              </p>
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

        <form onSubmit={onSubmit} className="min-h-0 flex flex-col">
          <div className={`${styles.body} min-h-0 overflow-y-auto custom-scrollbar p-6 space-y-4`}>
            {children}
          </div>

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
    document.body,
  );
}
