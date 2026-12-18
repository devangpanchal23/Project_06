function computeSyncedSolvedTotal(problems) {
  return problems.filter((problem) => problem.status === "Solved").length;
}

function computeDifficultyBreakdown(problems) {
  let easy = 0;
  let medium = 0;
  let hard = 0;
  let solvedCount = 0;
  let revisionCount = 0;
  let inProgressCount = 0;
  let unsolvedCount = 0;

  for (const problem of problems) {
    if (problem.difficulty === "Easy") easy++;
    else if (problem.difficulty === "Medium") medium++;
    else if (problem.difficulty === "Hard") hard++;

    if (problem.status === "Solved") solvedCount++;
    else if (problem.status === "Revision Needed") revisionCount++;
    else if (problem.status === "In Progress") inProgressCount++;
    else if (problem.status === "Unsolved") unsolvedCount++;
  }

  return {
    easy,
    medium,
    hard,
    total: problems.length,
    solvedCount,
    revisionCount,
    inProgressCount,
    unsolvedCount
  };
}

function computeTopicMastery(problems) {
  const topicCounts = new Map();

  for (const problem of problems) {
    const topic = problem.topic.trim();
    if (!topic) continue;

    const counts = topicCounts.get(topic) ?? { solvedCount: 0, totalCount: 0 };
    counts.totalCount++;
    if (problem.status === "Solved") counts.solvedCount++;
    topicCounts.set(topic, counts);
  }

  return Array.from(topicCounts, ([topic, counts]) => ({
    topic,
    ...counts,
    percentage: Math.round(counts.solvedCount / counts.totalCount * 100)
  }));
}

function filterDSAProblems(problems, search, difficultyFilter, statusFilter, topicFilter = "All") {
  const query = search.trim().toLowerCase();
  return problems.filter((problem) => {
    if (difficultyFilter !== "All" && problem.difficulty !== difficultyFilter) {
      return false;
    }
    if (statusFilter !== "All" && problem.status !== statusFilter) {
      return false;
    }
    if (topicFilter !== "All" && problem.topic !== topicFilter) {
      return false;
    }
    if (!query) return true;
    return problem.code.toLowerCase().includes(query)
      || problem.title.toLowerCase().includes(query)
      || problem.topic.toLowerCase().includes(query);
  });
}

function hydrateStoredProblems(storedProblems, initialProblems, legacySeedIds = []) {
  if (!Array.isArray(storedProblems) || storedProblems.length === 0) {
    return initialProblems;
  }

  const legacyIds = new Set(legacySeedIds);
  const hasLegacySeeds = storedProblems.some((problem) => legacyIds.has(problem?.id));
  if (!hasLegacySeeds) return storedProblems;

  const userProblems = storedProblems.filter((problem) => !legacyIds.has(problem?.id));
  return [...initialProblems, ...userProblems];
}

function toggleProblemStatus(problems, id) {
  return problems.map((problem) => problem.id === id
    ? {
        ...problem,
        status: problem.status === "Solved" ? "Revision Needed" : "Solved"
      }
    : problem);
}

function validateNewProblem(input) {
  if (!input.code.trim()) return { valid: false, error: "Problem code (e.g., LC-200) is required." };
  if (!input.title.trim()) return { valid: false, error: "Problem title is required." };
  if (!input.topic.trim()) return { valid: false, error: "Topic category is required." };
  if (!input.timeComplexity.trim() || !input.spaceComplexity.trim()) {
    return { valid: false, error: "Time and space complexity are required." };
  }
  if (!input.solutionCode.trim()) return { valid: false, error: "Solution snippet is required." };
  return { valid: true };
}

function createNewProblem(input) {
  const cleanCode = input.code.trim().toUpperCase();
  const slug = cleanCode.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return {
    id: `${slug}-${Date.now()}`,
    code: cleanCode,
    title: input.title.trim(),
    topic: input.topic.trim(),
    difficulty: input.difficulty,
    status: input.status,
    timeComplexity: input.timeComplexity.trim(),
    spaceComplexity: input.spaceComplexity.trim(),
    language: input.language.trim() || "JavaScript",
    solutionCode: input.solutionCode.trim(),
    notes: input.notes?.trim() || "Added to your local question tracker."
  };
}

export {
  computeDifficultyBreakdown,
  computeSyncedSolvedTotal,
  computeTopicMastery,
  createNewProblem,
  filterDSAProblems,
  hydrateStoredProblems,
  toggleProblemStatus,
  validateNewProblem
};
