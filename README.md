# Blender Studio Academy (Mini Training Site)

An interactive 8-module Blender 4.x training portal featuring embedded tutorial videos, a live 3D Viewport hotkey simulator, a Principled BSDF shader & animation timeline sandbox, and a searchable shortcut cheat sheet.

## Quick Start (Recommended for Video Embeds)

YouTube blocks embedded `<iframe>` players when opened directly from `file://` due to missing HTTP referrer headers. Run the included local server so all embedded videos play smoothly:

- **Windows:** Double-click `start-server.bat` (or run `.\start-server.ps1` in PowerShell).
- **Manual:** Run `python -m http.server 8420` inside this folder and open `http://localhost:8420`.

## What's Inside

- **8 Structured Modules (`data/curriculum.js`):** UI & Navigation, Object Mode & Transforms, Mesh Modeling & Modifiers, Sculpting, Shading & UVs, Geometry Nodes, Lighting & Rendering (AgX / Cycles), Animation & Compositing.
- **23 Verified Embedded Videos:** Curated from Blender Guru's Blender 4.0 series and the Blender Foundation's official Blender Fundamentals playlist, plus direct "Watch on YouTube" links.
- **Interactive 3D Viewport Lab (`js/viewport-lab.js`):** Practice orbiting, panning, zooming, `G` (Grab), `R` (Rotate), `S` (Scale) with `X/Y/Z` axis locks, `Tab` Edit Mode, `E` Extrude preview, and `Z` Shading modes.
- **Principled BSDF & Timeline Lab (`js/shader-lab.js`):** Real-time material shader preview (`Base Color`, `Metallic`, `Roughness`, `Coat`, `Key Light`, `Rim Light`) + Keyframe `Bezier` vs `Linear` timeline scrubber.
- **Hotkey Cheat Sheet & Flash Drill (`data/shortcuts.js`):** Filterable shortcut reference and interactive muscle-memory quiz.
