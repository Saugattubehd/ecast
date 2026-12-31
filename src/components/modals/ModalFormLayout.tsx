import type { ReactNode } from "react";
import { useDashboardModalTheme } from "./DashboardModalTheme";
import styles from "./DashboardModalTheme.module.css";

export function ModalFormFields({ children }: { children: ReactNode }) {
  const theme = useDashboardModalTheme();
  return theme.section ? (
    <div className={`${styles.body} ${styles.formFields} custom-scrollbar`}>
      {children}
    </div>
  ) : <>{children}</>;
}

export function ModalFormActions({
  children,
  onCancel,
  isSubmitting = false,
}: {
  children: ReactNode;
  onCancel?: () => void;
  isSubmitting?: boolean;
}) {
  const theme = useDashboardModalTheme();
  return theme.section ? (
    <div className={`${styles.actions} ${styles.formActions}`}>
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancel
        </button>
      )}
      {children}
    </div>
  ) : <>{children}</>;
}

export function ModalFormSection({
  title,
  icon,
  children,
  framed = false,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  framed?: boolean;
}) {
  const theme = useDashboardModalTheme();
  return theme.section ? (
    <section className={styles.formSection}>
      <h4 className={styles.sectionHeading}>{icon}{title}</h4>
      <div className={`${styles.sectionFields} ${framed ? styles.framedSection : ""}`}>
        {children}
      </div>
    </section>
  ) : <>{children}</>;
}

export function ModalFieldGrid({ children }: { children: ReactNode }) {
  const theme = useDashboardModalTheme();
  return theme.section ? (
    <div className={styles.fieldGrid}>{children}</div>
  ) : <>{children}</>;
}

export function ModalCharacterCount({ value, max }: { value: string; max: number }) {
  const theme = useDashboardModalTheme();
  return theme.section ? (
    <span className={`${styles.fieldCount} ${value.length > max ? "text-red-400" : ""}`}>
      {value.length} / {max}
    </span>
  ) : null;
}
