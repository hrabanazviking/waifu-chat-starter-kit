# Waifu Chat Starter Kit
<p align="center">
  <a href="https://youtu.be/oA0VJg1MK1w">
    <img src="https://img.shields.io/badge/▶%20Watch%20Tutorial-YouTube-red?style=for-the-badge&logo=youtube" />
  </a>
</p>

<p align="center">
  <a href="https://zeroweight.ai">
    <img src="https://img.shields.io/badge/▶%20Watch%20Tutorial-YouTube-red?style=for-the-badge&logo=youtube" />
  </a>
  <img src="https://img.shields.io/badge/ZeroWeight-AI-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Vite-Fast-purple?style=for-the-badge&logo=vite" />
  <img src="https://img.shields.io/badge/LiveKit-Realtime-green?style=for-the-badge" />
</p>

Tutorial Video: [Create Your Own AI Waifu in 5 Minutes | ZeroWeight AI](https://youtu.be/oA0VJg1MK1w)

A React + Vite starter for building an anime-style AI avatar chat experience with the ZeroWeight avatar SDK and LiveKit.

This repo ships with two example experiences:

- `BasicMode`: a minimal embedded avatar session using `LiveKitAvatarSession`
- `AdvancedMode`: a custom UI with session controls, timer, mic toggle, volume toggle, and action triggers

## What this project includes

- React 19 + TypeScript + Vite
- ZeroWeight avatar session hooks and components via `@zeroweight/react`
- LiveKit room integration for the advanced mode
- A styled full-screen UI with a mode switcher so you can compare simple and custom integrations

## Prerequisites

Before running the app, make sure you have:

- Node.js 20+ recommended
- npm
- A ZeroWeight avatar ID
- A ZeroWeight API key
- Access to the avatar actions used in advanced mode: `embarrassed`, `dance`, and `wave_hand`

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Add your avatar credentials in both example modes:

- Replace `avatar-id` and `your-api-key` in [src/modes/BasicMode.tsx](/Users/minhanh29/Desktop/Workspace/Personal/waifu-chat-starter-kit/src/modes/BasicMode.tsx)
- Replace `avatar-id` and `your-api-key` in [src/modes/AdvancedMode.tsx](/Users/minhanh29/Desktop/Workspace/Personal/waifu-chat-starter-kit/src/modes/AdvancedMode.tsx)

Current hardcoded spots:

```tsx
avatarId: "avatar-id"
apiKey: "your-api-key"
```

and:

```tsx
avatarId="avatar-id"
apiKey="your-api-key"
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL printed by Vite, usually `http://localhost:3000`.

## How it works

### Basic mode

[src/modes/BasicMode.tsx](/Users/minhanh29/Desktop/Workspace/Personal/waifu-chat-starter-kit/src/modes/BasicMode.tsx) renders the prebuilt `LiveKitAvatarSession` component with a small amount of configuration:

- `sessionDuration={120}` gives each session a 2-minute limit
- `inactivityTimeout={30000}` ends idle sessions after 30 seconds
- `showBorder={false}` lets the starter kit styling control the look

This is the fastest path if you want to get an avatar on screen with minimal custom logic.

### Advanced mode

[src/modes/AdvancedMode.tsx](/Users/minhanh29/Desktop/Workspace/Personal/waifu-chat-starter-kit/src/modes/AdvancedMode.tsx) uses `useAvatarSession()` to build a more custom experience:

- Connect and disconnect controls
- Mic mute toggle
- Volume toggle
- Session countdown timer
- Loading and connection state UI
- Clickable avatar canvas that randomly triggers `embarrassed`, `dance`, or `wave_hand`

This mode is the better starting point if you want to customize layout, controls, or avatar interactions.

## Available scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Project structure

```text
src/
  App.tsx                 # mode switcher between basic and advanced demos
  main.tsx                # React entry point
  index.css               # global styling
  modes/
    BasicMode.tsx         # minimal ZeroWeight avatar session
    AdvancedMode.tsx      # custom avatar experience with LiveKit
    AdvancedMode.css      # advanced mode styling
public/
  favicon.svg
```

## References

- ZeroWeight security docs: https://docs.zeroweight.ai/security
- `@zeroweight/react` package: https://www.npmjs.com/package/@zeroweight/react
- `@zeroweight/renderer` package: https://www.npmjs.com/package/@zeroweight/renderer

