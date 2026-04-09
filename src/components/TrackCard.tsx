import { useState } from "react";
import { Users, Check, Film, Camera, VolumeX, Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TrackMember } from "@/config/session";

export interface Track {
  id: string;
  title: string;
  description: string;
  constraint: string;
  details: string[];
  signups: number;
  maxSignups: number;
  members: TrackMember[];
}

interface TrackCardProps {
  track: Track;
  isSignedUp: boolean;
  isUserDirector?: boolean;
  otherSigned?: boolean;
  isExpired?: boolean;
  isLoading?: boolean;
  onSignUp: (id: string, isDirector?: boolean) => void;
  onCancel?: () => void;
}

const TrackIcon = ({ id, className }: { id: string; className?: string }) => {
  switch (id) {
    case "1":
      return <Film className={className} />;
    case "2":
      return <Camera className={className} />;
    case "3":
      return <VolumeX className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

const TrackCard = ({
  track,
  isSignedUp,
  isUserDirector,
  otherSigned,
  isExpired,
  isLoading,
  onSignUp,
  onCancel,
}: TrackCardProps) => {
  const isFull = track.signups >= track.maxSignups;
  const disabled = isFull || !!otherSigned || !!isExpired;
  const isNearFull =
    track.signups >= track.maxSignups - 1 && track.signups < track.maxSignups;
  const progressPercent = (track.signups / track.maxSignups) * 100;
  const hasDirector = track.members?.some((m) => m.isDirector);

  const buttonLabel = isExpired
    ? "报名已截止"
    : isFull
      ? "名额已满"
      : otherSigned
        ? "已报其他赛道"
        : "我要报名";

  const sortedMembers = [...(track.members || [])].sort((a, b) => {
    if (a.isDirector && !b.isDirector) return -1;
    if (!a.isDirector && b.isDirector) return 1;
    return 0;
  });

  return (
    <div
      className={cn(
        "flex flex-col border-2 border-[#d1d5db] rounded-lg bg-white min-h-[440px] transition-all duration-500 relative overflow-hidden",
        "shadow-[0_2px_8px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)]",
        "hover:border-[#b0b5bd] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1),0_2px_4px_rgba(0,0,0,0.05)]",
        isSignedUp &&
          "animate-breathing-selected border-[3px] border-[rgba(237,155,44,0.6)]",
        !isSignedUp &&
          isNearFull &&
          "animate-breathing-light border-[rgba(237,155,44,0.5)]"
      )}
    >
      <div className="p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-b from-[#f9fafb] to-[#f3f4f6] border-2 border-[#e5e7eb] rounded-lg flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-[#4b5563]">
              <TrackIcon id={track.id} className="h-8 w-8" />
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#9ca3af] font-bold tracking-[0.05em] mb-0.5">
                TRACK {track.id}
              </div>
              <h3 className="text-xl font-serif font-extrabold text-[#111827] leading-tight m-0">
                {track.title}
              </h3>
            </div>
          </div>
          <div className="font-mono text-[10px] font-bold shrink-0">
            {isExpired ? (
              <span className="text-red-500">CLOSED</span>
            ) : isFull || isNearFull ? (
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                <span className="text-red-500">{isFull ? "FULL" : "ALMOST"}</span>
              </span>
            ) : null}
          </div>
        </div>

        {/* Description */}
        <p className="text-[13px] leading-relaxed text-[#4b5563] m-0 mb-2 flex-1">
          {track.description}
        </p>

        {/* Constraint badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FEF3C7] border border-[#FDE68A] rounded-md mb-4 text-[11px] font-bold text-[#92400E] w-fit">
          ⚡ {track.constraint}
        </div>

        {/* Members */}
        <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-lg p-3 mb-5">
          {sortedMembers.length > 0 ? (
            <div className="flex flex-wrap items-center justify-start pl-2 mb-2">
              {sortedMembers.map((m, i) => {
                const cleanName = m.name.replace(" 🎬", "").trim();
                const initial = cleanName.charAt(0).toUpperCase() || "?";
                return (
                  <div
                    key={i}
                    title={cleanName + (m.isDirector ? " 🎬 (导演)" : "")}
                    className={cn(
                      "relative inline-flex items-center justify-center transition-all -ml-2 rounded-full overflow-hidden",
                      "hover:scale-110 hover:z-20",
                      m.isDirector ? "z-10 animate-breathing" : "z-[1]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex w-9 h-9 rounded-full items-center justify-center text-[11px] font-bold shrink-0",
                        m.isDirector
                          ? "border-[3px] border-[#ED9B2C] shadow-[0_0_12px_rgba(237,155,44,0.7)] bg-[#FFFBF2] text-[#ED9B2C]"
                          : "border-2 border-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] bg-[#f3f4f6] text-[#64748b]"
                      )}
                    >
                      {initial}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-[11px] text-[#9ca3af] italic mb-2">
              Be the first
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 rounded-full bg-[#e5e7eb] overflow-hidden">
              <div
                className="h-full rounded-full transition-[width] duration-1000 ease-out"
                style={{
                  width: `${progressPercent}%`,
                  background: isFull
                    ? "#94a3b8"
                    : "linear-gradient(90deg, #FFEDB3 0%, #ED9B2C 100%)",
                }}
              />
            </div>
            <span className="text-xs font-bold text-[#6b7280] font-mono">
              {track.signups}/{track.maxSignups}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="mb-5">
          <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
            {track.details.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-[11px] font-mono text-[#374151]"
              >
                <span className="text-[#9ca3af] font-bold">&gt;</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-auto">
          {isSignedUp ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-3 py-2 bg-[#dcfce7] border border-[#bbf7d0] rounded-md">
                <span className="text-[11px] font-bold text-[#15803d] flex items-center gap-1.5 uppercase tracking-[0.05em]">
                  ✓ 已入组
                </span>
                {onCancel && (
                  <button
                    onClick={onCancel}
                    className="text-[10px] bg-white border border-[#bbf7d0] text-[#166534] cursor-pointer font-bold uppercase tracking-[0.05em] px-2 py-0.5 rounded transition-all hover:text-red-500 hover:border-red-300"
                  >
                    退出
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => !disabled && !isLoading && onSignUp(track.id)}
                disabled={disabled || !!isLoading}
                className={cn(
                  "flex-1 h-9 text-[13px] font-bold rounded transition-all flex items-center justify-center",
                  disabled
                    ? "opacity-50 cursor-not-allowed shadow-none bg-[#f3f4f6] text-[#9ca3af] border border-[#d1d5db]"
                    : "bg-[#ED9B2C] text-black border border-[#c27b16] shadow-[0_2px_0_0_#c27b16] cursor-pointer hover:translate-y-[1px] hover:shadow-[0_1px_0_0_#c27b16] active:translate-y-[2px] active:shadow-none"
                )}
              >
                {isLoading ? (
                  <Loader2 className="animate-spin w-4 h-4" />
                ) : (
                  `${buttonLabel} →`
                )}
              </button>
              {!disabled && !hasDirector && (
                <button
                  onClick={() => !isLoading && onSignUp(track.id, true)}
                  disabled={!!isLoading}
                  className="flex-1 h-9 border border-[#d1d5db] rounded bg-white text-black text-[13px] font-bold cursor-pointer transition-all shadow-[0_2px_0_0_#e5e7eb] hover:translate-y-[1px] hover:shadow-[0_1px_0_0_#d1d5db] active:translate-y-[2px] active:shadow-none"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin w-4 h-4" />
                  ) : (
                    "申请导演"
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackCard;
