import { useState, useCallback } from "react";
import { Loader2 } from "lucide-react";
import TrackCard, { type Track } from "@/components/TrackCard";
import { toast } from "sonner";
import { TRACKS, DEADLINE_LABEL, SIGNUP_DEADLINE } from "@/config/session";

const MOCK_USER = { name: "你" };

const isExpired = new Date() > SIGNUP_DEADLINE;

export const SignupApp = () => {
  const [tracks, setTracks] = useState<Track[]>(() =>
    TRACKS.map((t) => ({
      id: t.id,
      title: t.title,
      description: t.description,
      constraint: t.constraint,
      details: t.details,
      signups: t.mockMembers.length,
      maxSignups: t.maxSignups,
      members: [...t.mockMembers],
    }))
  );

  const [myTrack, setMyTrack] = useState<string | null>(null);
  const [signingUp, setSigningUp] = useState<string | null>(null);

  const handleSignUp = useCallback(
    (trackId: string, isDirector?: boolean) => {
      if (myTrack) {
        toast("你已报名其他赛道，请先退出");
        return;
      }

      const track = tracks.find((t) => t.id === trackId);
      if (!track || track.signups >= track.maxSignups) {
        toast.error("该赛道名额已满");
        return;
      }

      setSigningUp(trackId);

      // Simulate network delay
      setTimeout(() => {
        setTracks((prev) =>
          prev.map((t) =>
            t.id === trackId
              ? {
                  ...t,
                  signups: t.signups + 1,
                  members: [
                    ...t.members,
                    {
                      name: MOCK_USER.name,
                      isDirector: !!isDirector,
                    },
                  ],
                }
              : t
          )
        );
        setMyTrack(trackId);
        setSigningUp(null);
        toast.success(
          isDirector
            ? "报名成功！你将担任本组导演 🎬"
            : "报名成功！欢迎入组 🎉"
        );
      }, 600);
    },
    [myTrack, tracks]
  );

  const handleCancel = useCallback(() => {
    if (!myTrack) return;

    setTracks((prev) =>
      prev.map((t) =>
        t.id === myTrack
          ? {
              ...t,
              signups: t.signups - 1,
              members: t.members.filter((m) => m.name !== MOCK_USER.name),
            }
          : t
      )
    );
    setMyTrack(null);
    toast.success("已退出");
  }, [myTrack]);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="text-center mb-9">
        <h2 className="font-sans text-4xl font-bold m-0 mb-3 leading-tight tracking-tight">
          影视飓风 <span className="text-[#ED9B2C]">48h 短片挑战</span>
        </h2>
        <div className="mt-4 inline-flex px-3.5 py-1.5 bg-red-500/10 rounded-full text-red-500 text-xs font-bold">
          报名截止：{DEADLINE_LABEL}
        </div>
        {isExpired && (
          <p className="mt-3 text-sm font-bold text-red-500 animate-pulse">
            ⏰ 报名已截止
          </p>
        )}

        {myTrack && (
          <p className="mt-4 text-center text-sm font-semibold text-[#ED9B2C]/80">
            欢迎，
            <span className="text-[#ED9B2C] underline decoration-2 underline-offset-4">
              挑战者
            </span>{" "}
            ✨
          </p>
        )}
      </div>

      {/* Track Cards */}
      <div
        id="track-cards"
        className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      >
        {tracks.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            isSignedUp={myTrack === track.id}
            isUserDirector={
              myTrack === track.id &&
              !!track.members.find(
                (m) => m.name === MOCK_USER.name && m.isDirector
              )
            }
            otherSigned={!!myTrack && myTrack !== track.id}
            isExpired={isExpired}
            isLoading={signingUp === track.id}
            onSignUp={handleSignUp}
            onCancel={handleCancel}
          />
        ))}
      </div>
    </div>
  );
};
