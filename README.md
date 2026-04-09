# MediaStorm 48h Film Challenge

影视飓风内部 48 小时短片创作挑战赛 — 报名系统 Demo

**Live Demo → [48h-film-challenge.vercel.app](https://48h-film-challenge.vercel.app)**

![screenshot](https://img.shields.io/badge/status-live-brightgreen)

## Overview

A macOS-desktop-style signup system designed for MediaStorm's internal 48-hour short film challenge. Team members pick one of three creative tracks, each with a unique filmmaking constraint:

| Track | Constraint |
|-------|-----------|
| 一镜到底 | Full film in a single continuous take — zero cuts |
| 反转广告 | 60-second ad with a mandatory plot twist ending |
| 无台词叙事 | No dialogue allowed — pure visual storytelling |

## Features

- **macOS Desktop Metaphor** — Menubar, draggable-feel windows, Dock, desktop icons
- **Interactive Signup** — Pick a track, join with loading animation & toast feedback
- **Director Role** — Apply to lead your team with a highlighted avatar
- **Mutual Exclusion** — Can only join one track; others show as disabled
- **Progress & Breathing Animation** — Real-time capacity bar, cards glow when nearly full
- **Fully Frontend** — All data is local mock, zero backend dependency

## Tech Stack

React · TypeScript · Vite · Tailwind CSS · Lucide Icons · Sonner

## Getting Started

```bash
npm install
npm run dev
```

## Design

All UI/UX design by [Min](https://github.com/zoetical).

## License

MIT
