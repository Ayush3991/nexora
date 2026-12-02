# NEXORA — hero 3D asset ("digital showroom")

```
blender/
  nexora-hero.blend              ← generated source scene (open & edit in Blender)
  scripts/build_nexora_hero.py   ← procedural build + export script
  exports/nexora-hero.glb        ← latest export
public/models/nexora-hero.glb    ← the file the website loads
```

## Regenerate

From the project root:

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
  -P blender/scripts/build_nexora_hero.py
```

The script rebuilds the scene, saves `nexora-hero.blend`, exports the GLB and copies it to `public/models/`.

## What's in the scene

The hero is a small showroom of the products NEXORA builds. Every device has a real screen. The website
paints live UI onto those screens (`src/3d/screens/`), so visitors see actual examples, not grey blocks.

| Group (`Grp_*`) | Shows | Screen material |
| --- | --- | --- |
| `Grp_Laptop` | Website concepts (restaurant, business, event) that auto-scroll and cross-fade. Click to switch. | `NX_Screen_Laptop` |
| `Grp_Phone` | Restaurant digital menu with a sticky cart bar | `NX_Screen_Phone` |
| `Grp_Tablet` | Live business dashboard (hidden on mobile) | `NX_Screen_Tablet` |
| `Grp_Tent` | QR table stand: scan to order, plus a review prompt | `NX_Screen_Tent` |
| `Grp_Chat` | WhatsApp ordering conversation (hidden on mobile) | `NX_Screen_Chat` |
| `Grp_Toast` | Rotating notifications: bookings, orders, enquiries | `NX_Screen_Toast` |
| `Grp_Nodes`, `Grp_Ring` | Connection network and forward-motion orbit (background) | — |

## Rules for a replacement asset

- Units: metres. The scene fits roughly inside x −3.5…3.5, y −2.2…2.2. Y-up on export.
- Name top-level animated groups `Grp_<Name>`.
- Name brand materials `NX_Metal`, `NX_Surface`, `NX_Bezel`, `NX_Keys`, `NX_UI`, `NX_Paper`, `NX_Line`,
  `NX_Glass` and `NX_Accent`. The site re-skins them using `src/3d/heroConfig.js`.
- Name screen materials `NX_Screen_<Name>`. Each screen needs one quad with 0–1 UVs, where UV (0,0) is the
  bottom-left in Blender; the glTF export flips it to top-left.
- Don't include cameras or lights. Lighting lives in `src/3d/HeroCanvas.jsx`.
- Budget: under 60k triangles and under 500 KB, with no textures. Screen content is generated in the browser.
  At this size Draco isn't worth it. For heavier assets, export with Draco and serve the decoder from
  `three/examples/jsm/libs/draco/gltf/`.

## Website integration

- `src/3d/heroConfig.js`: model URL, groups hidden on mobile, hover targets, float timings, palette
- `src/3d/HeroModel.jsx`: loads the GLB, re-skins materials, attaches screens, handles animation, hover
  and click, and adds a contact shadow
- `src/3d/screens/`: canvas-drawn website and app UIs, plus the scroll/crossfade screen shader
- `src/3d/HeroCanvas.jsx`: lazy-loaded canvas, lights and a local environment; pauses when off-screen
- `src/3d/HeroFallback.jsx`: CSS composition shown while loading, without WebGL, with data-saver on, or
  if the GLB fails to load
