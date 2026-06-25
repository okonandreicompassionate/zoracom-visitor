import React, { useState, useEffect } from 'react';
import VisitorRow from './VisitorRow';
import SkeletonRow from '../ui/SkeletonRow';
import EmptyState from '../ui/EmptyState';

export default function VisitorTable({ visitors, onViewVisitor, onSignOutVisitor }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full bg-[#1A1D27] border border-[#2E3348] rounded-xl overflow-hidden shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#22263A]/40 border-b border-[#2E3348] text-xs font-semibold text-[#8B90A8] uppercase tracking-wider select-none">
              <th className="px-6 py-4">Visitor</th>
              <th className="px-6 py-4">Contact Info</th>
              <th className="px-6 py-4">Host</th>
              <th className="px-6 py-4">Status & Timing</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2E3348]/40 text-sm text-[#F0F2FF]">
            {isLoading ? (
              <>
                <SkeletonRow />
                <SkeletonRow />
                <SkeletonRow />
              </>
            ) : visitors.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8">
                  <EmptyState
                    icon="search"
                    heading="No Visitors Found"
                    subtext="We couldn't find any visitors matching your search parameters. Please try a different spelling or name."
                  />
                </td>
              </tr>
            ) : (
              visitors.map((visitor) => (
                <VisitorRow
                  key={visitor.id}
                  visitor={visitor}
                  onView={onViewVisitor}
                  onSignOut={onSignOutVisitor}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
