import { useMemo } from 'react';

export function useVisitorSearch(visitors, query) {
  return useMemo(() => {
    if (!query) return visitors;
    const lowerQuery = query.toLowerCase().trim();
    return visitors.filter((visitor) => {
      const matchName = visitor.name ? visitor.name.toLowerCase().includes(lowerQuery) : false;
      const matchEmail = visitor.email ? visitor.email.toLowerCase().includes(lowerQuery) : false;
      const matchCompany = visitor.company ? visitor.company.toLowerCase().includes(lowerQuery) : false;
      return matchName || matchEmail || matchCompany;
    });
  }, [visitors, query]);
}
