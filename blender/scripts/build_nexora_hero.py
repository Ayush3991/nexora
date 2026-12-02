"""
NEXORA — hero 3D asset generator ("digital showroom").

Builds a small showroom of the products NEXORA ships — a laptop showing
websites, a phone with a digital menu, a tablet dashboard, a QR table stand,
a WhatsApp chat card and a booking notification — then saves
blender/nexora-hero.blend and exports an optimized GLB to
blender/exports/nexora-hero.glb (copied to public/models/).

Run from the project root:

  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
      -P blender/scripts/build_nexora_hero.py

Conventions the website relies on (see src/3d/heroConfig.js):
  * Top-level empties are named  Grp_<Name>  and animate as floating units.
  * Materials are named  NX_<Role>  and are re-skinned in the browser.
  * Screen surfaces use materials  NX_Screen_<Name>  and have 0–1 UVs
    (top-left origin after glTF export). The browser paints live UI onto them.
  * Geometry is authored in "web space" (x right, y up, z toward camera).
"""

import math
import os
import shutil

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
BLEND_PATH = os.path.join(ROOT, "blender", "nexora-hero.blend")
EXPORT_PATH = os.path.join(ROOT, "blender", "exports", "nexora-hero.glb")
PUBLIC_PATH = os.path.join(ROOT, "public", "models", "nexora-hero.glb")

# web (x, y, z) -> blender (x, -z, y)
WEB2BL = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))


def W(x, y, z):
    return Vector((x, -z, y))


def T(x=0.0, y=0.0, z=0.0):
    return Matrix.Translation((x, y, z))


def RX(a):
    return Matrix.Rotation(a, 4, "X")


FLAT = RX(-math.pi / 2)  # XY-plane part -> lying in XZ plane, thickness along +Y

# --------------------------------------------------------------------------
# Scene + materials
# --------------------------------------------------------------------------

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
coll = scene.collection


def make_material(name, color, rough=0.5, metal=0.0, emission=None, strength=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    if hasattr(m, "use_nodes") and not m.use_nodes:
        m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")

    def set_input(key, value):
        if bsdf and key in bsdf.inputs:
            bsdf.inputs[key].default_value = value

    set_input("Base Color", (*color, 1.0))
    set_input("Roughness", rough)
    set_input("Metallic", metal)
    set_input("Alpha", alpha)
    if emission:
        set_input("Emission Color", (*emission, 1.0))
        set_input("Emission Strength", strength)
    m.diffuse_color = (*color, alpha)
    return m


MAT = {
    "metal": make_material("NX_Metal", (0.62, 0.64, 0.67), rough=0.32, metal=1.0),
    "surface": make_material("NX_Surface", (0.020, 0.022, 0.026), rough=0.35, metal=0.4),
    "bezel": make_material("NX_Bezel", (0.004, 0.004, 0.005), rough=0.15),
    "keys": make_material("NX_Keys", (0.03, 0.032, 0.036), rough=0.6),
    "ui": make_material("NX_UI", (0.30, 0.31, 0.33), rough=0.6),
    "paper": make_material("NX_Paper", (0.78, 0.76, 0.72), rough=0.55),
    "line": make_material("NX_Line", (0.22, 0.23, 0.25), rough=0.5),
    "glass": make_material("NX_Glass", (0.6, 0.65, 0.7), rough=0.1, alpha=0.18),
    "accent": make_material(
        "NX_Accent", (1.0, 0.25, 0.10), rough=0.35, emission=(1.0, 0.25, 0.10), strength=2.0
    ),
}
for screen in ("Laptop", "Phone", "Tablet", "Chat", "Toast", "Tent"):
    MAT[f"screen_{screen.lower()}"] = make_material(
        f"NX_Screen_{screen}", (0.05, 0.055, 0.06), rough=0.2,
        emission=(0.05, 0.055, 0.06), strength=1.0,
    )

# --------------------------------------------------------------------------
# Geometry helpers (all in web space, group-local)
# --------------------------------------------------------------------------


def rrect_points(w, h, r, seg=6):
    r = max(0.0, min(r, w / 2 - 1e-4, h / 2 - 1e-4))
    if r == 0:
        return [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]
    pts = []
    corners = [
        (w / 2 - r, -h / 2 + r, -90),
        (w / 2 - r, h / 2 - r, 0),
        (-w / 2 + r, h / 2 - r, 90),
        (-w / 2 + r, -h / 2 + r, 180),
    ]
    for cx, cy, start in corners:
        for i in range(seg + 1):
            a = math.radians(start + 90 * i / seg)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def _apply(bm, verts, pre):
    if pre is not None:
        bmesh.ops.transform(bm, matrix=pre, verts=verts)


def add_rrect(bm, w, h, d, r, loc=(0, 0, 0), seg=6, pre=None):
    """Rounded slab in the XY plane (thickness along Z), optionally pre-transformed."""
    lx, ly, lz = loc
    before = set(bm.verts)
    verts = [bm.verts.new((x + lx, y + ly, lz - d / 2)) for x, y in rrect_points(w, h, r, seg)]
    face = bm.faces.new(verts)
    ret = bmesh.ops.extrude_face_region(bm, geom=[face], use_keep_orig=True)
    new_verts = [g for g in ret["geom"] if isinstance(g, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, vec=(0, 0, d), verts=new_verts)
    _apply(bm, [v for v in bm.verts if v not in before], pre)


def add_box(bm, size, loc, pre=None):
    ret = bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=ret["verts"])
    bmesh.ops.translate(bm, vec=loc, verts=ret["verts"])
    _apply(bm, ret["verts"], pre)


def add_disc(bm, r, depth, loc, seg=28, pre=None):
    ret = bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=r, depth=depth
    )
    bmesh.ops.translate(bm, vec=loc, verts=ret["verts"])
    _apply(bm, ret["verts"], pre)


def add_sphere(bm, r, loc, subd=2):
    ret = bmesh.ops.create_icosphere(bm, subdivisions=subd, radius=r)
    bmesh.ops.translate(bm, vec=loc, verts=ret["verts"])


def add_rod(bm, a, b, r, seg=8, caps=False):
    a, b = Vector(a), Vector(b)
    direction = b - a
    ret = bmesh.ops.create_cone(
        bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=r, radius2=r,
        depth=direction.length,
    )
    rot = Vector((0, 0, 1)).rotation_difference(direction.normalized()).to_matrix()
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=rot, verts=ret["verts"])
    bmesh.ops.translate(bm, vec=(a + b) / 2, verts=ret["verts"])


def add_torus(bm, R, r, seg_major=160, seg_minor=6):
    """Torus lying in the web XZ plane (normal = web +Y)."""
    rings = []
    for i in range(seg_major):
        u = 2 * math.pi * i / seg_major
        ring = []
        for j in range(seg_minor):
            v = 2 * math.pi * j / seg_minor
            ring.append(bm.verts.new((
                (R + r * math.cos(v)) * math.cos(u),
                r * math.sin(v),
                (R + r * math.cos(v)) * math.sin(u),
            )))
        rings.append(ring)
    for i in range(seg_major):
        for j in range(seg_minor):
            bm.faces.new((
                rings[i][j], rings[(i + 1) % seg_major][j],
                rings[(i + 1) % seg_major][(j + 1) % seg_minor], rings[i][(j + 1) % seg_minor],
            ))


def add_screen(bm, w, h, loc, pre=None):
    """Single UV-mapped quad facing +Z. UV (0,0) bottom-left in Blender = top-left in glTF."""
    uv = bm.loops.layers.uv.verify()
    lx, ly, lz = loc
    corners = ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))
    verts = [bm.verts.new((lx + x, ly + y, lz)) for x, y in corners]
    face = bm.faces.new(verts)
    for loop, coords in zip(face.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
        loop[uv].uv = coords
    _apply(bm, verts, pre)


class Group:
    def __init__(self, name, loc, tilt=(0, 0, 0)):
        self.name = name
        self.tilt = tilt
        self.empty = bpy.data.objects.new(f"Grp_{name}", None)
        self.empty.empty_display_size = 0.25
        self.empty.location = W(*loc)
        coll.objects.link(self.empty)

    def part(self, suffix, mat_key, build, smooth=False, recalc=True):
        bm = bmesh.new()
        build(bm)
        tilt = Euler(self.tilt, "XYZ").to_matrix().to_4x4()
        bmesh.ops.transform(bm, matrix=WEB2BL @ tilt, verts=bm.verts)
        if recalc:
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        mesh = bpy.data.meshes.new(f"{self.name}_{suffix}")
        bm.to_mesh(mesh)
        bm.free()
        if smooth:
            for poly in mesh.polygons:
                poly.use_smooth = True
        mesh.materials.append(MAT[mat_key])
        obj = bpy.data.objects.new(f"{self.name}_{suffix}", mesh)
        coll.objects.link(obj)
        obj.parent = self.empty
        return obj

    def screen(self, name, w, h, loc, pre=None):
        return self.part(
            "Screen", f"screen_{name.lower()}", lambda bm: add_screen(bm, w, h, loc, pre), recalc=False
        )


# --------------------------------------------------------------------------
# 1. Laptop — websites (screen cycles through site concepts in the browser)
# --------------------------------------------------------------------------

laptop = Group("Laptop", (0.0, -0.75, 0.0), tilt=(0.3, -0.32, 0.0))
BASE_W, BASE_D, BASE_T = 3.0, 2.0, 0.08
HINGE = T(0, BASE_T, -BASE_D / 2 + 0.03) @ RX(-0.42)  # lid opened ~114°


def _laptop_body(bm):
    add_rrect(bm, BASE_W, BASE_D, BASE_T, 0.12, seg=8, pre=T(0, BASE_T / 2, 0) @ FLAT)
    # lid shell (standing on the hinge, rotated open)
    add_rrect(bm, BASE_W, 1.95, 0.05, 0.12, (0, 0.975, -0.03), seg=8, pre=HINGE)


def _laptop_dark(bm):
    # keyboard well, trackpad, hinge barrel
    add_rrect(bm, 2.72, 1.02, 0.004, 0.05, pre=T(0, BASE_T + 0.002, -0.33) @ FLAT)
    add_rrect(bm, 1.0, 0.6, 0.004, 0.05, pre=T(0, BASE_T + 0.002, 0.5) @ FLAT)


def _laptop_keys(bm):
    cols, rows, pitch = 14, 5, 0.19
    for r in range(rows):
        for c in range(cols):
            x = (c - (cols - 1) / 2) * pitch
            z = -0.72 + r * 0.19
            if r == rows - 1 and 4 <= c <= 9:
                if c == 4:  # spacebar
                    add_box(bm, (pitch * 6 - 0.03, 0.02, 0.15), (x + pitch * 2.5, BASE_T + 0.012, z))
                continue
            add_box(bm, (0.16, 0.02, 0.15), (x, BASE_T + 0.012, z))


def _laptop_bezel(bm):
    add_rrect(bm, 2.9, 1.86, 0.004, 0.08, (0, 0.975, 0.0), seg=6, pre=HINGE)
    add_rod(bm, (-1.3, BASE_T, -BASE_D / 2 + 0.03), (1.3, BASE_T, -BASE_D / 2 + 0.03), 0.035, caps=True)


laptop.part("Body", "metal", _laptop_body)
laptop.part("Dark", "bezel", _laptop_dark)
laptop.part("Keys", "keys", _laptop_keys)
laptop.part("Bezel", "bezel", _laptop_bezel)
laptop.screen("Laptop", 2.74, 1.712, (0, 1.0, 0.004), pre=HINGE)
laptop.part("Cam", "line", lambda bm: add_disc(bm, 0.018, 0.006, (0, 1.9, 0.004), seg=12, pre=HINGE))

# --------------------------------------------------------------------------
# 2. Phone — restaurant digital menu
# --------------------------------------------------------------------------

phone = Group("Phone", (2.05, -0.55, 1.05), tilt=(0.05, -0.5, 0.05))
phone.part("Body", "surface", lambda bm: add_rrect(bm, 0.98, 2.0, 0.09, 0.16, seg=10))
phone.part("Bezel", "bezel", lambda bm: add_rrect(bm, 0.93, 1.95, 0.004, 0.135, (0, 0, 0.046), seg=10))
phone.screen("Phone", 0.87, 1.88, (0, 0, 0.0485))


def _phone_details(bm):
    add_rrect(bm, 0.22, 0.06, 0.003, 0.03, (0, 0.87, 0.05), seg=4)  # dynamic island
    add_box(bm, (0.02, 0.22, 0.04), (0.495, 0.45, 0))  # side buttons
    add_box(bm, (0.02, 0.14, 0.04), (-0.495, 0.55, 0))
    add_box(bm, (0.02, 0.14, 0.04), (-0.495, 0.35, 0))


phone.part("Details", "bezel", _phone_details)

# --------------------------------------------------------------------------
# 3. Tablet — business dashboard
# --------------------------------------------------------------------------

tablet = Group("Tablet", (-2.3, 0.85, -1.5), tilt=(0.06, 0.42, 0.02))
tablet.part("Body", "surface", lambda bm: add_rrect(bm, 2.3, 1.62, 0.07, 0.13, seg=8))
tablet.part("Bezel", "bezel", lambda bm: add_rrect(bm, 2.24, 1.56, 0.004, 0.11, (0, 0, 0.036), seg=8))
tablet.screen("Tablet", 2.12, 1.44, (0, 0, 0.0385))

# --------------------------------------------------------------------------
# 4. QR table stand — scan to order
# --------------------------------------------------------------------------

tent = Group("Tent", (-1.9, -1.75, 1.0), tilt=(0.12, 0.55, 0.0))
TENT_TILT = T(0, 0.07, 0.04) @ RX(-0.22)
tent.part("Base", "surface", lambda bm: add_rrect(bm, 1.0, 0.5, 0.07, 0.08, pre=T(0, 0.035, 0) @ FLAT))
tent.part("Plate", "glass", lambda bm: add_rrect(bm, 0.94, 1.28, 0.03, 0.06, (0, 0.64, 0), pre=TENT_TILT))
tent.part("Card", "paper", lambda bm: add_rrect(bm, 0.88, 1.2, 0.01, 0.04, (0, 0.64, 0.02), pre=TENT_TILT))
tent.screen("Tent", 0.84, 1.16, (0, 0.64, 0.0255), pre=TENT_TILT)

# --------------------------------------------------------------------------
# 5. WhatsApp chat card + booking toast
# --------------------------------------------------------------------------

chat = Group("Chat", (2.5, 1.45, 0.0), tilt=(0.0, -0.35, 0.02))
chat.part("Body", "surface", lambda bm: add_rrect(bm, 1.4, 1.02, 0.05, 0.1, seg=8))
chat.screen("Chat", 1.3, 0.92, (0, 0, 0.026))

toast = Group("Toast", (-0.35, 1.85, 0.7), tilt=(0.08, 0.15, 0.0))
toast.part("Body", "surface", lambda bm: add_rrect(bm, 1.56, 0.38, 0.05, 0.19, seg=10))
toast.screen("Toast", 1.46, 0.292, (0, 0, 0.026))

# --------------------------------------------------------------------------
# 6. Connection network + orbit ring (forward motion)
# --------------------------------------------------------------------------

nodes = Group("Nodes", (0.4, 0.3, -2.6))
NODE_POS = [
    (-2.6, 1.2, 0.2), (-1.2, 1.9, -0.4), (0.6, 1.5, 0.3), (2.4, 1.9, -0.2),
    (3.2, 0.3, 0.4), (-3.0, -0.6, -0.3), (1.6, -1.6, -0.5), (-0.6, -1.9, 0.1),
]
EDGES = [(0, 1), (1, 2), (2, 3), (3, 4), (0, 5), (4, 6), (6, 7), (7, 5), (2, 6)]
ACCENT_NODES = {2, 4}
nodes.part(
    "Points", "line",
    lambda bm: [add_sphere(bm, 0.05, p) for i, p in enumerate(NODE_POS) if i not in ACCENT_NODES],
    smooth=True,
)
nodes.part("Accent", "accent", lambda bm: [add_sphere(bm, 0.07, NODE_POS[i]) for i in ACCENT_NODES], smooth=True)
nodes.part("Edges", "line", lambda bm: [add_rod(bm, NODE_POS[a], NODE_POS[b], 0.006, seg=6) for a, b in EDGES])

ring = Group("Ring", (0.2, -0.1, -0.6))
ring.part("Track", "line", lambda bm: add_torus(bm, 3.1, 0.006), smooth=True)
ring.part("Satellite", "accent", lambda bm: add_sphere(bm, 0.07, (3.1, 0, 0)), smooth=True)

# --------------------------------------------------------------------------
# Save + export
# --------------------------------------------------------------------------

os.makedirs(os.path.dirname(EXPORT_PATH), exist_ok=True)
os.makedirs(os.path.dirname(PUBLIC_PATH), exist_ok=True)

tris = sum(len(p.vertices) - 2 for o in scene.objects if o.type == "MESH" for p in o.data.polygons)
print(f"[nexora] objects={len(scene.objects)} approx_tris={tris}")

bpy.ops.export_scene.gltf(filepath=EXPORT_PATH, export_format="GLB", export_yup=True, export_apply=True)
shutil.copyfile(EXPORT_PATH, PUBLIC_PATH)
print(f"[nexora] exported {EXPORT_PATH} ({os.path.getsize(EXPORT_PATH) / 1024:.1f} KB)")

bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
print(f"[nexora] saved {BLEND_PATH}")
