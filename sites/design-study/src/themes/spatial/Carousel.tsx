import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import type { CarouselProps } from "../../components/Carousel";
import { dotTabIndex, onDotKey } from "../../components/carousel-keys";

const GAP = 2.5;
const DEPTH = 1.5;
const TILT = 0.34;

function Panel({
  url,
  index,
  active,
  size,
}: {
  url: string;
  index: number;
  active: number;
  size: [number, number];
}) {
  const texture = useLoader(THREE.TextureLoader, url);
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const node = group.current;
    if (!node) return;

    const offset = index - active;
    const k = 1 - Math.pow(0.0015, delta);

    node.position.x += (offset * GAP - node.position.x) * k;
    node.position.z += (-Math.abs(offset) * DEPTH - node.position.z) * k;
    node.rotation.y += (-offset * TILT - node.rotation.y) * k;
  });

  return (
    <group ref={group} position={[index * GAP, 0, 0]}>
      <mesh>
        <planeGeometry args={size} />
        <meshStandardMaterial
          map={texture}
          roughness={0.55}
          metalness={0.05}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0, -0.012]}>
        <planeGeometry args={[size[0] + 0.07, size[1] + 0.07]} />
        <meshBasicMaterial color="#9db4ff" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function Scene({ images, active, size }: { images: string[]; active: number; size: [number, number] }) {
  return (
    <>
      <ambientLight intensity={1.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <directionalLight position={[-4, -1, 2]} intensity={0.4} color="#9db4ff" />
      {images.map((url, i) => (
        <Panel key={url} url={url} index={i} active={active} size={size} />
      ))}
    </>
  );
}

export default function SpatialCarousel({ images, ratio, label }: CarouselProps) {
  const [active, setActive] = useState(0);
  const [supported, setSupported] = useState(true);
  const count = images.length;

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    setSupported(Boolean(gl));
  }, []);

  const size: [number, number] = ratio === "1:1" ? [2, 2] : [1.76, 2.2];

  if (!supported) {
    return (
      <div className="ds-carousel sp-carousel sp-carousel--flat" aria-label={label} role="group">
        {images.map((image) => (
          <img key={image.src} src={image.src} alt={image.alt} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="ds-carousel sp-carousel"
      data-ratio={ratio}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="sp-stage" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 3.9], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <Scene images={images.map((i) => i.src)} active={active} size={size} />
          </Suspense>
        </Canvas>
      </div>

      <p className="sp-live" aria-live="polite">
        {images[active]?.alt ?? ""}
      </p>

      <div className="ds-carousel__controls">
        <button
          className="ds-carousel__nav ds-carousel__nav--prev"
          type="button"
          onClick={() => setActive((i) => Math.max(0, i - 1))}
          disabled={active === 0}
          aria-label="Previous image"
        >
          <span aria-hidden="true">&#8592;</span>
        </button>

        <div className="ds-carousel__dots" role="tablist" aria-label="Choose image">
          {images.map((image, i) => (
            <button
              className="ds-carousel__dot"
              key={image.src}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Image ${i + 1}`}
              tabIndex={dotTabIndex(active, i)}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onDotKey(e, i, count, setActive)}
            />
          ))}
        </div>

        <button
          className="ds-carousel__nav ds-carousel__nav--next"
          type="button"
          onClick={() => setActive((i) => Math.min(count - 1, i + 1))}
          disabled={active === count - 1}
          aria-label="Next image"
        >
          <span aria-hidden="true">&#8594;</span>
        </button>

        <p className="ds-carousel__counter" aria-hidden="true">
          {active + 1} / {count}
        </p>
      </div>
    </div>
  );
}
