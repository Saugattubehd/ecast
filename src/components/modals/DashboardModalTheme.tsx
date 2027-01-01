import { createContext, useContext, type ReactNode } from "react";
import contentStyles from "../dashboard-member/MemberContentTabs.module.css";
import styles from "./DashboardModalTheme.module.css";

const DashboardModalThemeContext = createContext<string | null>(null);

export function DashboardModalThemeProvider({
  section,
  children,
}: {
  section: string;
  children: ReactNode;
}) {
  return (
    <DashboardModalThemeContext.Provider value={section}>
      {children}
    </DashboardModalThemeContext.Provider>
  );
}

export function useDashboardModalTheme() {
  const section = useContext(DashboardModalThemeContext);
  return {
    className: section
      ? `${contentStyles.memberContentTabs} ${styles.theme}`
      : "",
    section: section ?? undefined,
  };
}
