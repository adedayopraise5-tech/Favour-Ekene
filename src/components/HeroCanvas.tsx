import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import { StudioImage } from './StudioImage';

type ShadingMode = 'pbr' | 'clay' | 'wireframe';

export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<ShadingMode>('pbr');
  const resetTriggerRef = useRef<(() => void) | null>(null);
  const applyModeRef = useRef<((mode: ShadingMode) => void) | null>(null);

  const [shadingMode, setShadingMode] = useState<ShadingMode>('pbr');
  const [webglFailed, setWebglFailed] = useState(false);

  const handleModeChange = (mode: ShadingMode) => {
    setShadingMode(mode);
    modeRef.current = mode;
    applyModeRef.current?.(mode);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    let isSoftwareGl = false;

    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) {
        setWebglFailed(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x0c0c0f, 1);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 540;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0c0f);
    scene.fog = new THREE.FogExp2(0x0c0c0f, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(0, 1.35, 6.2);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.65;
    controls.target.set(0, 0.15, 0);
    controls.update();

    // Three-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xcbd5e1, 0x18181b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe8d6, 2.4);
    keyLight.position.set(4.5, 6.5, 5.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe87a3e, 1.8);
    rimLight.position.set(-5.0, 2.5, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.75);
    fillLight.position.set(-4.0, -1.5, 3.0);
    scene.add(fillLight);

    // Materials library (varied roughness >= 0.25 across adjacent parts)
    const matTitanium = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.8,
      clearcoat: 0.25,
    });

    const matCopper = new THREE.MeshPhysicalMaterial({
      color: 0xe87a3e,
      metalness: 0.9,
      roughness: 0.28,
      anisotropy: 0.6,
    });

    const matGraphite = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.35,
      roughness: 0.68,
    });

    const matCrystal = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f5,
      metalness: 0.05,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 1,
      ior: 1.75,
      thickness: 1.4,
      attenuationColor: new THREE.Color(0xe87a3e),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
    });

    const matPlinth = new THREE.MeshStandardMaterial({
      color: 0x16161b,
      metalness: 0.15,
      roughness: 0.85,
    });

    const matClay = new THREE.MeshStandardMaterial({
      color: 0x9ca3af,
      metalness: 0.04,
      roughness: 0.78,
    });

    const matWire = new THREE.MeshBasicMaterial({
      color: 0xe87a3e,
      wireframe: true,
    });

    // Composite Multi-Part Precision Kinetic Sculpture (THREE.Group)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Stepped Grounded Plinth (bottom-center pivot)
    const plinthGroup = new THREE.Group();
    plinthGroup.position.set(0, -1.55, 0);

    const baseCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(1.65, 1.85, 0.22, 64),
      matPlinth,
    );
    baseCylinder.position.y = 0.11;
    baseCylinder.receiveShadow = true;
    plinthGroup.add(baseCylinder);

    const plinthRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.64, 0.02, 16, 80),
      matCopper,
    );
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.y = 0.22;
    plinthGroup.add(plinthRing);
    rootGroup.add(plinthGroup);

    // 2. Sculpted Kinetic Assembly
    const assemblyGroup = new THREE.Group();
    assemblyGroup.position.set(0, 0.25, 0);
    rootGroup.add(assemblyGroup);

    // Outer Architectural Titanium Ring
    const outerRingGeo = new THREE.TorusGeometry(1.42, 0.075, 28, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, matTitanium);
    outerRing.castShadow = true;
    outerRing.receiveShadow = true;
    assemblyGroup.add(outerRing);

    // Instanced Calibration Notches around Outer Ring (36 ticks)
    const tickCount = 36;
    const tickGeo = new THREE.BoxGeometry(0.022, 0.085, 0.04);
    const tickInstanced = new THREE.InstancedMesh(tickGeo, matCopper, tickCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const radius = 1.51;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle + Math.PI / 2);
      dummy.updateMatrix();
      tickInstanced.setMatrixAt(i, dummy.matrix);
    }
    tickInstanced.computeBoundingSphere();
    outerRing.add(tickInstanced);

    // Middle Burnished Copper Gimbal Ring
    const midRingGeo = new THREE.TorusGeometry(1.12, 0.052, 24, 84);
    const midRing = new THREE.Mesh(midRingGeo, matCopper);
    midRing.rotation.x = Math.PI * 0.22;
    midRing.rotation.y = Math.PI * 0.18;
    midRing.castShadow = true;
    assemblyGroup.add(midRing);

    // Inner Matte Graphite Structural Frame
    const innerRingGeo = new THREE.TorusGeometry(0.84, 0.048, 24, 72);
    const innerRing = new THREE.Mesh(innerRingGeo, matGraphite);
    innerRing.rotation.y = Math.PI * 0.35;
    innerRing.castShadow = true;
    assemblyGroup.add(innerRing);

    // Core Faceted Crystal & Titanium Armature
    const coreGroup = new THREE.Group();
    const crystalGeo = new THREE.OctahedronGeometry(0.46, 0);
    const crystalMesh = new THREE.Mesh(crystalGeo, matCrystal);
    crystalMesh.castShadow = true;
    coreGroup.add(crystalMesh);

    const coreCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.016, 16, 64),
      matTitanium,
    );
    coreCollar.rotation.x = Math.PI / 2;
    coreGroup.add(coreCollar);
    assemblyGroup.add(coreGroup);

    // 3. Suspended Orbital Nodes
    const orbitGroup = new THREE.Group();
    const nodeGeo = new THREE.SphereGeometry(0.055, 24, 24);
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i === 0 ? matCopper : matTitanium);
      node.position.set(Math.cos(angle) * 1.72, Math.sin(angle) * 0.35, Math.sin(angle) * 1.72);
      node.castShadow = true;
      orbitGroup.add(node);
    }
    assemblyGroup.add(orbitGroup);

    // Store original materials so Shading Mode can switch cleanly
    const originalMaterials = new Map<THREE.Object3D, THREE.Material | THREE.Material[]>();
    rootGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        originalMaterials.set(m, m.material);
      }
    });

    applyModeRef.current = (mode: ShadingMode) => {
      rootGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          if (mode === 'pbr') {
            const orig = originalMaterials.get(m);
            if (orig) m.material = orig;
          } else if (mode === 'clay') {
            m.material = m === baseCylinder ? matPlinth : matClay;
          } else {
            m.material = matWire;
          }
        }
      });
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    resetTriggerRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0.15, 0);
      controls.update();
      renderer.render(scene, camera);
    };

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    const handleContextRestored = () => {
      renderer.render(scene, camera);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderFrame = () => {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        outerRing.rotation.y += delta * 0.24;
        outerRing.rotation.x = Math.sin(elapsed * 0.35) * 0.12;
        midRing.rotation.z -= delta * 0.34;
        midRing.rotation.y += delta * 0.18;
        innerRing.rotation.x += delta * 0.42;
        coreGroup.rotation.y -= delta * 0.55;
        coreGroup.rotation.z = Math.sin(elapsed * 0.5) * 0.15;
        coreGroup.position.y = Math.sin(elapsed * 1.2) * 0.06;
        orbitGroup.rotation.y += delta * 0.3;
      }

      controls.update();
      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(renderFrame);
        } else {
          frameId = requestAnimationFrame(renderFrame);
        }
      }
    };

    // If reduced motion is enabled, still re-render on user orbit drag
    const handleControlsChange = () => {
      if (prefersReducedMotion && !isDisposed) {
        renderer.render(scene, camera);
      }
    };
    controls.addEventListener('change', handleControlsChange);

    renderFrame();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', handleControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      rootGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry.dispose();
        }
      });
      [
        matTitanium,
        matCopper,
        matGraphite,
        matCrystal,
        matPlinth,
        matClay,
        matWire,
      ].forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0C0C0F]">
        <StudioImage
          src="/src/assets/images/cgi_portfolio_chronograph_1795696912830.jpg"
          alt="Fave.A.E Studio Mechanical Render Showcase"
          containerClassName="h-full w-full"
          loading="eager"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[420px] lg:min-h-[560px] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0C0F]">
      {/* Isolated WebGL Mount Container */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D kinetic sculpture viewport — drag to rotate"
      />

      {/* Top Subtle Viewport Label */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-xs text-[#A1A1AA]">
        <span>Interactive 3D Viewport</span>
        <span>Drag to Orbit</span>
      </div>

      {/* Bottom Docked Shading Switcher (solid translucent surface, no backdrop-blur over WebGL) */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="3D Viewport Shading Mode"
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#121216]/95 p-1"
        >
          {(
            [
              { id: 'pbr', label: 'Studio PBR' },
              { id: 'clay', label: 'Clay Sculpt' },
              { id: 'wireframe', label: 'Wireframe' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleModeChange(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E] ${
                shadingMode === tab.id
                  ? 'bg-[#E87A3E] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => resetTriggerRef.current?.()}
          aria-label="Reset 3D camera angle"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121216]/95 px-3 py-2 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E]"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset View</span>
        </button>
      </div>
    </div>
  );
}
