"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./project-sand.module.css";

const PAINT_SIZE = 448;
const SOFTWARE_SIZE = 144;
const WAKE_POINTS = 8;
const WAKE_DURATION = 850;

type Point = { x: number; y: number; time: number };
type Wake = Point & { dx: number; dy: number };
type Paint = (wakes: Wake[], now: number) => boolean;

// Each sample follows the pointer's direction and sheds a curling ring as it
// ages. Backwards sampling keeps the surface connected even when it stretches.
const fragmentSource = `
  precision mediump float;

  uniform sampler2D artwork;
  uniform vec4 wake[${WAKE_POINTS}];
  uniform float age[${WAKE_POINTS}];
  varying vec2 uv;

  float grain(vec2 cell) {
    return fract(52.9829189 * fract(dot(cell, vec2(0.06711056, 0.00583715))));
  }

  void main() {
    vec2 displacement = vec2(0.0);
    float mist = 0.0;

    for (int i = 0; i < ${WAKE_POINTS}; i++) {
      float elapsed = age[i];
      float strength = 1.0 - smoothstep(0.0, 1.0, elapsed);
      vec2 delta = uv - wake[i].xy;
      vec2 sweep = wake[i].zw;
      float distance = length(delta);
      vec2 outward = delta / max(distance, 0.035);
      vec2 tangent = vec2(-outward.y, outward.x);
      float core = 1.0 - smoothstep(0.0, 0.32, distance);
      float wave = sin((distance - elapsed * 0.32) * 30.0);
      float envelope = 1.0 - smoothstep(0.12, 0.43, distance);
      float spin = dot(outward, vec2(-sweep.y, sweep.x));

      displacement += strength * (
        sweep * core * 0.78
        + tangent * spin * core * 0.54
        + outward * wave * envelope * 0.022
      );
      mist += length(sweep) * strength * envelope;
    }

    vec2 sampleAt = uv - displacement * (0.25 + 0.75 / (1.0 + length(displacement) * 5.0));
    vec4 color = texture2D(artwork, clamp(sampleAt, vec2(0.0), vec2(1.0)));
    float edge = min(min(sampleAt.x, sampleAt.y), min(1.0 - sampleAt.x, 1.0 - sampleAt.y));
    color.a *= smoothstep(-0.032, 0.0, edge);
    float fleck = step(0.965, grain(floor(gl_FragCoord.xy * 0.67)));
    vec4 trail = texture2D(artwork, clamp(uv - displacement * 1.4, vec2(0.0), vec2(1.0)));
    color = mix(color, trail, fleck * min(mist * 1.7, 0.55));
    gl_FragColor = color;
  }
`;

function createRenderer() {
  const bitmap = document.createElement("canvas");
  bitmap.width = bitmap.height = PAINT_SIZE;
  const gl = bitmap.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    depth: false,
    stencil: false
  });
  if (!gl) return null;

  const program = gl.createProgram();
  const vertex = gl.createShader(gl.VERTEX_SHADER);
  const fragment = gl.createShader(gl.FRAGMENT_SHADER);
  const vertices = gl.createBuffer();
  if (!program || !vertex || !fragment || !vertices) return null;

  gl.shaderSource(vertex, `
    attribute vec2 position;
    varying vec2 uv;
    void main() {
      uv = vec2(position.x + 1.0, 1.0 - position.y) * 0.5;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `);
  gl.shaderSource(fragment, fragmentSource);
  gl.compileShader(vertex);
  gl.compileShader(fragment);
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  gl.useProgram(program);
  gl.viewport(0, 0, PAINT_SIZE, PAINT_SIZE);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const wakeUniform = gl.getUniformLocation(program, "wake[0]");
  const ageUniform = gl.getUniformLocation(program, "age[0]");
  const samples = new Float32Array(WAKE_POINTS * 4);
  const ages = new Float32Array(WAKE_POINTS);

  // A single context serves the whole gallery. Only the current painting's
  // texture needs to be bound, and idle tiles hold no GL resources.
  const texture = gl.createTexture();
  if (!texture) return null;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  let loaded: HTMLCanvasElement | null = null;

  return {
    draw(source: HTMLCanvasElement, target: CanvasRenderingContext2D, wakes: Wake[], now: number) {
      if (gl.isContextLost()) return false;
      if (loaded !== source) {
        try {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        } catch {
          return false;
        }
        loaded = source;
      }

      ages.fill(1);
      wakes.forEach((point, index) => {
        samples.set([point.x, point.y, point.dx, point.dy], index * 4);
        ages[index] = Math.min(1, (now - point.time) / WAKE_DURATION);
      });
      gl.uniform4fv(wakeUniform, samples);
      gl.uniform1fv(ageUniform, ages);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      target.clearRect(0, 0, target.canvas.width, target.canvas.height);
      target.drawImage(bitmap, 0, 0);
      return true;
    },
    release(source: HTMLCanvasElement) {
      if (loaded === source) loaded = null;
    }
  };
}

let renderer: ReturnType<typeof createRenderer> | undefined;

function makeBitmap(
  image: HTMLImageElement | null,
  wordmark: HTMLSpanElement | null,
  title: string,
  width: number,
  height: number
) {
  const bitmap = document.createElement("canvas");
  bitmap.width = bitmap.height = PAINT_SIZE;
  const context = bitmap.getContext("2d");
  if (!context) return;
  context.scale(PAINT_SIZE / width, PAINT_SIZE / height);

  if (image) {
    const inset = parseFloat(getComputedStyle(image).paddingLeft) || 0;
    const fit = Math.min((width - inset * 2) / image.naturalWidth, (height - inset * 2) / image.naturalHeight);
    const artWidth = image.naturalWidth * fit;
    const artHeight = image.naturalHeight * fit;
    context.drawImage(image, (width - artWidth) / 2, (height - artHeight) / 2, artWidth, artHeight);
    return bitmap;
  }

  if (!wordmark) return;
  const { color, fontWeight, fontFamily, fontSize, lineHeight, paddingLeft } = getComputedStyle(wordmark);
  const maxWidth = width - parseFloat(paddingLeft) * 2;
  const leading = parseFloat(lineHeight);
  context.fillStyle = color;
  context.font = `${fontWeight} ${fontSize} ${fontFamily}`;
  context.textAlign = "center";
  context.textBaseline = "middle";

  const lines: string[] = [];
  let line = "";
  for (const word of title.split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  lines.push(line);
  lines.forEach((text, index) => {
    context.fillText(text, width / 2, height / 2 + (index - (lines.length - 1) / 2) * leading, maxWidth);
  });
  return bitmap;
}

// In browsers without a usable GPU context, sample the same kind of wake on a
// lower-resolution bitmap. The static image remains the baseline in both paths.
function createSoftwarePaint(source: HTMLCanvasElement, target: CanvasRenderingContext2D): Paint | undefined {
  const bitmap = document.createElement("canvas");
  const size = SOFTWARE_SIZE;
  bitmap.width = bitmap.height = size;
  const context = bitmap.getContext("2d", { willReadFrequently: true });
  if (!context) return;

  context.drawImage(source, 0, 0, size, size);
  let pixels: Uint8ClampedArray;
  try {
    pixels = context.getImageData(0, 0, size, size).data;
  } catch {
    return;
  }
  const output = context.createImageData(size, size);
  return (wakes, now) => {
    const strengths = wakes.map((point) => (1 - Math.min(1, (now - point.time) / WAKE_DURATION)) ** 2);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const v = y / size;
        let dx = 0;
        let dy = 0;
        for (let i = 0; i < wakes.length; i++) {
          const point = wakes[i];
          const px = u - point.x;
          const py = v - point.y;
          const distanceSquared = px * px + py * py;
          if (distanceSquared > 0.14) continue;
          const weight = (1 - distanceSquared / 0.14) ** 2 * strengths[i];
          const curl = (point.dx * py - point.dy * px) * 2.7;
          dx += (point.dx * 0.65 - py * curl) * weight;
          dy += (point.dy * 0.65 + px * curl) * weight;
        }
        const sampleX = Math.round(x - dx * size);
        const sampleY = Math.round(y - dy * size);
        const to = (y * size + x) * 4;
        if (sampleX < 0 || sampleX >= size || sampleY < 0 || sampleY >= size) {
          output.data[to + 3] = 0;
          continue;
        }
        const from = (sampleY * size + sampleX) * 4;
        output.data[to] = pixels[from];
        output.data[to + 1] = pixels[from + 1];
        output.data[to + 2] = pixels[from + 2];
        output.data[to + 3] = pixels[from + 3];
      }
    }
    context.putImageData(output, 0, 0);
    target.clearRect(0, 0, PAINT_SIZE, PAINT_SIZE);
    target.drawImage(bitmap, 0, 0, PAINT_SIZE, PAINT_SIZE);
    return true;
  };
}

function createLiquid(source: HTMLCanvasElement, canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const target = context;
  if (renderer === undefined) renderer = createRenderer();
  let fallback: Paint | null | undefined;
  const wakes: Wake[] = [];
  let frame = 0;

  function render(now: number) {
    frame = 0;
    while (wakes.length && now - wakes[0].time >= WAKE_DURATION) wakes.shift();
    if (!wakes.length) {
      canvas.removeAttribute("data-active");
      return;
    }

    const drawn = renderer?.draw(source, target, wakes, now);
    if (!drawn && fallback === undefined) fallback = createSoftwarePaint(source, target) ?? null;
    if (drawn || fallback?.(wakes, now)) {
      canvas.setAttribute("data-active", "");
      frame = requestAnimationFrame(render);
    }
  }

  return {
    push(point: Point, previous: Point | null) {
      const dx = previous ? point.x - previous.x : 0;
      const dy = previous ? point.y - previous.y : 0;
      const distance = Math.hypot(dx, dy);
      if (previous && distance < 0.011) return;

      // Sample across fast strokes so the wash stays connected between events.
      const samples = Math.max(1, Math.min(4, Math.ceil(distance / 0.09)));
      const speed = Math.min(distance * 2.7, 0.20) / Math.max(distance, 0.001);
      for (let i = 1; i <= samples; i++) {
        const fraction = i / samples;
        wakes.push({
          x: point.x - dx * (1 - fraction),
          y: point.y - dy * (1 - fraction),
          dx: dx * speed,
          dy: dy * speed,
          time: point.time
        });
      }
      if (wakes.length > WAKE_POINTS) wakes.splice(0, wakes.length - WAKE_POINTS);
      if (!frame) frame = requestAnimationFrame(render);
    },
    dispose() {
      cancelAnimationFrame(frame);
      renderer?.release(source);
      canvas.removeAttribute("data-active");
    }
  };
}

export const projectImageSizes = "(max-width: 600px) 44vw, (max-width: 1000px) 30vw, 400px";

type ProjectSandProps = {
  src?: string;
  title: string;
  reducedMotion: boolean;
  eager: boolean;
};

export function ProjectSand({ src, title, reducedMotion, eager }: ProjectSandProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<{ key: string; effect: ReturnType<typeof createLiquid> } | null>(null);
  const previous = useRef<Point | null>(null);
  const [brokenSrc, setBrokenSrc] = useState<string>();
  const [readySrc, setReadySrc] = useState<string>();
  const showImage = src && brokenSrc !== src;

  useEffect(() => () => {
    liquid.current?.effect?.dispose();
    liquid.current = null;
    previous.current = null;
  }, [reducedMotion, src, title]);

  function handleMove(event: PointerEvent<HTMLSpanElement>) {
    const image = imageRef.current;
    const wordmark = wordmarkRef.current;
    const canvas = canvasRef.current;
    if (reducedMotion || event.pointerType === "touch" || !canvas || (!image?.naturalWidth && !wordmark)) return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const width = event.currentTarget.clientWidth;
    const height = event.currentTarget.clientHeight;
    const key = `${image?.currentSrc ?? title}:${width}x${height}`;
    if (liquid.current?.key !== key) {
      liquid.current?.effect?.dispose();
      const bitmap = makeBitmap(image, wordmark, title, width, height);
      liquid.current = { key, effect: bitmap ? createLiquid(bitmap, canvas) : undefined };
      previous.current = null;
    }

    const point = {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
      time: performance.now()
    };
    liquid.current.effect?.push(point, previous.current);
    if (!previous.current || Math.hypot(point.x - previous.current.x, point.y - previous.current.y) >= 0.011) {
      previous.current = point;
    }
  }

  return (
    <span
      className={styles.tile}
      aria-hidden="true"
      onPointerMove={handleMove}
      onPointerLeave={() => { previous.current = null; }}
    >
      <canvas ref={canvasRef} className={styles.canvas} width={PAINT_SIZE} height={PAINT_SIZE} />
      {showImage && (
        <Image
          ref={imageRef}
          className={styles.image}
          loading={eager ? "eager" : "lazy"}
          data-ready={readySrc === src}
          onLoad={() => setReadySrc(src)}
          src={src}
          alt=""
          fill
          sizes={projectImageSizes}
          draggable={false}
          onError={() => setBrokenSrc(src)}
        />
      )}
      {(!showImage || readySrc !== src) && (
        <span ref={wordmarkRef} className={styles.wordmark}>{title}</span>
      )}
    </span>
  );
}
