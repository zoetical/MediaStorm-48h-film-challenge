// ============================================================
// 前端配置 — 48 小时短片挑战赛
// ============================================================

export const EVENT_NAME = "48h Film Challenge";
export const EVENT_SUBTITLE = "2026 夏季·第三届";
export const SIGNUP_DEADLINE = new Date("2026-07-10T23:59:59+08:00");
export const DEADLINE_LABEL = "7 月 10 日";
export const MAX_PER_TRACK = 6;

export interface TrackMember {
  name: string;
  avatar?: string;
  isDirector?: boolean;
}

export interface TrackConfig {
  id: string;
  title: string;
  description: string;
  constraint: string;
  details: string[];
  maxSignups: number;
  mockMembers: TrackMember[];
}

export const TRACKS: TrackConfig[] = [
  {
    id: "1",
    title: "一镜到底",
    description:
      "全片必须用一个连续长镜头完成，不允许剪辑切换。考验团队的场面调度、走位设计和即兴应变能力。",
    constraint: "限制：零剪辑，一镜完成",
    details: [
      "全片 3-8 分钟，单镜头不间断拍摄",
      "允许隐藏剪辑点（如遮挡转场）最多 1 处",
      "必须包含至少 2 个场景空间的转换",
    ],
    maxSignups: MAX_PER_TRACK,
    mockMembers: [
      { name: "李明轩", isDirector: true },
      { name: "张艺凡" },
      { name: "王子墨" },
      { name: "陈思语" },
    ],
  },
  {
    id: "2",
    title: "反转广告",
    description:
      "拍一支 60 秒以内的广告短片，但结尾必须有出人意料的反转。创意比制作更重要，脑洞越大越好。",
    constraint: "限制：60 秒内，必须有反转",
    details: [
      "时长严格 ≤ 60 秒（含片头片尾）",
      "必须为一个虚构品牌/产品拍摄",
      "结尾反转需让观众产生「没想到」的感觉",
    ],
    maxSignups: MAX_PER_TRACK,
    mockMembers: [
      { name: "赵雨萱", isDirector: true },
      { name: "刘星辰" },
    ],
  },
  {
    id: "3",
    title: "无台词叙事",
    description:
      "不能有任何对白和旁白，纯靠画面构图、运镜、音效和配乐讲述一个完整的故事。回归影像本质。",
    constraint: "限制：零对白，纯视听叙事",
    details: [
      "全片不得出现任何人声对白或旁白",
      "可使用环境音、音效、配乐",
      "字幕仅限片名和制作人员表",
    ],
    maxSignups: MAX_PER_TRACK,
    mockMembers: [
      { name: "周逸飞", isDirector: true },
      { name: "吴佳怡" },
      { name: "孙浩然" },
      { name: "林小溪" },
      { name: "黄子轩" },
    ],
  },
];

export const NEXT_STEPS = [
  "加入你的赛道频道，认识队友",
  "周五晚 7 点准时到 B2 放映厅集合",
  "和队友讨论创意方向，分配角色",
  "48 小时后，带着你的作品来放映会！",
];
