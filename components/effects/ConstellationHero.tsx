"use client";

import { useEffect, useRef, useCallback } from "react";

interface Node {
  x: number;
  y: number;
  name: string;
  memberCount: number;
  baseX: number;
  baseY: number;
  driftOffset: number;
  driftSpeed: number;
  twinklePhase: number;
  twinkleSpeed: number;
  radius: number;
  active: boolean;
}

interface Edge {
  from: number;
  to: number;
  progress: number;
  targetProgress: number;
  delay: number;
  length: number;
}

const TOWN_DATA = [
  { name: "Britstown", xPct: 50, yPct: 55, memberCount: 28, isHome: true },
  { name: "De Aar", xPct: 63, yPct: 42, memberCount: 34 },
  { name: "Hanover", xPct: 38, yPct: 38, memberCount: 12 },
  { name: "Victoria West", xPct: 28, yPct: 50, memberCount: 18 },
  { name: "Richmond", xPct: 33, yPct: 63, memberCount: 9 },
  { name: "Hopetown", xPct: 70, yPct: 32, memberCount: 15 },
  { name: "Strydenburg", xPct: 57, yPct: 68, memberCount: 7 },
  { name: "Carnarvon", xPct: 19, yPct: 34, memberCount: 22 },
  { name: "Loxton", xPct: 26, yPct: 61, memberCount: 6 },
  { name: "Williston", xPct: 14, yPct: 47, memberCount: 8 },
  { name: "Petrusville", xPct: 74, yPct: 50, memberCount: 5 },
  { name: "Vosburg", xPct: 43, yPct: 27, memberCount: 11 },
];

const CONNECTION_RADIUS_PCT = 28;
const CURSOR_INFLUENCE_RADIUS = 140;

export function ConstellationHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const edgesRef = useRef<Edge[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(Date.now());
  const reducedMotion = useRef(false);

  const initNodes = useCallback((width: number, height: number) => {
    const isMobile = width < 640;
    const towns = isMobile ? TOWN_DATA.slice(0, 8) : TOWN_DATA;

    nodesRef.current = towns.map((t, i) => ({
      x: (t.xPct / 100) * width,
      y: (t.yPct / 100) * height,
      baseX: (t.xPct / 100) * width,
      baseY: (t.yPct / 100) * height,
      name: t.name,
      memberCount: t.memberCount,
      driftOffset: Math.random() * Math.PI * 2,
      driftSpeed: 0.0003 + Math.random() * 0.0002,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.001 + Math.random() * 0.0015,
      radius: t.isHome ? 5 : 3.5,
      active: t.isHome ?? false,
    }));

    // Build edges between nearby nodes
    const edges: Edge[] = [];
    const radiusPx = (CONNECTION_RADIUS_PCT / 100) * Math.min(width, height);
    let edgeIndex = 0;
    for (let i = 0; i < nodesRef.current.length; i++) {
      for (let j = i + 1; j < nodesRef.current.length; j++) {
        const a = nodesRef.current[i];
        const b = nodesRef.current[j];
        const dist = Math.hypot(a.baseX - b.baseX, a.baseY - b.baseY);
        if (dist < radiusPx) {
          edges.push({
            from: i,
            to: j,
            progress: 0,
            targetProgress: 1,
            delay: edgeIndex * 80,
            length: dist,
          });
          edgeIndex++;
        }
      }
    }
    edgesRef.current = edges;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const now = Date.now();
    const elapsed = now - startTimeRef.current;
    const { width, height } = canvas;

    ctx.clearRect(0, 0, width, height);

    const nodes = nodesRef.current;
    const edges = edgesRef.current;
    const mouse = mouseRef.current;

    // Find nearest node to cursor
    let nearestIdx = -1;
    let nearestDist = CURSOR_INFLUENCE_RADIUS;
    nodes.forEach((n, i) => {
      const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (d < nearestDist) {
        nearestDist = d;
        nearestIdx = i;
      }
    });

    if (!reducedMotion.current) {
      // Update node positions — drift + cursor magnetism
      nodes.forEach((n, i) => {
        const t = elapsed * n.driftSpeed + n.driftOffset;
        n.x = n.baseX + Math.sin(t) * 3;
        n.y = n.baseY + Math.cos(t * 0.7) * 2;

        // Cursor magnetism on nearest node
        if (i === nearestIdx && nearestDist < CURSOR_INFLUENCE_RADIUS) {
          const pull = 1 - nearestDist / CURSOR_INFLUENCE_RADIUS;
          n.x += (mouse.x - n.x) * pull * 0.12;
          n.y += (mouse.y - n.y) * pull * 0.12;
        }
      });

      // Advance edge draw progress
      edges.forEach((e) => {
        if (elapsed > e.delay) {
          const drawElapsed = elapsed - e.delay;
          e.progress = Math.min(1, drawElapsed / 900);
        }
      });
    } else {
      edges.forEach((e) => { e.progress = 1; });
    }

    // Draw edges
    edges.forEach((e) => {
      if (e.progress <= 0) return;
      const a = nodes[e.from];
      const b = nodes[e.to];
      const isNearEdge = e.from === nearestIdx || e.to === nearestIdx;

      const endX = a.x + (b.x - a.x) * e.progress;
      const endY = a.y + (b.y - a.y) * e.progress;

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(endX, endY);

      if (isNearEdge) {
        ctx.strokeStyle = `rgba(217, 116, 58, ${0.5 * e.progress})`;
        ctx.lineWidth = 1.2;
        ctx.shadowColor = "rgba(217, 116, 58, 0.3)";
        ctx.shadowBlur = 8;
      } else {
        ctx.strokeStyle = `rgba(49, 44, 102, ${0.7 * e.progress})`;
        ctx.lineWidth = 0.8;
        ctx.shadowBlur = 0;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    });

    // Draw nodes
    nodes.forEach((n, i) => {
      const twinkle =
        0.5 + 0.5 * Math.sin(elapsed * n.twinkleSpeed + n.twinklePhase);
      const isNearest = i === nearestIdx;
      const isHome = i === 0;

      const baseAlpha = reducedMotion.current ? 1 : 0.4 + 0.6 * twinkle;

      if (isNearest || isHome) {
        // Outer glow ring
        const ringColor = isHome
          ? `rgba(217, 116, 58, ${0.2 * baseAlpha})`
          : `rgba(244, 199, 114, ${0.25 * baseAlpha})`;
        const gradient = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 18);
        gradient.addColorStop(0, ringColor);
        gradient.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(n.x, n.y, 18, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Pulse ring for home node
        if (isHome) {
          const pulseR = 8 + 6 * ((elapsed % 2000) / 2000);
          const pulseAlpha = 1 - (elapsed % 2000) / 2000;
          ctx.beginPath();
          ctx.arc(n.x, n.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(217, 116, 58, ${pulseAlpha * 0.4})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Node dot
      const r = n.radius;
      const color = isHome
        ? `rgba(217, 116, 58, ${baseAlpha})`
        : isNearest
        ? `rgba(244, 199, 114, ${baseAlpha})`
        : `rgba(244, 241, 234, ${0.3 + 0.5 * twinkle})`;

      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.shadowColor = isHome
        ? "rgba(217,116,58,0.8)"
        : isNearest
        ? "rgba(244,199,114,0.8)"
        : "rgba(244,241,234,0.2)";
      ctx.shadowBlur = isHome || isNearest ? 12 : 4;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Tooltip on nearest node
      if (isNearest && nearestDist < CURSOR_INFLUENCE_RADIUS) {
        const label = `◦ ${n.name.toUpperCase()} · ${n.memberCount} MEMBERS`;
        ctx.font = `500 10px "Geist Mono", monospace`;
        ctx.letterSpacing = "0.12em";
        const textW = ctx.measureText(label).width + 16;
        const bx = n.x - textW / 2;
        const by = n.y - r - 28;

        ctx.fillStyle = "rgba(19, 19, 27, 0.92)";
        ctx.beginPath();
        ctx.roundRect(bx, by, textW, 20, 4);
        ctx.fill();

        ctx.strokeStyle = "rgba(244, 199, 114, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.fillStyle = "rgba(244, 199, 114, 0.9)";
        ctx.textAlign = "center";
        ctx.fillText(label, n.x, by + 13);
        ctx.textAlign = "left";
      }
    });

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initNodes(canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    const handleMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };
    const handleTouch = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    };

    canvas.addEventListener("mousemove", handleMouse);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    canvas.addEventListener("touchmove", handleTouch, { passive: true });

    startTimeRef.current = Date.now();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouse);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      canvas.removeEventListener("touchmove", handleTouch);
      cancelAnimationFrame(rafRef.current);
    };
  }, [draw, initNodes]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
