"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Material, Mesh, Object3D, Texture } from "three";
import { MediaCaption } from "@/components/typography/media-caption";
import styles from "./light-helmets-model.module.css";

const assetRoot = "/images/projects/light-helmets";
const controlClass =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md text-sm font-medium text-foreground hover:bg-surface";

const iconPaths = {
  head: "M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3M9 10h.01m5.99 0h.01M9.5 15a4 4 0 0 0 5 0",
  helmet: "M3 15v-3a9 9 0 0 1 18 0v4h-5l-3 4H8v-5H3Zm10 0h3m2 1v3",
  left: "M19 12H5m7-7-7 7 7 7",
  right: "M5 12h14m-7-7 7 7-7 7",
  up: "M12 19V5m-7 7 7-7 7 7",
  down: "M12 5v14m-7-7 7 7 7-7",
  minus: "M5 12h14",
  plus: "M5 12h14m-7-7v14",
  reset: "M4 11a8 8 0 1 1 2.3 6.3M4 11V5m0 6h6",
  close: "m6 6 12 12M18 6 6 18",
  cube: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5m8 4.5v9"
};

type ViewerIconName = keyof typeof iconPaths;

function ViewerIcon({ name }: { name: ViewerIconName }) {
  return (
    <svg aria-hidden="true" className="size-[1.125rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={iconPaths[name]} />
    </svg>
  );
}

function ViewerControl({ icon, label, onClick, showLabel, controls, expanded }: {
  icon: ViewerIconName;
  label: string;
  onClick: () => void;
  showLabel?: boolean;
  controls?: string;
  expanded?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls={controls}
      aria-expanded={expanded}
      className={`${controlClass} relative ${showLabel ? "px-3" : "min-w-11"}`}
      onClick={onClick}
    >
      <ViewerIcon name={icon} />
      {showLabel ? label : (
        <span aria-hidden="true" className={`${styles.tooltip} pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background`}>
          {label}
        </span>
      )}
    </button>
  );
}

const specimens = {
  headform: {
    icon: "head",
    label: "Headform",
    alt: "Rendered view of the reference headform used in the fitment work",
    caption: "Reference headform used in the fitment workflow."
  },
  "helmet-shell": {
    icon: "helmet",
    label: "Helmet shell",
    alt: "Rendered view of the scanned Apache Lightning Large helmet shell",
    caption: "Apache Lightning Large shell scan, shown on its own."
  }
} as const;

type ModelCommands = {
  orbit: (azimuth: number, polar: number) => void;
  zoom: (factor: number) => void;
  reset: () => void;
};

function disposeModel(model: Object3D) {
  const materials = new Set<Material>();
  const textures = new Set<Texture>();

  model.traverse((object) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh) return;

    mesh.geometry.dispose();
    const meshMaterials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    meshMaterials.forEach((material) => materials.add(material));
  });

  for (const material of materials) {
    for (const value of Object.values(material)) {
      if (value?.isTexture) textures.add(value);
    }
    material.dispose();
  }
  textures.forEach((texture) => texture.dispose());
}

export function LightHelmetsModel() {
  const container = useRef<HTMLDivElement>(null);
  const commands = useRef<ModelCommands | null>(null);
  const viewportId = useId();
  const [specimen, setSpecimen] = useState<keyof typeof specimens>("headform");
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const element = container.current;
    if (!active || !element) return;

    let cancelled = false;
    let dispose = () => {};

    async function openViewer(viewport: HTMLDivElement) {
      const [three, { GLTFLoader }, { OrbitControls }] = await Promise.all([
        import("three"),
        import("three/addons/loaders/GLTFLoader.js"),
        import("three/addons/controls/OrbitControls.js")
      ]);
      if (cancelled) return;

      const renderer = new three.WebGLRenderer({ antialias: true, alpha: true });
      dispose = () => renderer.dispose();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.className = "block size-full";

      const gltf = await new GLTFLoader().loadAsync(`${assetRoot}/${specimen}.glb`);
      if (cancelled) {
        disposeModel(gltf.scene);
        return;
      }

      const bounds = new three.Box3().setFromObject(gltf.scene).getBoundingSphere(new three.Sphere());
      if (bounds.radius <= 0) {
        disposeModel(gltf.scene);
        throw new Error("The reference model has no measurable geometry.");
      }

      const normalized = new three.Group();
      gltf.scene.position.sub(bounds.center);
      normalized.add(gltf.scene);
      normalized.scale.setScalar(1 / bounds.radius);

      const scene = new three.Scene();
      const camera = new three.PerspectiveCamera(39, 1, 0.1, 60);
      const keyLight = new three.DirectionalLight(0xffffff, 2.3);
      keyLight.position.set(4, 5, 6);
      scene.add(normalized, new three.HemisphereLight(0xf1f5ff, 0x666c7b, 2), keyLight);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.minDistance = 1.8;
      controls.maxDistance = 12;
      controls.minPolarAngle = 0.15;
      controls.maxPolarAngle = Math.PI - 0.15;
      const initialAngle = new three.Vector3(0.55, 0.3, 1).normalize();
      const orbit = new three.Spherical();
      const render = () => renderer.render(scene, camera);

      function resetView() {
        const vFov = three.MathUtils.degToRad(camera.fov / 2);
        const hFov = Math.atan(Math.tan(vFov) * camera.aspect);
        const distance = 1.1 / Math.sin(Math.min(vFov, hFov));
        camera.position.copy(initialAngle).multiplyScalar(distance);
        controls.update();
        render();
      }

      function resize() {
        const { clientWidth, clientHeight } = viewport;
        if (!clientWidth || !clientHeight) return;

        camera.aspect = clientWidth / clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(clientWidth, clientHeight, false);
        resetView();
      }

      function onContextLost(event: Event) {
        event.preventDefault();
        commands.current = null;
        setStatus("error");
      }

      const observer = new ResizeObserver(resize);
      dispose = () => {
        observer.disconnect();
        renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
        renderer.domElement.remove();
        controls.removeEventListener("change", render);
        controls.dispose();
        disposeModel(normalized);
        renderer.dispose();
      };

      viewport.append(renderer.domElement);
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);
      controls.addEventListener("change", render);
      observer.observe(viewport);
      resize();
      commands.current = {
        orbit(azimuth, polar) {
          orbit.setFromVector3(camera.position);
          orbit.theta += azimuth;
          orbit.phi = three.MathUtils.clamp(orbit.phi + polar, controls.minPolarAngle, controls.maxPolarAngle);
          camera.position.setFromSpherical(orbit);
          controls.update();
        },
        zoom(factor) {
          const distance = three.MathUtils.clamp(
            camera.position.length() * factor,
            controls.minDistance,
            controls.maxDistance
          );
          camera.position.setLength(distance);
          controls.update();
        },
        reset: resetView
      };
      setStatus("ready");
    }

    openViewer(element).catch(() => {
      dispose();
      dispose = () => {};
      if (!cancelled) setStatus("error");
    });

    return () => {
      cancelled = true;
      commands.current = null;
      dispose();
    };
  }, [active, specimen]);

  return (
    <figure className="mt-6 max-w-4xl">
      <div className="rounded-xl border border-border/80 bg-background p-2.5 sm:p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <Image
            src="/images/logos/light-helmets.svg"
            width={78}
            height={27}
            alt="LIGHT Helmets"
            className="h-auto w-[4.875rem] px-0.5 dark:brightness-[2.5]"
          />
          <div role="group" aria-label="Reference model" className="flex max-w-full flex-wrap gap-0.5 rounded-lg border border-border/80 p-0.5">
            {(Object.keys(specimens) as (keyof typeof specimens)[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === specimen}
                className={`${controlClass} whitespace-nowrap px-2 sm:px-2.5 ${key === specimen ? "bg-surface shadow-[inset_0_-2px_0_rgb(var(--color-accent))]" : ""}`}
                onClick={() => {
                  if (key === specimen) return;
                  setStatus("loading");
                  setSpecimen(key);
                }}
              >
                <ViewerIcon name={specimens[key].icon} />
                {specimens[key].label}
              </button>
            ))}
          </div>
        </div>
        <div id={viewportId} className="relative aspect-[4/3] overflow-hidden rounded-t-lg bg-neutral-950 sm:aspect-[16/10]">
          {(!active || status !== "ready") && (
            <Image
              src={`${assetRoot}/${specimen}.webp`}
              alt={specimens[specimen].alt}
              fill
              sizes="(min-width: 960px) 896px, calc(100vw - 32px)"
              className="object-contain"
            />
          )}
          {active && (
            <div ref={container} className={`absolute inset-0 ${status === "ready" ? "" : "invisible"}`} />
          )}
        </div>
        <div role="group" aria-label="3D viewer controls" className={`${styles.toolbar} flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 rounded-b-lg border border-t-0 border-border/80 px-1 py-0.5`}>
          {active && status === "ready" && (
            <div role="group" aria-label="Orbit" className="flex max-w-full flex-wrap">
              <ViewerControl icon="left" label="Turn left" onClick={() => commands.current?.orbit(Math.PI / 4, 0)} />
              <ViewerControl icon="right" label="Turn right" onClick={() => commands.current?.orbit(-Math.PI / 4, 0)} />
              <ViewerControl icon="up" label="Tilt up" onClick={() => commands.current?.orbit(0, -Math.PI / 6)} />
              <ViewerControl icon="down" label="Tilt down" onClick={() => commands.current?.orbit(0, Math.PI / 6)} />
            </div>
          )}
          <div role="group" aria-label="View" className="ms-auto flex max-w-full flex-wrap items-center">
            {active && status === "ready" && (
              <>
                <ViewerControl icon="minus" label="Zoom out" onClick={() => commands.current?.zoom(1.25)} />
                <ViewerControl icon="plus" label="Zoom in" onClick={() => commands.current?.zoom(0.8)} />
                <ViewerControl icon="reset" label="Reset view" onClick={() => commands.current?.reset()} />
                <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border" />
              </>
            )}
            <ViewerControl
              icon={active ? "close" : "cube"}
              label={active ? "Close 3D model" : "Load 3D model"}
              showLabel={!active}
              controls={viewportId}
              expanded={active}
              onClick={() => {
                setStatus("loading");
                setActive((current) => !current);
              }}
            />
          </div>
        </div>
        {active && (
          <p role="status" className="mt-2 text-sm text-text-secondary">
            {status === "loading" && "Loading 3D model…"}
            {status === "ready" && "Drag to orbit, or use the view controls."}
            {status === "error" && "The 3D view is unavailable. The reference render is shown above."}
          </p>
        )}
      </div>
      <MediaCaption as="figcaption">{specimens[specimen].caption}</MediaCaption>
    </figure>
  );
}
