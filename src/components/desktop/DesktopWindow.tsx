import React from "react";
import { cn } from "@/lib/utils";

interface DesktopWindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  zIndex: number;
  onFocus: () => void;
  children: React.ReactNode;
  className?: string;
}

export const DesktopWindow = ({
  id,
  title,
  isOpen,
  onClose,
  zIndex,
  onFocus,
  children,
  className,
}: DesktopWindowProps) => {
  if (!isOpen) return null;

  return (
    <div
      id={`window-${id}`}
      className={cn(
        "absolute flex flex-col overflow-hidden rounded-lg border border-[#b8b3aa] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.2),0_4px_16px_rgba(0,0,0,0.1)] transition-all duration-200 animate-in fade-in zoom-in-95",
        className
      )}
      style={{ zIndex }}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div className="flex h-[38px] shrink-0 items-center justify-center border-b border-[#d6d3d1] bg-[#E7E5E4] relative">
        <div className="absolute left-[14px] flex gap-2">
          <div
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="h-3 w-3 cursor-pointer rounded-full border border-black/10 bg-[#FF5F56] shadow-sm transition-opacity hover:opacity-80 active:opacity-100"
          />
          <div className="h-3 w-3 rounded-full border border-black/10 bg-[#FFBD2E] shadow-sm" />
          <div className="h-3 w-3 rounded-full border border-black/10 bg-[#27C93F] shadow-sm" />
        </div>
        <div className="text-[13px] font-semibold text-[#57534E] select-none">
          {title}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-white/50">
        {children}
      </div>
    </div>
  );
};
