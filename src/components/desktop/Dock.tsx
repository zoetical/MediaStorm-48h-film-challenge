import React from "react";

interface DockProps {
  children: React.ReactNode;
}

export const Dock = ({ children }: DockProps) => {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[100]">
      <div className="flex items-end gap-3 rounded-2xl border border-white/40 bg-white/20 px-4 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md transition-all hover:scale-105 hover:bg-white/30">
        {children}
      </div>
    </div>
  );
};

interface DockItemProps {
  icon: React.ReactNode;
  onClick: () => void;
}

export const DockItem = ({ icon, onClick }: DockItemProps) => (
  <div
    onClick={onClick}
    className="group relative flex h-12 w-12 cursor-pointer items-center justify-center transition-all duration-300 hover:-translate-y-3 hover:scale-110"
  >
    <div className="h-full w-full drop-shadow-sm transition-all duration-200 group-hover:drop-shadow-lg">
      {icon}
    </div>
  </div>
);
