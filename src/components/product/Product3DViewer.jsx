import { Suspense, useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Center, ContactShadows, Environment, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import './Product3DViewer.css'

function StepMesh({ url, color = '#e8eef2' }) {
  const [geometry, setGeometry] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch(url)
        if (!res.ok) throw new Error(`Failed to load model (${res.status})`)
        const data = await res.json()
        if (cancelled) return

        const geo = new THREE.BufferGeometry()
        geo.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(new Float32Array(data.positions), 3),
        )
        if (data.normals?.length) {
          geo.setAttribute(
            'normal',
            new THREE.Float32BufferAttribute(new Float32Array(data.normals), 3),
          )
        } else {
          geo.computeVertexNormals()
        }
        geo.setIndex(data.indices)
        geo.computeBoundingBox()
        geo.computeBoundingSphere()
        setGeometry(geo)
      } catch {
        if (!cancelled) setGeometry(null)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [url])

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        metalness: 0.35,
        roughness: 0.42,
        envMapIntensity: 1.1,
      }),
    [color],
  )

  useEffect(
    () => () => {
      geometry?.dispose()
      material.dispose()
    },
    [geometry, material],
  )

  if (!geometry) return null

  return (
    <Center>
      <mesh geometry={geometry} material={material} castShadow receiveShadow />
    </Center>
  )
}

function ViewerFallback() {
  return (
    <div className="product3d-fallback" aria-hidden="true">
      <span className="product3d-spinner" />
      <p>Loading 3D model...</p>
    </div>
  )
}

export default function Product3DViewer({
  modelUrl = '/assets/models/drive-pure-33.json',
  className = '',
  autoRotate = true,
}) {
  return (
    <div className={`product3d-viewer ${className}`.trim()}>
      <Suspense fallback={<ViewerFallback />}>
        <Canvas
          className="product3d-canvas"
          dpr={[1, 1.75]}
          camera={{ position: [180, 120, 220], fov: 38, near: 0.1, far: 5000 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#050a0f']} />
          <ambientLight intensity={0.55} />
          <directionalLight position={[120, 180, 80]} intensity={1.25} castShadow />
          <directionalLight position={[-100, 60, -80]} intensity={0.45} color="#2cecd4" />
          <StepMesh url={modelUrl} />
          <ContactShadows position={[0, -40, 0]} opacity={0.35} scale={220} blur={2.4} far={80} />
          <Environment preset="city" />
          <OrbitControls
            makeDefault
            enablePan={false}
            autoRotate={autoRotate}
            autoRotateSpeed={0.9}
            minDistance={90}
            maxDistance={420}
            target={[0, 0, 0]}
          />
        </Canvas>
      </Suspense>
      <div className="product3d-hint">Drag to rotate | Scroll to zoom</div>
    </div>
  )
}
