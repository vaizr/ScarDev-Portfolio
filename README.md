# ScarDev — Crafting Digital Worlds

An original personal portfolio for ScarDev, a Minecraft Server Developer and Discord Developer.

## Stack
- React 18 + TypeScript + Vite
- Three.js + React Three Fiber + Drei
- CSS animations and responsive layouts
- React Icons

## Run locally
```bash
npm install
npm run dev
```

## Checks
```bash
npm run lint
npm run build
```

## Contact configuration
All contact links use the centralized `DISCORD_URL` constant in `src/App.tsx`. Update that single value if the profile URL changes.

## 3D scene
The hero world is generated from original procedural voxel geometry in `src/App.tsx`. It does not reuse the reference repository's proprietary character, models, textures, or visual assets.

## Notes
- WebGL is used for the hero scene. The rest of the portfolio remains accessible if WebGL is unavailable.
- Mobile uses a lighter canvas pixel ratio and a responsive hero composition.
- Reduced-motion preferences are respected for smooth scrolling and CSS animations.
- No GSAP Club trial plugins are used.
