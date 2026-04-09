import React from "react";
import { cn } from "@/lib/utils";

export const FolderIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path
      d="M4 11C4 8.79086 5.79086 7 8 7H19L23 13H40C42.2091 13 44 14.7909 44 17V39C44 41.2091 42.2091 43 40 43H8C5.79086 43 4 41.2091 4 39V11Z"
      fill="#FDE68A" stroke="#451a03" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M4 17H44" stroke="#451a03" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="13" y="24" width="22" height="12" rx="2" fill="white" stroke="#451a03" strokeWidth="2" />
    <line x1="17" y1="28" x2="31" y2="28" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
    <line x1="17" y1="32" x2="27" y2="32" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const FileIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path
      d="M10 6C10 4.89543 10.8954 4 12 4H30L40 14V42C40 43.1046 39.1046 44 38 44H12C10.8954 44 10 43.1046 10 42V6Z"
      fill="#FFFFFF" stroke="#1f2937" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M30 4V14H40" stroke="#1f2937" strokeWidth="2.5" strokeLinejoin="round" />
    <line x1="18" y1="20" x2="32" y2="20" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="18" y1="28" x2="32" y2="28" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="18" y1="36" x2="26" y2="36" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

interface DesktopIconProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}

export const DesktopIcon = ({ icon, label, onClick, className }: DesktopIconProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "flex w-[80px] flex-col items-center gap-1 rounded-lg p-2 cursor-pointer transition-transform duration-200 hover:-translate-y-1.5 active:translate-y-0",
        className
      )}
    >
      <div className="h-[60px] w-[60px] drop-shadow-md">
        {icon}
      </div>
      <span className="text-center text-xs font-semibold text-[#3d3a35] drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)] leading-tight mt-0.5">
        {label}
      </span>
    </div>
  );
};
