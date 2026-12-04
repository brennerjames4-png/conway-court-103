# Conway Court · Unit 103 · 3D walkthrough

A single-page 3D walkthrough of Unit 103, Conway Court, 42 Victoria Road, Bantry Bay, Cape Town. It's built with three.js r128 (loaded from cdnjs), with no build tools and no dependencies.

Open `index.html` in a browser, or serve the folder with GitHub Pages.

## What's in it

- **Modes:** overview (cut-away from above), walk (first person) and follow (third person with an animated figure).
- **Go to room:** jumps to any room, plus three outside viewpoints: Seacliff Rd & Beach Rd across the bay, Victoria Rd (the road front) and up from the rocks.
- **Sun & time:** the real sun for Bantry Bay by hour and month, with night lighting.
- **Furnished / Empty:** switches the loose furniture on and off.

## Sources

- **Walls and openings:** from the NCK alterations plan (26 July 2024, drawing 2024/Brenner-101/G).
- **Kitchen, bar wall and bedroom wardrobes:** from the designer renders (2024 and Feb 2026).
- **Patio, shutters, frameless doors, awning, floors and bay chair:** from photos of the flat as built (2026).
- **Building, Nautilus block, Bantry Bay cove and neighbours:** from satellite and Street View imagery (Sep 2026). These are approximate.

## Editing

`index.html` is generated. Edit the files in `src/` and rebuild:

```
python3 src/asm.py
```

| File | What it holds |
| --- | --- |
| `src/head.html` | Page shell, UI and help text |
| `src/engine.js` | Textures, materials, and the wall, door and furniture builders |
| `src/layout.js` | The flat itself (plan px, 1 px = 16.07 mm), furniture, the building and the surroundings |
| `src/tail.js` | Sun, camera modes, controls and viewpoints |
