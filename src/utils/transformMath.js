function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}
function computeScrollTelemetry(scrollY, prevScrollY, maxScroll, dtMs) {
  const safeMax = Math.max(1, maxScroll);
  const progress = clamp(scrollY / safeMax, 0, 1);
  const delta = scrollY - prevScrollY;
  const safeDt = Math.max(8, dtMs);
  const rawVelocity = delta / safeDt;
  const velocity = clamp(rawVelocity * 0.45, -1, 1);
  let direction = "idle";
  if (delta > 0.5) direction = "down";
  else if (delta < -0.5) direction = "up";
  return { progress, direction, velocity };
}
function computeBidirectionalCardTransform(viewportRatio, direction, velocity, reducedMotion = false) {
  if (reducedMotion) {
    return { rotateX: 0, translateY: 0, scale: 1, opacity: 1 };
  }
  const r = clamp(viewportRatio, 0, 1);
  const centerDist = Math.abs(r - 0.5) * 2;
  const baseScale = 1 - centerDist * 0.035;
  const velocityTilt = clamp(velocity * 5.5, -6, 6);
  const directionalLift = direction === "up" ? -Math.abs(velocity) * 8 : Math.abs(velocity) * 4;
  const edgeTilt = (0.5 - r) * 4.5;
  return {
    rotateX: Number(clamp(edgeTilt + velocityTilt, -8, 8).toFixed(2)),
    translateY: Number(clamp(directionalLift, -10, 10).toFixed(2)),
    scale: Number(clamp(baseScale, 0.94, 1).toFixed(4)),
    opacity: Number(clamp(1 - Math.max(0, centerDist - 0.72) * 0.65, 0.78, 1).toFixed(3))
  };
}
function computeTransformingSetCardPose(index, total, stage) {
  const safeTotal = Math.max(1, total);
  const centerIdx = (safeTotal - 1) / 2;
  const offset = index - centerIdx;
  switch (stage) {
    case "stack":
      return {
        x: offset * 14,
        y: index * 10,
        z: -index * 28,
        rotateY: offset * 3,
        rotateZ: offset * 1.5,
        scale: Number((1 - index * 0.03).toFixed(3))
      };
    case "fan":
      return {
        x: offset * 18,
        y: Math.abs(offset) * 14,
        z: -Math.abs(offset) * 32,
        rotateY: offset * -11,
        rotateZ: offset * 3.5,
        scale: Number((1 - Math.abs(offset) * 0.04).toFixed(3))
      };
    case "blueprint":
      return {
        x: 0,
        y: offset * -4,
        z: 16,
        rotateY: 0,
        rotateZ: 0,
        scale: 1
      };
    case "grid":
    default:
      return {
        x: 0,
        y: 0,
        z: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1
      };
  }
}
function stageFromScrollProgress(progress) {
  const p = clamp(progress, 0, 1);
  if (p < 0.25) return "stack";
  if (p < 0.55) return "grid";
  if (p < 0.82) return "fan";
  return "blueprint";
}
export {
  clamp,
  computeBidirectionalCardTransform,
  computeScrollTelemetry,
  computeTransformingSetCardPose,
  stageFromScrollProgress
};
