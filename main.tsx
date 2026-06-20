import { useEffect, useRef, useCallback } from "react";
import { useAppContext } from "@/App";

interface Blob {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: [number, number, number];
}

const CAPABILITY_COLORS: Record<string, [number, number, number]> = {
  architecture: [200, 217, 232],
  robotics: [216, 228, 210],
  power: [244, 230, 190],
  safety: [232, 200, 200],
  signals: [226, 212, 232],
  control: [240, 217, 200],
  plc: [200, 217, 232],
  sensors: [216, 228, 210],
  docs: [244, 230, 190],
  code: [232, 200, 200],
};

const BASE_COLORS: [number, number, number][] = [
  [200, 217, 232],
  [216, 228, 210],
  [244, 230, 190],
  [232, 200, 200],
  [226, 212, 232],
  [240, 217, 200],
];

export default function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { activeCapability } = useAppContext();
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetColorRef = useRef<[number, number, number]>([246, 239, 232]);
  const currentColorRef = useRef<[number, number, number]>([246, 239, 232]);
  const blobsRef = useRef<Blob[]>([]);
  const animIdRef = useRef<number>(0);
  const isActiveRef = useRef(true);

  // CORREÇÃO: atualiza cor alvo quando capability muda — sem re-criar o loop
  useEffect(() => {
    if (activeCapability && CAPABILITY_COLORS[activeCapability]) {
      targetColorRef.current = CAPABILITY_COLORS[activeCapability];
    } else {
      targetColorRef.current = [246, 239, 232];
    }
  }, [activeCapability]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isActiveRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Interpola cor de fundo
    const cur = currentColorRef.current;
    const tgt = targetColorRef.current;
    cur[0] += (tgt[0] - cur[0]) * 0.03;
    cur[1] += (tgt[1] - cur[1]) * 0.03;
    cur[2] += (tgt[2] - cur[2]) * 0.03;

    ctx.fillStyle = `rgb(${Math.round(cur[0])},${Math.round(cur[1])},${Math.round(cur[2])})`;
    ctx.fillRect(0, 0, w, h);

    // Atualiza e desenha blobs
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    blobsRef.current.forEach((blob) => {
      blob.x += blob.vx + (mx - 0.5) * 0.0003;
      blob.y += blob.vy + (my - 0.5) * 0.0003;

      if (blob.x < -blob.r) blob.x = 1 + blob.r;
      if (blob.x > 1 + blob.r) blob.x = -blob.r;
      if (blob.y < -blob.r) blob.y = 1 + blob.r;
      if (blob.y > 1 + blob.r) blob.y = -blob.r;

      const grd = ctx.createRadialGradient(
        blob.x * w,
        blob.y * h,
        0,
        blob.x * w,
        blob.y * h,
        blob.r * Math.max(w, h)
      );
      const [r, g, b] = blob.color;
      grd.addColorStop(0, `rgba(${r},${g},${b},0.35)`);
      grd.addColorStop(1, `rgba(${r},${g},${b},0)`);

      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);
    });

    animIdRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    isActiveRef.current = true;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", handleMouse);

    // Inicializa blobs
    blobsRef.current = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.2 + Math.random() * 0.25,
      vx: (Math.random() - 0.5) * 0.0003,
      vy: (Math.random() - 0.5) * 0.0003,
      color: BASE_COLORS[i % BASE_COLORS.length],
    }));

    // Inicia loop
    animIdRef.current = requestAnimationFrame(draw);

    // CORREÇÃO: cleanup completo evita memory leaks e duplo render no StrictMode
    return () => {
      isActiveRef.current = false;
      cancelAnimationFrame(animIdRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
