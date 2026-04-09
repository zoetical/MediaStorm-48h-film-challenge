import { useState, useEffect, useRef, useCallback } from "react";
import { FolderIcon, FileIcon, DesktopIcon } from "./DesktopIcon";
import { DesktopWindow } from "./DesktopWindow";
import { Dock, DockItem } from "./Dock";
import { SignupApp } from "../apps/SignupApp";
import { RulesApp } from "../apps/RulesApp";
import { SIGNUP_DEADLINE } from "@/config/session";

export const DesktopLayout = () => {
  const [windows, setWindows] = useState({
    signup: false,
    rules: true,
  });

  const [zIndices, setZIndices] = useState({
    signup: 9,
    rules: 10,
  });

  const bringToFront = useCallback((id: "signup" | "rules") => {
    setZIndices((prev) => {
      const max = Math.max(prev.signup, prev.rules);
      if (prev[id] === max) return prev;
      return { ...prev, [id]: max + 1 };
    });
  }, []);

  const toggleWindow = useCallback(
    (id: "signup" | "rules") => {
      setWindows((prev) => {
        const newState = { ...prev, [id]: !prev[id] };
        if (newState[id]) bringToFront(id);
        return newState;
      });
    },
    [bringToFront]
  );

  const openWindow = useCallback(
    (id: "signup" | "rules") => {
      setWindows((prev) => ({ ...prev, [id]: true }));
      bringToFront(id);
    },
    [bringToFront]
  );

  const openWindowRef = useRef(openWindow);
  openWindowRef.current = openWindow;

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      const windowId = e.detail as "signup" | "rules";
      if (windowId === "signup" || windowId === "rules") {
        openWindowRef.current(windowId);
      }
    };
    window.addEventListener("open-window", handler as EventListener);
    return () =>
      window.removeEventListener("open-window", handler as EventListener);
  }, []);

  const now = new Date();
  const daysLeft = Math.max(
    0,
    Math.ceil(
      (SIGNUP_DEADLINE.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    )
  );

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-[#e8e3d8]"
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E\")",
      }}
    >
      {/* Menubar */}
      <div className="h-9 w-full bg-white/40 backdrop-blur-md border-b border-white/20 flex items-center justify-between px-4 z-[100] absolute top-0 select-none">
        <div className="flex items-center gap-4 text-[13px] font-semibold text-[#3d3a35]">
          <img src="/mediastorm-logo.png" alt="影视飓风" className="h-[18px] object-contain" />
          <span className="opacity-50">File</span>
          <span className="opacity-50">Edit</span>
          <span className="opacity-50">View</span>
        </div>
        <div className="flex items-center gap-2 text-[12px] font-medium text-[#3d3a35]">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          距离截止 {daysLeft} 天
        </div>
      </div>

      {/* Desktop Icons */}
      <div className="absolute top-[56px] left-[24px] z-0 flex flex-col gap-4">
        <DesktopIcon
          icon={<FolderIcon />}
          label="报名.app"
          onClick={() => openWindow("signup")}
        />
        <DesktopIcon
          icon={<FileIcon />}
          label="规则.md"
          onClick={() => openWindow("rules")}
        />
      </div>

      {/* Windows */}
      <DesktopWindow
        id="signup"
        title="报名.app"
        isOpen={windows.signup}
        onClose={() => setWindows((prev) => ({ ...prev, signup: false }))}
        zIndex={zIndices.signup}
        onFocus={() => bringToFront("signup")}
        className="top-[52px] md:left-[130px] md:right-[24px] left-4 right-4 h-[calc(100vh-140px)] max-h-[800px] max-w-[960px]"
      >
        <SignupApp />
      </DesktopWindow>

      <DesktopWindow
        id="rules"
        title="规则.md"
        isOpen={windows.rules}
        onClose={() => setWindows((prev) => ({ ...prev, rules: false }))}
        zIndex={zIndices.rules}
        onFocus={() => bringToFront("rules")}
        className="top-[52px] md:left-[130px] md:right-[24px] left-4 right-4 h-[calc(100vh-140px)] max-h-[800px] max-w-[1000px]"
      >
        <RulesApp />
      </DesktopWindow>

      {/* Dock */}
      <Dock>
        <DockItem icon={<FolderIcon />} onClick={() => toggleWindow("signup")} />
        <DockItem icon={<FileIcon />} onClick={() => toggleWindow("rules")} />
      </Dock>
    </div>
  );
};
