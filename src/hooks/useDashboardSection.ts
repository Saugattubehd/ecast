import { useCallback, useEffect } from "react";
import { useRouter } from "next/router";

export function useDashboardSection(
  sections: readonly string[],
): readonly [string, (section: string) => void] {
  const router = useRouter();
  const requestedSection = router.query.section;
  const isValidSection =
    typeof requestedSection === "string" && sections.includes(requestedSection);
  const activeSection =
    router.isReady && isValidSection ? requestedSection : "overview";

  useEffect(() => {
    if (router.isReady && requestedSection !== undefined && !isValidSection) {
      console.warn("Unsupported dashboard section; showing overview.");
    }
  }, [router.isReady, requestedSection, isValidSection]);

  const setActiveSection = useCallback(
    (section: string) => {
      if (!sections.includes(section)) {
        console.error("Cannot navigate to an unsupported dashboard section.");
        return;
      }
      void router
        .replace(
          {
            pathname: router.pathname,
            query: { ...router.query, section },
          },
          undefined,
          { shallow: true, scroll: false },
        )
        .catch((error: unknown) => {
          console.error("Failed to change dashboard section:", error);
        });
    },
    [router, sections],
  );

  return [activeSection, setActiveSection];
}
