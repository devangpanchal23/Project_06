import test from "node:test";
import assert from "node:assert/strict";
import {
  computeBidirectionalCardTransform,
  computeScrollTelemetry,
  computeTransformingSetCardPose,
  stageFromScrollProgress
} from "./transformMath.js";
test("computeScrollTelemetry tracks up, down, and idle directions accurately", () => {
  const down = computeScrollTelemetry(400, 300, 1e3, 16);
  assert.equal(down.direction, "down");
  assert.equal(down.progress, 0.4);
  assert.ok(down.velocity > 0 && down.velocity <= 1);
  const up = computeScrollTelemetry(250, 350, 1e3, 16);
  assert.equal(up.direction, "up");
  assert.equal(up.progress, 0.25);
  assert.ok(up.velocity < 0 && up.velocity >= -1);
  const idle = computeScrollTelemetry(250, 250, 1e3, 16);
  assert.equal(idle.direction, "idle");
  assert.equal(idle.velocity, 0);
});
test("computeBidirectionalCardTransform produces distinct reverse tilt on scroll up and neutral on reducedMotion", () => {
  const scrollUpPose = computeBidirectionalCardTransform(0.5, "up", -0.8, false);
  const scrollDownPose = computeBidirectionalCardTransform(0.5, "down", 0.8, false);
  assert.ok(scrollUpPose.rotateX < 0);
  assert.ok(scrollDownPose.rotateX > 0);
  assert.ok(scrollUpPose.translateY < 0);
  const reduced = computeBidirectionalCardTransform(0.2, "up", -0.9, true);
  assert.deepEqual(reduced, { rotateX: 0, translateY: 0, scale: 1, opacity: 1 });
});
test("computeTransformingSetCardPose computes symmetric fan and flat grid poses", () => {
  const gridPose = computeTransformingSetCardPose(1, 4, "grid");
  assert.deepEqual(gridPose, { x: 0, y: 0, z: 0, rotateY: 0, rotateZ: 0, scale: 1 });
  const leftFan = computeTransformingSetCardPose(0, 4, "fan");
  const rightFan = computeTransformingSetCardPose(3, 4, "fan");
  assert.equal(leftFan.rotateY, -rightFan.rotateY);
  assert.equal(leftFan.z, rightFan.z);
});
test("stageFromScrollProgress maps normalized scroll progress cleanly across 4 stages", () => {
  assert.equal(stageFromScrollProgress(0.1), "stack");
  assert.equal(stageFromScrollProgress(0.4), "grid");
  assert.equal(stageFromScrollProgress(0.7), "fan");
  assert.equal(stageFromScrollProgress(0.95), "blueprint");
});
