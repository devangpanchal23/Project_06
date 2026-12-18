import test from "node:test";
import assert from "node:assert/strict";
import { INITIAL_DSA_PROBLEMS } from "../data/portfolioData.js";
import {
  computeDifficultyBreakdown,
  computeSyncedSolvedTotal,
  computeTopicMastery,
  createNewProblem,
  filterDSAProblems,
  hydrateStoredProblems,
  toggleProblemStatus,
  validateNewProblem
} from "./dsa.js";
import { parseStoredTheme, resolveIsDark } from "./theme.js";
const TRACKER_FIXTURES = [
  { id: "fixture-sum", code: "LC-001", title: "Pair Sum", topic: "Arrays", difficulty: "Easy", status: "Solved" },
  { id: "fixture-water", code: "LC-042", title: "Water Container", topic: "Two Pointers", difficulty: "Medium", status: "Revision Needed" },
  { id: "fixture-tree", code: "LC-200", title: "Connected Components", topic: "Trees", difficulty: "Hard", status: "Solved" }
];
test("initial DSA data covers all twelve questions, difficulty levels, and stages", () => {
  assert.equal(INITIAL_DSA_PROBLEMS.length, 12);
  const breakdown = computeDifficultyBreakdown(INITIAL_DSA_PROBLEMS);
  assert.equal(breakdown.total, 12);
  assert.equal(breakdown.easy, 4);
  assert.equal(breakdown.medium, 4);
  assert.equal(breakdown.hard, 4);
  assert.equal(breakdown.solvedCount, 5);
  assert.equal(breakdown.inProgressCount, 2);
  assert.equal(breakdown.revisionCount, 4);
  assert.equal(breakdown.unsolvedCount, 1);
  assert.equal(computeSyncedSolvedTotal(INITIAL_DSA_PROBLEMS), 5);
  assert.deepEqual(INITIAL_DSA_PROBLEMS.map((problem) => problem.title), [
    "Two Sum",
    "Valid Parentheses",
    "Binary Search",
    "Average Time Complexity of HashMap Lookup",
    "Longest Substring Without Repeating Characters",
    "Number of Islands",
    "Binary Tree Level Order Traversal",
    "Container With Most Water",
    "Trapping Rain Water",
    "Serialize and Deserialize Binary Tree",
    "Course Schedule II (Cycle Error Detection)",
    "Shortest Path Algorithm for Non-Negative Weighted Graphs"
  ]);
  assert.equal(INITIAL_DSA_PROBLEMS.filter((problem) => problem.type === "Coding").length, 10);
  const mcqs = INITIAL_DSA_PROBLEMS.filter((problem) => problem.type === "MCQ");
  assert.equal(mcqs.length, 2);
  assert.ok(INITIAL_DSA_PROBLEMS.filter((problem) => problem.type === "Coding").every((problem) =>
    problem.solutionCode && problem.timeComplexity && problem.spaceComplexity && problem.notes));
  assert.ok(mcqs.every((problem) => problem.explanation));
  assert.deepEqual(
    [...new Set(INITIAL_DSA_PROBLEMS.map((problem) => problem.topic))].sort(),
    ["Arrays", "Binary Search", "Graphs", "Hash Map", "Sliding Window", "Stack", "Trees", "Two Pointers"]
  );
  assert.ok(mcqs.every((problem) => problem.options.length === 4
    && problem.options.some((option) => option.value === problem.correctAnswer)));
  const byTitle = Object.fromEntries(INITIAL_DSA_PROBLEMS.map((problem) => [problem.title, problem]));
  assert.equal(byTitle["Trapping Rain Water"].status, "Revision Needed");
  assert.equal(byTitle["Course Schedule II (Cycle Error Detection)"].status, "Revision Needed");
});
test("hydration seeds empty or legacy storage while preserving visitor records", () => {
  const legacySeedIds = ["lc-001", "lc-015"];
  const legacySeed = { id: "lc-001", title: "Old seed" };
  const savedQuestion = { id: "visitor-question", title: "Saved question" };

  assert.equal(hydrateStoredProblems([], INITIAL_DSA_PROBLEMS), INITIAL_DSA_PROBLEMS);
  const hydrated = hydrateStoredProblems([legacySeed, savedQuestion], INITIAL_DSA_PROBLEMS, legacySeedIds);
  assert.deepEqual(hydrated.slice(0, INITIAL_DSA_PROBLEMS.length), INITIAL_DSA_PROBLEMS);
  assert.deepEqual(hydrated.at(-1), savedQuestion);
});
test("toggling a tracked problem updates solved count and total", () => {
  const updated = toggleProblemStatus(TRACKER_FIXTURES, "fixture-water");
  const breakdown = computeDifficultyBreakdown(updated);
  assert.equal(breakdown.solvedCount, 3);
  assert.equal(breakdown.revisionCount, 0);
  assert.equal(computeSyncedSolvedTotal(updated), 3);
});
test("topic mastery is derived from tracked problems without baseline calibration", () => {
  const mastery = computeTopicMastery(TRACKER_FIXTURES);
  const byTopic = Object.fromEntries(mastery.map((m) => [m.topic, m.percentage]));
  assert.equal(byTopic.Arrays, 100);
  assert.equal(byTopic["Two Pointers"], 0);
  assert.equal(byTopic.Trees, 100);
});
test("filtering problems by search, difficulty, and status works accurately", () => {
  const bySearch = filterDSAProblems(TRACKER_FIXTURES, "water", "All", "All");
  assert.equal(bySearch.length, 1);
  assert.equal(bySearch[0].code, "LC-042");
  const byDifficulty = filterDSAProblems(TRACKER_FIXTURES, "", "Medium", "All");
  assert.equal(byDifficulty.length, 1);
  const byStatus = filterDSAProblems(TRACKER_FIXTURES, "", "All", "Revision Needed");
  assert.equal(byStatus.length, 1);
  assert.equal(byStatus[0].code, "LC-042");
  const byTopic = filterDSAProblems(TRACKER_FIXTURES, "", "All", "All", "Trees");
  assert.equal(byTopic.length, 1);
  assert.equal(byTopic[0].topic, "Trees");
});
test("validating and creating a new problem formats code and fields cleanly", () => {
  const invalid = validateNewProblem({
    code: "",
    title: "Number of Islands",
    topic: "Trees & Graphs",
    difficulty: "Medium",
    status: "Solved",
    timeComplexity: "O(m*n)",
    spaceComplexity: "O(m*n)",
    language: "JavaScript",
    solutionCode: "function numIslands() {}"
  });
  assert.equal(invalid.valid, false);
  const created = createNewProblem({
    code: "lc-200",
    title: "Number of Islands",
    topic: "Trees & BFS",
    difficulty: "Medium",
    status: "Solved",
    timeComplexity: "O(m*n)",
    spaceComplexity: "O(m*n)",
    language: "JavaScript",
    solutionCode: "function numIslands(grid) { return 0; }"
  });
  assert.equal(created.code, "LC-200");
  assert.equal(computeSyncedSolvedTotal([...TRACKER_FIXTURES, created]), 3);
});
test("theme resolution handles light, dark, and system preferences", () => {
  assert.equal(resolveIsDark("light", true), false);
  assert.equal(resolveIsDark("dark", false), true);
  assert.equal(resolveIsDark("system", true), true);
  assert.equal(resolveIsDark("system", false), false);
  assert.equal(parseStoredTheme("dark"), "dark");
  assert.equal(parseStoredTheme("unexpected"), "system");
});
