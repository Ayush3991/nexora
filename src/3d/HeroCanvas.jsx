import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import HeroModel from './HeroModel'
import StudioEnvironment from './StudioEnvironment'

/**
 * Lazy-loaded 3D hero (this file and three.js live in their own chunk).
 * Rendering pauses whenever the hero is scrolled out of view.
 */
export default function HeroCanvas({ compact, reducedMotion, onReady, onSiteChange, apiRef }) {
  const wrapper = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = wrapper.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '100px',
    })
    io.observe(el)

    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const frameloop = !inView ? 'never' : reducedMotion ? 'demand' : 'always'

  return (
    <div ref={wrapper} className="hero-canvas">
      <Canvas
        frameloop={frameloop}
        dpr={[1, compact ? 1.5 : 2]}
        camera={{ position: [0, 0, 9], fov: 32, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        aria-hidden="true"
      >
        <AdaptiveDpr pixelated={false} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[-4, 6, 6]} intensity={2.4} />
        <directionalLight position={[5, -2, 3]} intensity={0.45} color="#9fb4ff" />
        <directionalLight position={[2, 3, -6]} intensity={1.2} color="#ffd2bf" />
        <pointLight position={[3.5, 1.5, -2.5]} intensity={30} distance={12} color="#ff6a3d" />

        {/* Local studio environment for reflections — no HDR download needed */}
        <StudioEnvironment />

        <Suspense fallback={null}>
          <HeroModel
            compact={compact}
            reducedMotion={reducedMotion}
            pointer={pointer}
            onReady={onReady}
            onSiteChange={onSiteChange}
            apiRef={apiRef}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
