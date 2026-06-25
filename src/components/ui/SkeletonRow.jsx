import React from 'react';

export default function SkeletonRow({ id }) {
  return (
    <tr id={id} className="animate-pulse border-b border-[#2E3348]/40">
      {/* Name + Avatar */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#22263A]" />
          <div className="flex flex-col gap-2">
            <div className="w-24 h-4 rounded bg-[#22263A]" />
            <div className="w-16 h-3 rounded bg-[#22263A]" />
          </div>
        </div>
      </td>
      {/* Contact info */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex flex-col gap-2">
          <div className="w-32 h-3.5 rounded bg-[#22263A]" />
          <div className="w-20 h-3 rounded bg-[#22263A]" />
        </div>
      </td>
      {/* Host */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="w-16 h-4 rounded bg-[#22263A]" />
      </td>
      {/* Time */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="w-16 h-4 rounded bg-[#22263A]" />
      </td>
      {/* Badge */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="w-24 h-6 rounded-full bg-[#22263A]" />
      </td>
      {/* Action */}
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <div className="inline-block w-16 h-8 rounded bg-[#22263A]" />
      </td>
    </tr>
  );
}
