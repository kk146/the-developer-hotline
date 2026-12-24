import { useEffect } from 'react';

const SITE_SUFFIX = 'The Developer Hotline — Kokila Mishra';

export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_SUFFIX}` : SITE_SUFFIX;
  }, [title]);
}
