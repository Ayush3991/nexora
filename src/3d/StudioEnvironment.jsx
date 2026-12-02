import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import { PMREMGenerator } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Procedural studio reflections (no HDR download, no extra loaders).
 * Generated once on the GPU and attached as the scene environment map.
 * Reflection strength is tuned per material via `envMapIntensity`.
 */
export default function StudioEnvironment() {
  const gl = useThree((s) => s.gl)

  const target = useMemo(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const rt = pmrem.fromScene(room, 0.04)
    room.dispose?.()
    pmrem.dispose()
    return rt
  }, [gl])

  useEffect(() => () => target.dispose(), [target])

  return <primitive object={target.texture} attach="environment" />
}
