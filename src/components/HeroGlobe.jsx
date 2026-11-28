import { useEffect, useRef } from 'react'
import {
  Camera,
  Geometry,
  Mesh,
  Program,
  Renderer,
  Transform,
} from 'ogl'
import './HeroGlobe.css'

/* Solid-sphere shaders — soft light-gray shading so hero text stays readable */
const solidVertex = /* glsl */ `
  attribute vec3 position;
  attribute vec3 normal;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform mat3 normalMatrix;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`

const solidFragment = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vView;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uFresnel;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    float lambert = clamp(dot(n, normalize(vec3(0.6, 0.7, 0.5))), 0.0, 1.0);
    vec3 color = mix(uColorB, uColorA, mix(0.55, 1.0, lambert));
    float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.5);
    color = mix(color, uFresnel, rim * 0.4);
    gl_FragColor = vec4(color, 1.0);
  }
`

/* Flat unlit shader for the wireframe lines */
const lineVertex = /* glsl */ `
  attribute vec3 position;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const lineFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`

/**
 * Low-poly interactive globe rendered behind the hero copy.
 * Solid light sphere + subtle ink wireframe. Drag to spin; auto-rotates otherwise.
 */
export default function HeroGlobe() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio, 2),
      })
    } catch {
      return // WebGL unavailable — leave the layer empty, layout intact
    }

    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    container.appendChild(gl.canvas)

    // mobile GPUs get a lower render resolution for smoother framerate
    const isSmallScreen = window.matchMedia('(max-width: 820px)').matches
    if (isSmallScreen) renderer.dpr = Math.min(window.devicePixelRatio, 1.5)

    const scene = new Transform()

    const camera = new Camera(gl, { fov: 38 })
    camera.position.set(0, 0, 4.5)
    camera.lookAt([0, 0, 0])

    // --- geometry: subdivided icosahedron (80 faces) ---
    const { solidPositions, solidNormals, solidIndices, wirePositions, wireIndices } = SPHERE

    const solidGeometry = new Geometry(gl, {
      position: { size: 3, data: solidPositions },
      normal: { size: 3, data: solidNormals },
      index: { data: solidIndices },
    })

    const wireGeometry = new Geometry(gl, {
      position: { size: 3, data: wirePositions },
      index: { data: wireIndices },
    })

    const solidProgram = new Program(gl, {
      vertex: solidVertex,
      fragment: solidFragment,
      uniforms: {
        uColorA: { value: [0.98, 0.98, 0.98] }, // lit face
        uColorB: { value: [0.85, 0.85, 0.85] }, // shaded face
        uFresnel: { value: [1.0, 1.0, 1.0] },   // rim light
      },
    })

    const wireProgram = new Program(gl, {
      vertex: lineVertex,
      fragment: lineFragment,
      transparent: true,
      uniforms: {
        uColor: { value: [0.1, 0.1, 0.1] },
        uOpacity: { value: 0.22 },
      },
    })

    // group holds both meshes so they rotate together
    const group = new Transform()
    group.setParent(scene)

    const solid = new Mesh(gl, { geometry: solidGeometry, program: solidProgram })
    solid.setParent(group)

    const wire = new Mesh(gl, {
      geometry: wireGeometry,
      program: wireProgram,
      mode: gl.LINES,
    })
    wire.scale.set(1.004, 1.004, 1.004) // lift lines off the surface, avoids z-fighting
    wire.setParent(group)

    // --- interaction ---
    const IDLE_SPIN = 0.004          // normal auto-rotation speed
    const FLICK_SPIN = 0.05          // brief faster spin after a drag release
    const SPIN_DECAY = 0.94          // how quickly flick speed settles back to idle
    let spin = IDLE_SPIN             // current y-axis spin speed
    let dragging = false
    let lastX = 0
    let lastY = 0
    let tiltVel = 0                  // vertical tilt velocity

    const onPointerDown = (e) => {
      dragging = true
      spin = 0                       // freeze auto-spin while held
      lastX = e.clientX
      lastY = e.clientY
      container.classList.add('is-grabbing')
    }
    const onPointerMove = (e) => {
      if (!dragging) return
      // globe follows the pointer 1:1 — no velocity accumulation
      rotY += (e.clientX - lastX) * 0.005
      tiltVel = (e.clientY - lastY) * 0.001
      lastX = e.clientX
      lastY = e.clientY
    }
    const onPointerUp = () => {
      dragging = false
      spin = FLICK_SPIN              // quick spin for a second, then eases to idle
      container.classList.remove('is-grabbing')
    }

    container.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    container.addEventListener('pointercancel', onPointerUp)

    // --- resize ---
    const resize = () => {
      const { width, height } = container.getBoundingClientRect()
      if (width === 0 || height === 0) return
      renderer.setSize(width, height)
      camera.perspective({ aspect: width / height })
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    // --- render loop (pauses when hero is off-screen or tab hidden) ---
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = null
    let inView = true
    let tabVisible = !document.hidden
    let rotY = 0.4
    let rotX = 0.25

    const renderFrame = () => {
      if (!dragging) {
        spin += (IDLE_SPIN - spin) * SPIN_DECAY   // flick speed settles back to idle
        tiltVel *= 0.9                            // tilt eases out
        rotX += tiltVel
      }
      rotX = Math.max(-0.9, Math.min(0.9, rotX))
      rotY += spin
      group.rotation.set(rotX, rotY, 0)
      renderer.render({ scene, camera })
    }

    const animate = () => {
      renderFrame()
      raf = requestAnimationFrame(animate)
    }

    const startOrStop = () => {
      const shouldRun = inView && tabVisible
      if (shouldRun && raf === null && !prefersReducedMotion) {
        raf = requestAnimationFrame(animate)
      } else if (!shouldRun && raf !== null) {
        cancelAnimationFrame(raf)
        raf = null
      }
    }

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      startOrStop()
    }, { threshold: 0 })
    io.observe(container)

    const onVisibility = () => {
      tabVisible = !document.hidden
      startOrStop()
    }
    document.addEventListener('visibilitychange', onVisibility)

    if (prefersReducedMotion) {
      // static single frame — no loop
      group.rotation.set(rotX, rotY, 0)
      renderer.render({ scene, camera })
    } else {
      startOrStop()
    }

    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      container.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      container.removeEventListener('pointercancel', onPointerUp)
      gl.canvas.remove()
      const loseCtx = gl.getExtension('WEBGL_lose_context')
      if (loseCtx) loseCtx.loseContext()
    }
  }, [])

  return <div ref={containerRef} className="wz-globe" aria-hidden="true" />
}

/* ---------- geometry builder (computed once at module load) ---------- */
const SPHERE = (() => {
  const t = (1 + Math.sqrt(5)) / 2
  const norm = (v) => {
    const l = Math.hypot(v[0], v[1], v[2])
    return [v[0] / l, v[1] / l, v[2] / l]
  }

  const base = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(norm)

  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ]

  // subdivide once → 80 faces, 42 shared vertices
  const verts = [...base]
  const tris = []
  const cache = new Map()
  const getMid = (i, j) => {
    const key = i < j ? `${i}_${j}` : `${j}_${i}`
    if (!cache.has(key)) {
      cache.set(key, verts.length)
      verts.push(norm([
        (verts[i][0] + verts[j][0]) / 2,
        (verts[i][1] + verts[j][1]) / 2,
        (verts[i][2] + verts[j][2]) / 2,
      ]))
    }
    return cache.get(key)
  }
  for (const [a, b, c] of faces) {
    const ab = getMid(a, b)
    const bc = getMid(b, c)
    const ca = getMid(c, a)
    tris.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca])
  }

  // flat-shaded solid: expanded vertices + face normals, sequential index
  const positions = []
  const normals = []
  for (const [a, b, c] of tris) {
    const A = verts[a], B = verts[b], C = verts[c]
    const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2]
    const vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2]
    let nx = uy * vz - uz * vy
    let ny = uz * vx - ux * vz
    let nz = ux * vy - uy * vx
    const l = Math.hypot(nx, ny, nz) || 1
    nx /= l; ny /= l; nz /= l
    for (const v of [A, B, C]) {
      positions.push(v[0], v[1], v[2])
      normals.push(nx, ny, nz)
    }
  }
  const count = positions.length / 3
  const solidIndices = new Uint16Array(count)
  for (let i = 0; i < count; i++) solidIndices[i] = i

  // wireframe: unique edges of the shared-vertex mesh
  const seen = new Set()
  const edgeList = []
  for (const [a, b, c] of tris) {
    for (const [p, q] of [[a, b], [b, c], [c, a]]) {
      const key = p < q ? `${p}_${q}` : `${q}_${p}`
      if (!seen.has(key)) {
        seen.add(key)
        edgeList.push(p, q)
      }
    }
  }

  const wirePositions = new Float32Array(verts.flat())
  return {
    solidPositions: new Float32Array(positions),
    solidNormals: new Float32Array(normals),
    solidIndices,
    wirePositions,
    wireIndices: new Uint16Array(edgeList),
  }
})()
