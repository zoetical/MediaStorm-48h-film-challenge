import { Calendar, Rocket, Film, Mic, Zap, Sparkles, Clock, Users, Camera } from "lucide-react";
import { EVENT_SUBTITLE, DEADLINE_LABEL } from "@/config/session";

export const RulesApp = () => {
  return (
    <div className="p-4 px-5 text-sm leading-[1.8] text-gray-700 font-sans">
      <h1 className="text-[28px] font-extrabold mb-2 text-gray-900 tracking-tight leading-tight">
        48h Film Challenge<br />
        <span className="text-[#ED9B2C]">{EVENT_SUBTITLE}</span>
      </h1>

      {/* 一句话说明 */}
      <p className="text-[15px] leading-relaxed text-gray-600 mb-6">
        全公司打散重组，<strong>48 小时内从零拍出一支短片</strong>。
        不按日常分工、不比器材——摄影师可以写剧本，后期可以扛机器，唯一的规则是<strong>玩得开心</strong>。
      </p>

      {/* 时间承诺 */}
      <div className="bg-[#FFFBF2] border border-amber-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-[#ED9B2C]" />
          <span className="text-sm font-bold text-gray-900">时间承诺</span>
        </div>
        <div className="grid grid-cols-2 gap-3 text-[13px] text-gray-600">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-[#ED9B2C]">48</span>
            <span>小时极限创作</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-[#ED9B2C]">6</span>
            <span>人一组</span>
          </div>
        </div>
        <p className="text-[11px] text-gray-400 mt-2 mb-0">
          周五晚集合 → 周日下午放映，中间不回家
        </p>
      </div>

      {/* 消除顾虑 */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
        <div className="flex flex-col gap-2 text-[13px] text-gray-600">
          <div className="flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 shrink-0 mt-1 text-[#ED9B2C]" />
            <span><strong>打破分工</strong> — 摄影、剪辑、编导、后期全部打散重组，体验不同岗位</span>
          </div>
          <div className="flex items-start gap-2">
            <Zap className="w-3.5 h-3.5 shrink-0 mt-1 text-[#ED9B2C]" />
            <span><strong>不比器材</strong> — 每组统一发放一台相机 + 一支定焦，公平竞争</span>
          </div>
          <div className="flex items-start gap-2">
            <Rocket className="w-3.5 h-3.5 shrink-0 mt-1 text-[#ED9B2C]" />
            <span><strong>有奖有趣</strong> — 最佳影片、最佳创意、最佳翻车奖（认真的）</span>
          </div>
          <div className="flex items-start gap-2">
            <Users className="w-3.5 h-3.5 shrink-0 mt-1 text-[#ED9B2C]" />
            <span><strong>导演轮值</strong> — 每组选一位导演统筹全局，报名时即可申请</span>
          </div>
        </div>
      </div>

      {/* Go to Signup Button */}
      <div className="mb-8 text-center">
        <button
          className="bg-[#FDE68A] text-black border-2 border-[#451a03] px-8 py-3 text-lg font-extrabold rounded-lg cursor-pointer shadow-[0_4px_0_#451a03] transition-all duration-100 tracking-wider hover:translate-y-[2px] hover:shadow-[0_2px_0_#451a03] active:translate-y-[4px] active:shadow-none"
          onClick={(e) => {
            e.stopPropagation();
            setTimeout(() => {
              window.dispatchEvent(
                new CustomEvent("open-window", { detail: "signup" })
              );
            }, 0);
          }}
        >
          选赛道报名
        </button>
      </div>

      {/* Timeline */}
      <h2 className="text-lg font-bold mb-4 text-gray-900 flex items-center gap-2">
        <Calendar className="w-5 h-5" />
        关键时间表
      </h2>
      <div className="pl-3 mb-8 border-l-2 border-gray-200 space-y-4">
        <div className="flex items-start gap-2">
          <span className="font-semibold text-gray-900 min-w-[120px]">📋 报名截止</span>
          <span className="text-gray-500">{DEADLINE_LABEL}（周四）</span>
        </div>

        <div>
          <div className="flex items-start gap-2">
            <span className="font-semibold text-gray-900 min-w-[120px] flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" /> 周五 19:00
            </span>
            <span className="text-gray-500">B2 放映厅集合，抽取创作命题，领设备</span>
          </div>
        </div>

        <div>
          <div className="flex items-start gap-2">
            <span className="font-semibold text-gray-900 min-w-[120px] flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5" /> 周六全天
            </span>
            <span className="text-gray-500">自由创作时间（公司全区域开放）</span>
          </div>
        </div>

        <div>
          <div className="flex items-start gap-2 mb-1">
            <span className="font-semibold text-gray-900 min-w-[120px] flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5" /> 周日 15:00
            </span>
            <div className="text-gray-500">
              <div>作品提交截止</div>
              <div className="font-semibold text-[#ED9B2C]">周日 17:00 — 🎉 放映会 + 颁奖</div>
            </div>
          </div>
        </div>
      </div>

      {/* 奖项说明 */}
      <div className="bg-[#FFFBF2] border border-amber-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-bold text-gray-900">🏆 奖项设置</span>
        </div>
        <div className="flex flex-col gap-1.5 text-[13px] text-gray-600">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#ED9B2C] min-w-[80px]">最佳影片</span>
            <span>全公司投票选出，获奖组每人 3 天带薪假</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#ED9B2C] min-w-[80px]">最佳创意</span>
            <span>由 Tim 和导演组评选，获得下一期节目选题优先权</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#ED9B2C] min-w-[80px]">最佳翻车</span>
            <span>花絮最搞笑的一组，奖品是一箱精酿</span>
          </div>
        </div>
      </div>
    </div>
  );
};
