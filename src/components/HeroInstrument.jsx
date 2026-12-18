import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  computeSyncedSolvedTotal,
  computeTopicMastery
} from "../utils/dsa";

const MODES = [
  { id: "wave", label: "Wave" },
  { id: "pulse", label: "Pulse" },
  { id: "map", label: "Map" }
];

const ARCHITECTURE_NODES = [
  { id: "ui", x: 82, y: 76, title: "UI", sub: "React", caption: "UI / REACT · COMPONENT BOUNDARIES" },
  { id: "state", x: 250, y: 184, title: "State", sub: "Cache", caption: "STATE / CACHE · INVALIDATE WITH INTENT" },
  { id: "api", x: 414, y: 80, title: "API", sub: "Layer", caption: "API LAYER · VALIDATED CONTRACTS" },
  { id: "data", x: 562, y: 186, title: "Data", sub: "Edge", caption: "DATA / EDGE · DURABLE BY DESIGN" }
];

const ARCHITECTURE_PATHS = [
  { from: "ui", to: "state", d: "M 99 88 C 146 96, 182 151, 232 171" },
  { from: "state", to: "api", d: "M 270 171 C 320 151, 365 103, 396 89" },
  { from: "api", to: "data", d: "M 433 92 C 482 105, 520 161, 545 177" }
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function createGrid(width, height, spacing = 34) {
  const cols = Math.max(4, Math.floor(width / spacing));
  const rows = Math.max(4, Math.floor(height / spacing));
  const stepX = width / cols;
  const stepY = height / rows;
  const points = [];

  for (let row = 0; row <= rows; row++) {
    for (let col = 0; col <= cols; col++) {
      points.push({
        index: row * (cols + 1) + col,
        row,
        col,
        x: col * stepX,
        y: row * stepY
      });
    }
  }

  return { cols: cols + 1, rows: rows + 1, points };
}

function nearestPoint(points, x, y) {
  let closest = points[0];
  let closestDistance = Infinity;

  for (const point of points) {
    const distance = (point.x - x) ** 2 + (point.y - y) ** 2;
    if (distance < closestDistance) {
      closest = point;
      closestDistance = distance;
    }
  }

  return closest;
}

function createBfsWave(grid, source, startedAt) {
  const target = nearestPoint(grid.points, grid.points.at(-1).x * 0.82, grid.points.at(-1).y * 0.5);
  const parent = new Int32Array(grid.points.length).fill(-1);
  const visited = [];
  const queue = [source.index];
  const seen = new Set(queue);
  let head = 0;

  while (head < queue.length) {
    const current = queue[head++];
    const point = grid.points[current];
    visited.push(current);
    if (current === target.index) break;

    const neighbors = [
      point.col < grid.cols - 1 ? current + 1 : -1,
      point.row < grid.rows - 1 ? current + grid.cols : -1,
      point.col > 0 ? current - 1 : -1,
      point.row > 0 ? current - grid.cols : -1
    ];

    for (const neighbor of neighbors) {
      if (neighbor < 0 || seen.has(neighbor)) continue;
      seen.add(neighbor);
      parent[neighbor] = current;
      queue.push(neighbor);
    }
  }

  const path = [];
  for (let point = target.index; point !== -1; point = parent[point]) {
    path.push(point);
    if (point === source.index) break;
  }
  path.reverse();

  return {
    visited,
    path,
    pathNodes: new Set(path),
    source: source.index,
    target: target.index,
    startedAt,
    stepMs: 22
  };
}

function CanvasInstrument({
  mode,
  topics,
  isDark,
  reducedMotion,
  trigger,
  onWaveStats,
  onActiveTopic,
  onTopicSelect
}) {
  const canvasRef = useRef(null);
  const hoveredTopicRef = useRef(null);
  const waveNodeRef = useRef(-1);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      setUnavailable(true);
      return;
    }
    setUnavailable(false);

    let width = 0;
    let height = 0;
    let frameId = 0;
    let visible = !document.hidden;
    let hiddenAt = 0;
    let wave = null;
    let grid = createGrid(1, 1);
    let pulseStartedAt = performance.now();
    let nextAutonomousWaveAt = pulseStartedAt + 3000;
    let autonomousIndex = 0;

    const palette = isDark
      ? {
          ink: "rgba(243, 242, 238, 0.28)",
          faintInk: "rgba(243, 242, 238, 0.12)",
          muted: "#9A9891",
          coral: "#FF5C3A",
          emerald: "#22C55E",
          hairline: "rgba(243, 242, 238, 0.12)"
        }
      : {
          ink: "rgba(20, 20, 22, 0.27)",
          faintInk: "rgba(20, 20, 22, 0.11)",
          muted: "#5C5B57",
          coral: "#E5482B",
          emerald: "#15803D",
          hairline: "rgba(20, 20, 22, 0.12)"
        };

    const reportWave = (nextWave) => {
      wave = nextWave;
      onWaveStats({ visited: nextWave.visited.length, path: nextWave.path.length });
    };

    const startWave = (source, now = performance.now()) => {
      if (!grid.points.length) return;
      reportWave(createBfsWave(grid, source, now));
      draw(now);
      scheduleFrame();
    };

    const drawGrid = () => {
      context.strokeStyle = palette.faintInk;
      context.lineWidth = 0.65;
      context.beginPath();
      for (let col = 0; col < grid.cols; col++) {
        const x = col * width / (grid.cols - 1);
        context.moveTo(x, 0);
        context.lineTo(x, height);
      }
      for (let row = 0; row < grid.rows; row++) {
        const y = row * height / (grid.rows - 1);
        context.moveTo(0, y);
        context.lineTo(width, y);
      }
      context.stroke();

      context.fillStyle = palette.ink;
      for (const point of grid.points) {
        context.beginPath();
        context.arc(point.x, point.y, 1.05, 0, Math.PI * 2);
        context.fill();
      }
    };

    const drawWave = (now) => {
      drawGrid();
      if (!wave) return;

      wave.visited.forEach((pointIndex, order) => {
        const age = now - wave.startedAt - order * wave.stepMs;
        if (age < 0 || age > 1200) return;
        const point = grid.points[pointIndex];
        const opacity = Math.exp(-age / 420);
        context.globalAlpha = opacity;
        context.fillStyle = wave.pathNodes.has(pointIndex) ? palette.coral : palette.muted;
        context.beginPath();
        context.arc(point.x, point.y, wave.pathNodes.has(pointIndex) ? 2.7 : 2.2, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;

      const target = grid.points[wave.target];
      if (target) {
        context.strokeStyle = palette.coral;
        context.lineWidth = 1;
        context.beginPath();
        context.arc(target.x, target.y, 5, 0, Math.PI * 2);
        context.stroke();
        context.fillStyle = palette.coral;
        context.beginPath();
        context.arc(target.x, target.y, 1.5, 0, Math.PI * 2);
        context.fill();
      }
    };

    const getTopicNodes = () => {
      const topY = height * 0.39;
      const bottomY = height * 0.70;
      return topics.map((topic, index) => {
        const positions = [
          [0.18, topY],
          [0.5, topY],
          [0.82, topY],
          [0.34, bottomY],
          [0.66, bottomY]
        ];
        return {
          ...topic,
          x: width * positions[index % positions.length][0],
          y: positions[index % positions.length][1],
          index
        };
      });
    };

    const handleCanvasMove = (event) => {
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;

      if (mode === "wave") {
        const point = nearestPoint(grid.points, x, y);
        if (point.index !== waveNodeRef.current) {
          waveNodeRef.current = point.index;
          onActiveTopic(null);
          startWave(point);
        }
        return;
      }

      const node = getTopicNodes().find((item) => Math.hypot(item.x - x, item.y - y) < 34);
      const nextTopic = node?.topic ?? null;
      if (hoveredTopicRef.current !== nextTopic) {
        hoveredTopicRef.current = nextTopic;
        onActiveTopic(nextTopic);
        draw(performance.now());
      }
    };

    const handleCanvasDown = (event) => {
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;

      if (mode === "wave") {
        startWave(nearestPoint(grid.points, x, y));
        return;
      }

      const node = getTopicNodes().find((item) => Math.hypot(item.x - x, item.y - y) < 34);
      if (node) onTopicSelect(node.topic);
    };

    const handleCanvasLeave = () => {
      hoveredTopicRef.current = null;
      waveNodeRef.current = -1;
      onActiveTopic(null);
      if (mode === "pulse") draw(performance.now());
    };

    const drawPulse = (now) => {
      drawGrid();
      const nodes = getTopicNodes();
      if (!nodes.length) {
        context.textAlign = "left";
        context.fillStyle = palette.muted;
        context.font = "10px 'JetBrains Mono', monospace";
        context.fillText("NO TOPIC DATA", 2, 20);
        context.fillText("LOG A QUESTION TO BEGIN", 2, 42);
        return;
      }

      const hovered = hoveredTopicRef.current;

      context.textAlign = "left";
      context.fillStyle = palette.muted;
      context.font = "10px 'JetBrains Mono', monospace";
      context.fillText("TOPIC MASTERY", 2, 17);

      const links = [[0, 3], [1, 3], [1, 4], [2, 4]];
      context.strokeStyle = palette.hairline;
      context.lineWidth = 0.8;
      context.beginPath();
      for (const [from, to] of links) {
        context.moveTo(nodes[from].x, nodes[from].y);
        context.lineTo(nodes[to].x, nodes[to].y);
      }
      context.stroke();

      nodes.forEach((node, index) => {
        const entrance = reducedMotion ? 1 : clamp((now - pulseStartedAt - index * 120) / 480, 0, 1);
        const eased = 1 - (1 - entrance) ** 3;
        const breathing = reducedMotion ? 1 : 1 + Math.sin(now / 900 + index) * 0.025;
        const radius = (15 + node.percentage * 0.035) * eased * breathing;
        const color = node.percentage >= 78 ? palette.emerald : palette.coral;
        const isHovered = hovered === node.topic;

        context.globalAlpha = 0.14 + eased * 0.28;
        context.fillStyle = color;
        context.beginPath();
        context.arc(node.x, node.y, radius + (isHovered ? 7 : 3), 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 1;

        context.strokeStyle = color;
        context.lineWidth = isHovered ? 1.6 : 1;
        context.beginPath();
        context.arc(node.x, node.y, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * node.percentage / 100);
        context.stroke();

        context.fillStyle = isHovered ? color : palette.ink;
        context.beginPath();
        context.arc(node.x, node.y, 2, 0, Math.PI * 2);
        context.fill();

        context.textAlign = "center";
        context.fillStyle = isHovered ? color : palette.muted;
        context.font = `${isHovered ? "600 " : ""}10px 'JetBrains Mono', monospace`;
        context.fillText(node.topic.toUpperCase(), node.x, node.y + radius + 19, Math.max(72, width * 0.26));
        context.fillStyle = palette.muted;
        context.font = "9px 'JetBrains Mono', monospace";
        context.fillText(`${node.solvedCount} / ${node.totalCount}`, node.x, node.y + radius + 33);
      });

      context.globalAlpha = 1;
    };

    function draw(now) {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      if (mode === "wave") drawWave(now);
      else drawPulse(now);
    }

    function scheduleFrame() {
      if (!frameId && visible) frameId = requestAnimationFrame(animate);
    }

    function animate(now) {
      frameId = 0;
      if (!visible) return;

      if (mode === "wave" && !reducedMotion && now >= nextAutonomousWaveAt) {
        const row = Math.floor(grid.rows / 2) + (autonomousIndex % 3) - 1;
        const source = grid.points[clamp(row, 0, grid.rows - 1) * grid.cols + (autonomousIndex % 2 ? grid.cols - 2 : 1)];
        autonomousIndex++;
        reportWave(createBfsWave(grid, source, now));
        nextAutonomousWaveAt = now + 3100;
      }

      draw(now);
      const waveDuration = wave ? wave.visited.length * wave.stepMs + 1200 : 0;
      const activeWave = mode === "wave" && wave && now - wave.startedAt < waveDuration;
      if (!reducedMotion || activeWave) scheduleFrame();
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      if (bounds.width === width && bounds.height === height) return;
      const previousSource = wave && grid.points[wave.source];
      const elapsed = wave ? performance.now() - wave.startedAt : 0;
      const previousWidth = width;
      const previousHeight = height;
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      grid = createGrid(width, height);
      if (previousSource && mode === "wave") {
        const source = nearestPoint(
          grid.points,
          previousWidth ? previousSource.x / previousWidth * width : width / 2,
          previousHeight ? previousSource.y / previousHeight * height : height / 2
        );
        wave = createBfsWave(grid, source, performance.now() - elapsed);
        onWaveStats({ visited: wave.visited.length, path: wave.path.length });
      }
      draw(performance.now());
      if (!reducedMotion) scheduleFrame();
    };

    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handleCanvasMove);
    canvas.addEventListener("pointerdown", handleCanvasDown);
    canvas.addEventListener("pointerleave", handleCanvasLeave);
    const onVisibilityChange = () => {
      visible = !document.hidden;
      if (!visible && frameId) {
        hiddenAt = performance.now();
        cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (visible) {
        const now = performance.now();
        const pausedDuration = hiddenAt ? now - hiddenAt : 0;
        if (wave) wave.startedAt += pausedDuration;
        pulseStartedAt += pausedDuration;
        nextAutonomousWaveAt += pausedDuration;
        hiddenAt = 0;
        draw(now);
        scheduleFrame();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();

    const now = performance.now();
    pulseStartedAt = now;
    if (mode === "wave" && (!reducedMotion || trigger > 0)) {
      const source = nearestPoint(grid.points, width * 0.16, height * 0.5);
      reportWave(createBfsWave(grid, source, now));
    }
    if (mode === "pulse") draw(now);
    if (!reducedMotion) scheduleFrame();

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("pointermove", handleCanvasMove);
      canvas.removeEventListener("pointerdown", handleCanvasDown);
      canvas.removeEventListener("pointerleave", handleCanvasLeave);
    };
  }, [isDark, mode, onActiveTopic, onTopicSelect, onWaveStats, reducedMotion, topics, trigger]);

  return <>
    <canvas
      ref={canvasRef}
      role="img"
      aria-hidden={unavailable}
      aria-label={mode === "wave" ? "Interactive BFS pathfinding grid" : "Interactive DSA mastery and streak lattice"}
      className={`dg03-instrument-canvas ${mode === "wave" ? "cursor-crosshair" : "cursor-pointer"}`}
      style={{ visibility: unavailable ? "hidden" : "visible" }}
    />
    {unavailable && <div
      role="img"
      aria-label="Canvas preview unavailable"
      className="dg03-instrument-fallback absolute inset-0 flex flex-col items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]"
    >
      <span>{mode === "wave" ? "Algorithmic pathfinding" : "DSA mastery lattice"}</span>
      <span className="text-[var(--accent-primary)]">Canvas preview unavailable</span>
    </div>}
  </>;
}

function ArchitectureMap({ isDark, reducedMotion, activeNode, onActiveNode }) {
  const ink = isDark ? "rgba(243, 242, 238, 0.34)" : "rgba(20, 20, 22, 0.32)";
  const muted = isDark ? "#9A9891" : "#5C5B57";
  const coral = isDark ? "#FF5C3A" : "#E5482B";

  return <svg
    className="dg03-instrument-map"
    viewBox="0 0 640 270"
    role="group"
    aria-label="System architecture flow from user interface to data edge"
  >
    <defs>
      <filter id="instrument-signal-soft">
        <feGaussianBlur stdDeviation="1.5" />
      </filter>
    </defs>
    {ARCHITECTURE_PATHS.map((path) => {
      const connected = activeNode === path.from || activeNode === path.to;
      return <path
        key={`${path.from}-${path.to}`}
        d={path.d}
        fill="none"
        stroke={connected ? coral : ink}
        strokeWidth={connected ? 1.3 : 0.8}
        strokeDasharray={connected ? "3 5" : "none"}
        className="dg03-map-path"
      />;
    })}
    {!reducedMotion && ARCHITECTURE_PATHS.map((path, index) => <circle
      key={`packet-${path.from}`}
      r="2.5"
      fill={coral}
      filter="url(#instrument-signal-soft)"
    >
      <animateMotion
        dur={`${3.2 + index * 0.45}s`}
        begin={`${index * 0.65}s`}
        repeatCount="indefinite"
        path={path.d}
      />
    </circle>)}
    {ARCHITECTURE_NODES.map((node) => {
      const focused = activeNode === node.id;
      return <g
        key={node.id}
        tabIndex="0"
        role="group"
        aria-label={`${node.title}, ${node.sub}`}
        onMouseEnter={() => onActiveNode(node.id)}
        onMouseLeave={() => onActiveNode(null)}
        onFocus={() => onActiveNode(node.id)}
        onBlur={() => onActiveNode(null)}
        className="dg03-map-node"
      >
        <circle cx={node.x} cy={node.y} r={focused ? 17 : 14} fill="none" stroke={focused ? coral : ink} strokeWidth={focused ? 1.2 : 0.8} />
        <circle cx={node.x} cy={node.y} r="3" fill={focused ? coral : muted} />
        <text x={node.x} y={node.y + 34} textAnchor="middle" fill={focused ? coral : muted} className="dg03-map-label">
          {node.title.toUpperCase()} / {node.sub.toUpperCase()}
        </text>
      </g>;
    })}
  </svg>;
}

function HeroInstrument({
  mode = "wave",
  onModeChange,
  problems = [],
  onNavigate
}) {
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const [trigger, setTrigger] = useState(0);
  const [isDark, setIsDark] = useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("dark"));
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const [activeTopic, setActiveTopic] = useState(null);
  const [activeMapNode, setActiveMapNode] = useState(null);
  const [waveStats, setWaveStats] = useState({ visited: 0, path: 0 });

  const topicProblems = Array.isArray(problems) ? problems : [];
  const topics = useMemo(() => computeTopicMastery(topicProblems), [topicProblems]);
  const activeTopicData = topics.find((topic) => topic.topic === activeTopic);
  const solvedTotal = computeSyncedSolvedTotal(topicProblems);
  const activeMapCaption = ARCHITECTURE_NODES.find((node) => node.id === activeMapNode)?.caption;
  const triggerLabel = mode === "wave" ? "Trigger pathfinding wave" : mode === "pulse" ? "Reset mastery lattice" : "Replay architecture signal";
  const handleTopicSelect = useCallback((topic) => {
    if (topic) onNavigate("/tracker");
  }, [onNavigate]);

  useEffect(() => {
    const updateTheme = () => setIsDark(document.documentElement.classList.contains("dark"));
    const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(Boolean(mediaQuery?.matches));
    const observer = new MutationObserver(updateTheme);

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    mediaQuery?.addEventListener("change", updateMotion);
    updateTheme();
    updateMotion();

    return () => {
      observer.disconnect();
      mediaQuery?.removeEventListener("change", updateMotion);
    };
  }, []);

  const handlePointerMove = (event) => {
    if (reducedMotion || !window.matchMedia?.("(pointer: fine)").matches) return;
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const rotateX = clamp(-y * 5, -2.5, 2.5);
    const rotateY = clamp(x * 5, -2.5, 2.5);
    if (panelRef.current) {
      panelRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
  };

  const resetPerspective = () => {
    if (panelRef.current) panelRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  useEffect(() => {
    if (reducedMotion && panelRef.current) {
      panelRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    }
  }, [reducedMotion]);

  const handleModeChange = (nextMode) => {
    onModeChange?.(nextMode);
    setActiveTopic(null);
    setActiveMapNode(null);
    if (nextMode === "wave") setWaveStats({ visited: 0, path: 0 });
  };

  const handleTrigger = () => {
    setTrigger((current) => current + 1);
    setActiveTopic(null);
    setActiveMapNode(null);
  };

  return <section
    ref={stageRef}
    aria-label="Interactive engineering instrument"
    className="dg03-hero-instrument relative min-w-0"
    onPointerMove={handlePointerMove}
    onPointerLeave={resetPerspective}
  >
    <div
      ref={panelRef}
      key={`${mode}-${trigger}`}
      className="dg03-instrument-panel absolute inset-x-0 top-0 bottom-[78px]"
    >
      {mode === "map"
        ? <ArchitectureMap
            isDark={isDark}
            reducedMotion={reducedMotion}
            activeNode={activeMapNode}
            onActiveNode={setActiveMapNode}
          />
        : <CanvasInstrument
            mode={mode}
            topics={topics}
            isDark={isDark}
            reducedMotion={reducedMotion}
            trigger={trigger}
            onWaveStats={setWaveStats}
            onActiveTopic={setActiveTopic}
            onTopicSelect={handleTopicSelect}
          />}
    </div>

    <div aria-live="polite" className="dg03-instrument-readout absolute inset-x-0 bottom-[43px] min-h-5 flex items-center font-mono text-[9px] sm:text-[11px] leading-5 tracking-[0.04em] tabular-nums text-[var(--text-secondary)]">
      {mode === "wave" && <>
        <span className="truncate">ALGO: BFS · VISITED: {waveStats.visited} · PATH: {waveStats.path} · CLICK TO PING</span>
      </>}
      {mode === "pulse" && (activeTopicData
        ? <span className="truncate text-[var(--accent-primary)]">{activeTopicData.topic.toUpperCase()} · {activeTopicData.solvedCount} / {activeTopicData.totalCount} SOLVED · CLICK TO OPEN TRACKER</span>
        : solvedTotal
          ? <span className="truncate">DSA: {solvedTotal} SOLVED · HOVER TO INSPECT</span>
          : <span className="truncate">DSA TRACKER · READY TO LOG YOUR FIRST PROBLEM</span>)}
      {mode === "map" && <span className="truncate">{activeMapCaption ?? "SYSTEM FLOW · UI → STATE → API → DATA EDGE"}</span>}
    </div>

    <div className="dg03-instrument-rail absolute inset-x-0 bottom-0 flex items-center gap-2">
      <div role="tablist" aria-label="Engineering instrument modes" className="relative isolate flex-1 grid grid-cols-3">
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-1/3 h-0.5 rounded-full bg-[var(--accent-primary)] transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${MODES.findIndex((item) => item.id === mode) * 100}%)` }}
        />
        {MODES.map((item) => <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={mode === item.id}
          onClick={() => handleModeChange(item.id)}
          className={`relative z-10 py-3 px-2 text-left font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${mode === item.id ? "text-[var(--accent-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
        >
          {item.label}
        </button>)}
      </div>
      <span aria-hidden="true" className="h-5 w-px bg-[var(--border-hairline)] shrink-0" />
      <button
        type="button"
        aria-label={triggerLabel}
        title={triggerLabel}
        onClick={handleTrigger}
        className="shrink-0 p-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </div>
  </section>;
}

export { HeroInstrument };
