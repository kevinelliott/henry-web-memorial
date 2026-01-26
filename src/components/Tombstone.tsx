'use client';

import { Memorial, categoryLabels } from '@/types/memorial';
import { useState } from 'react';

interface TombstoneProps {
  memorial: Memorial;
  onUpvote: (id: string) => void;
}

export function Tombstone({ memorial, onUpvote }: TombstoneProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const dateRange = memorial.born 
    ? `${memorial.born} — ${memorial.died}`
    : `✝ ${memorial.died}`;

  return (
    <div 
      className="tombstone w-64 p-6 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cross decoration */}
      <div className="text-center mb-3">
        <span className="text-2xl text-[#c9a962] opacity-70">✝</span>
      </div>
      
      {/* Name */}
      <h3 className="text-xl font-semibold text-center text-[#e8e6e3] mb-2">
        {memorial.name}
      </h3>
      
      {/* Date range */}
      <p className="text-sm text-center text-[#a0a0a0] mb-4 tracking-wider">
        {dateRange}
      </p>
      
      {/* Epitaph */}
      <p className="epitaph text-sm text-center text-[#c8c6c3] leading-relaxed mb-4 min-h-[4rem]">
        &ldquo;{memorial.epitaph}&rdquo;
      </p>
      
      {/* URL (faded) */}
      <p className="text-xs text-center text-[#606060] mb-3 truncate">
        {memorial.url.replace(/^https?:\/\//, '')}
      </p>
      
      {/* Category badge */}
      <div className="flex justify-center mb-3">
        <span className="category-badge text-[#a0a0a0]">
          {categoryLabels[memorial.category]}
        </span>
      </div>
      
      {/* Actions (visible on hover) */}
      <div className={`flex justify-center gap-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        {memorial.waybackUrl && (
          <a 
            href={memorial.waybackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="wayback-link text-xs hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            🕰️ Wayback
          </a>
        )}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onUpvote(memorial.id);
          }}
          className="text-xs text-[#a0a0a0] hover:text-[#c9a962] transition-colors"
        >
          🕯️ {memorial.upvotes} lights
        </button>
      </div>
    </div>
  );
}
