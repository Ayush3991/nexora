/* eslint-disable react-hooks/immutability --
   three.js scene objects are mutated imperatively (per frame / on resize),
   which is the intended React Three Fiber pattern and never touches React state. */
import { use, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { FLOAT, INTERACTIVE_GROUPS, MOBILE_HIDDEN_GROUPS, MODEL_URL, PALETTE, RING } from './heroConfig'
import { ScreenSet, fontsReady } from './screens'

function createMaterials() {
  const materials = {
    NX_Metal: new THREE.MeshPhysicalMaterial({
      color: PALETTE.metal,
      roughness: 0.34,
      metalness: 1,
      clearcoat: 0.3,
      clearcoatRoughness: 0.4,
    }),
    NX_Surface: new THREE.MeshPhysicalMaterial({
      color: PALETTE.surface,
      roughness: 0.3,
      metalness: 0.6,
      clearcoat: 0.8,
      clearcoatRoughness: 0.25,
    }),
    NX_Bezel: new THREE.MeshPhysicalMaterial({ color: PALETTE.bezel, roughness: 0.12, metalness: 0.2, clearcoat: 1 }),
    NX_Keys: new THREE.MeshStandardMaterial({ color: PALETTE.keys, roughness: 0.7 }),
    NX_UI: new THREE.MeshStandardMaterial({ color: PALETTE.ui, roughness: 0.55, metalness: 0.05 }),
    NX_Paper: new THREE.MeshStandardMaterial({ color: PALETTE.paper, roughness: 0.6 }),
    NX_Line: new THREE.MeshStandardMaterial({ color: PALETTE.line, roughness: 0.5 }),
    NX_Glass: new THREE.MeshPhysicalMaterial({
      color: PALETTE.glass,
      roughness: 0.05,
      metalness: 0,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      clearcoat: 1,
    }),
    NX_Accent: new THREE.MeshStandardMaterial({
      color: PALETTE.accent,
      emissive: PALETTE.accent,
      emissiveIntensity: 0.9,
      roughness: 0.35,
      toneMapped: false,
    }),
  }
  // Keep studio reflections subtle so the dark palette stays dark.
  for (const m of Object.values(materials)) m.envMapIntensity = 0.5
  materials.NX_Metal.envMapIntensity = 1.1
  materials.NX_Surface.envMapIntensity = 0.9
  materials.NX_Bezel.envMapIntensity = 0.9
  return materials
}

/** Tell the custom cursor (or the native one) that the laptop is clickable. */
function setCursorHover(active) {
  window.dispatchEvent(new CustomEvent('nexora:cursor-hover', { detail: active }))
  if (!document.documentElement.classList.contains('has-custom-cursor')) {
    document.body.style.cursor = active ? 'pointer' : ''
  }
}

const groupOf = (obj) => {
  let node = obj
  while (node && !node.name.startsWith('Grp_')) node = node.parent
  return node
}

/**
 * Loads the Blender-exported GLB, re-skins NX_ materials with the brand
 * palette, paints live UI onto every screen and animates each Grp_ group:
 * idle float, pointer parallax, hover lift and a slow orbiting ring.
 * Clicking the laptop switches to the next website concept.
 */
export default function HeroModel({ compact, reducedMotion, pointer, onReady, onSiteChange, apiRef }) {
  use(fontsReady) // paint screens with the brand typefaces
  const { scene } = useGLTF(MODEL_URL)
  const gl = useThree((s) => s.gl)
  const root = useRef(null)
  const hovered = useRef(null)
  const screens = useRef(null)
  const viewport = useThree((s) => s.viewport)
  const invalidate = useThree((s) => s.invalidate)

  // Animated groups live in a ref: three.js objects are mutated every frame,
  // outside React's render cycle.
  const groups = useRef([])

  // Re-skin materials, attach live screens and collect the Grp_ groups.
  useLayoutEffect(() => {
    const materials = createMaterials()
    const screenSet = new ScreenSet(gl, { reducedMotion, onSiteChange })
    Object.assign(materials, screenSet.materials)
    screens.current = screenSet

    const list = []
    scene.traverse((obj) => {
      if (obj.isMesh) {
        const name = obj.userData.nxMaterial ?? obj.material?.name
        obj.userData.nxMaterial = name
        if (materials[name]) obj.material = materials[name]
      }
      if (obj.name.startsWith('Grp_')) {
        obj.userData.base ??= { position: obj.position.clone(), rotation: obj.rotation.clone() }
        if (obj.name === 'Grp_Ring') obj.rotation.order = 'ZXY'
        list.push({
          obj,
          base: obj.userData.base.position,
          baseRot: obj.userData.base.rotation,
          lift: 0,
          ...(FLOAT[obj.name] ?? { amp: 0.05, speed: 0.6, phase: list.length }),
        })
      }
    })
    groups.current = list
    onSiteChange?.(screenSet.site)
    if (apiRef) {
      apiRef.current = {
        next: () => {
          screenSet.next()
          invalidate()
        },
      }
    }
    return () => {
      if (apiRef) apiRef.current = null
      screenSet.dispose()
      Object.values(materials).forEach((m) => m.dispose())
      screens.current = null
    }
  }, [scene, gl, reducedMotion, onSiteChange, apiRef, invalidate])

  useLayoutEffect(() => {
    for (const { obj } of groups.current) {
      obj.visible = !(compact && MOBILE_HIDDEN_GROUPS.includes(obj.name))
    }
    invalidate()
  }, [scene, compact, invalidate])

  useEffect(() => {
    onReady?.()
  }, [onReady])

  // Responsive framing: wide layouts place the scene to the right of the copy,
  // stacked layouts centre it in its own block.
  const layout = useMemo(() => {
    if (compact) {
      const scale = THREE.MathUtils.clamp(viewport.width / 6.2, 0.5, 0.85)
      return { scale, x: -0.1 * scale, y: 0.1 }
    }
    const scale = THREE.MathUtils.clamp(viewport.width / 11, 0.64, 0.95)
    return { scale, x: viewport.width * 0.21, y: 0.05 }
  }, [compact, viewport.width])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const motion = reducedMotion ? 0 : 1
    const g = root.current
    if (!g) return
    screens.current?.update(t, delta)

    // Pointer parallax on the whole showroom
    const px = pointer.current.x * motion
    const py = pointer.current.y * motion
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.1 + px * 0.16, 2.5, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.02 - py * 0.08, 2.5, delta)

    for (const item of groups.current) {
      const { obj, base, baseRot, amp, speed, phase } = item
      if (obj.name === 'Grp_Ring') {
        obj.rotation.x = RING.tiltX
        obj.rotation.z = RING.tiltZ
        obj.rotation.y = t * RING.spin * motion
        continue
      }
      const targetLift = hovered.current === obj ? 1 : 0
      item.lift = THREE.MathUtils.damp(item.lift, targetLift, 6, delta)
      const s = Math.sin(t * speed + phase) * motion
      obj.position.set(base.x, base.y + s * amp + item.lift * 0.1, base.z + item.lift * 0.3)
      obj.rotation.set(
        baseRot.x + Math.cos(t * speed * 0.8 + phase) * 0.02 * motion,
        baseRot.y + s * 0.03 - item.lift * 0.05,
        baseRot.z,
      )
    }
  })

  return (
    <group position={[layout.x, layout.y, 0]} scale={layout.scale}>
      <group
        ref={root}
        onPointerOver={(e) => {
          e.stopPropagation()
          const group = groupOf(e.object)
          hovered.current = group && INTERACTIVE_GROUPS.includes(group.name) ? group : null
          setCursorHover(group?.name === 'Grp_Laptop')
          invalidate()
        }}
        onPointerOut={() => {
          hovered.current = null
          setCursorHover(false)
        }}
        onClick={(e) => {
          if (groupOf(e.object)?.name === 'Grp_Laptop') {
            e.stopPropagation()
            screens.current?.next()
            invalidate()
          }
        }}
      >
        <primitive object={scene} />
      </group>
      {!compact && (
        <ContactShadows
          position={[0, -2.45, 0]}
          scale={14}
          far={4.5}
          blur={2.8}
          opacity={0.55}
          resolution={512}
          color="#000000"
          frames={reducedMotion ? 1 : Infinity}
        />
      )}
    </group>
  )
}

useGLTF.preload(MODEL_URL)
