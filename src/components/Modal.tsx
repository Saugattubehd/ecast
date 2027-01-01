import { useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useDashboardModalTheme } from "./modals/DashboardModalTheme";
import styles from "./modals/DashboardModalTheme.module.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "2xl",
}: ModalProps) {
  const theme = useDashboardModalTheme();
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    full: "max-w-7xl",
  };

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`${theme.className} fixed inset-0 z-50 flex items-center justify-center p-4`}
      data-content-section={theme.section}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`${styles.panel} ${styles.standardPanel} relative w-full ${sizeClasses[size]} transform overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 text-left shadow-2xl border border-gray-700 animate-slide-up`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`${styles.header} flex items-center justify-between mb-6 pb-4 border-b border-gray-700`}>
          <div className={styles.heading}>
            <h3 className={`${styles.title} text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400`}>
              {title}
            </h3>
            {theme.section && description && (
              <p className={styles.subtitle}>{description}</p>
            )}
          </div>
          <button
            type="button"
            className={`${styles.closeButton} rounded-lg p-2 text-gray-400 hover:text-white hover:bg-gray-700 transition-all`}
            onClick={onClose}
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className={`${styles.body} ${styles.formBody} mt-4 max-h-[calc(100vh-12rem)] overflow-y-auto custom-scrollbar`}>
          {children}
        </div>
      </div>
    </div>
  );
}
