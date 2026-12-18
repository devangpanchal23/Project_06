const PORTFOLIO_PROFILE = {
  name: "Devang Panchal",
  role: "Full-Stack Developer · React & Next.js Engineer",
  availability: "AVAILABLE FOR WORK",
  tagline: "Full-stack engineer building fast, scalable, and reliable web applications.",
  bio: "Software engineer driven by a passion for building clean, intuitive, and reliable digital experiences. I build web applications that bridge thoughtful frontend interfaces with robust backend systems, aiming to make technology feel effortless and genuinely useful to real people. I focus on everything from polishing micro-interactions to engineering full-stack systems that solve real problems and leave a lasting positive impact.",
  websiteUrl: "https://buildwithdevang.tech/",
  githubUrl: "https://github.com/devangpanchal23"
};

const SERVICES = [
  {
    id: "full-stack-development",
    title: "Full Stack Development",
    description: "End-to-end development of modern web applications, from frontend interfaces to backend APIs.",
    items: [
      "MERN Stack (MongoDB, Express.js, React, Node.js)",
      "REST APIs & Integration",
      "Authentication & Authorization"
    ]
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description: "Responsive, accessible, and elegant interfaces across devices.",
    items: [
      "React, Next.js, Tailwind CSS, GSAP",
      "Optimized Rendering & Animations",
      "Figma to Code Implementation"
    ]
  },
  {
    id: "optimization-performance",
    title: "Optimization & Performance",
    description: "Codebases, APIs, and assets refined for speed, scalability, and maintainability.",
    items: [
      "Performance Tuning & Code Refactoring",
      "SEO & Accessibility Optimization",
      "Deployment (Vercel, AWS, Docker)"
    ]
  }
];

const TECH_STACK_CATEGORIES = [
  "Frontend",
  "Backend & Real-Time",
  "Database & ORM",
  "DevOps & Cloud",
  "AI/Testing & Tools"
];

const PROJECTS = [];

const MILESTONES = [
  {
    id: "education-bca",
    type: "education",
    roleOrDegree: "Bachelor of Computer Applications (BCA)",
    organization: "",
    period: "2023 –26",
    location: "",
    summary: "Graduated with a BCA — now turning that foundation into software that solves real problems.",
    bullets: [],
    tags: []
  },
  {
    id: "development-learning-to-building",
    type: "development",
    roleOrDegree: "From Learning to Building",
    organization: "",
    period: "2025–26",
    location: "",
    summary: "Evolved from learning fundamentals into building applications, solving problems, and turning ideas into working software.",
    bullets: [],
    tags: []
  },
  {
    id: "development-projects",
    type: "development",
    roleOrDegree: "10+ Real-World Projects + 25–30 College Projects",
    organization: "",
    period: "2025–26",
    location: "",
    summary: "From academic builds to real-world requirements, every project has been a chance to turn ideas into working solutions.",
    bullets: [],
    tags: []
  },
  {
    id: "development-full-stack",
    type: "development",
    roleOrDegree: "Full-Stack Development",
    organization: "",
    period: "2025–26",
    location: "",
    summary: "Expanded from building interfaces to engineering complete applications across the frontend, backend, data, APIs, and deployment.",
    bullets: [],
    tags: []
  },
  {
    id: "current-building-applications",
    type: "development",
    roleOrDegree: "Building Real-World Applications",
    organization: "",
    period: "2026",
    location: "",
    summary: "Building practical software to turn ideas and requirements into solutions that work beyond the screen.",
    bullets: [],
    tags: []
  },
  {
    id: "future-ai-modern-development",
    type: "development",
    roleOrDegree: "Exploring AI & Modern Development",
    organization: "",
    period: "2026",
    location: "",
    summary: "Continuing into AI-powered applications, automation, and new ways of building smarter software.",
    bullets: [],
    tags: []
  }
];

const INITIAL_DSA_PROBLEMS = [
  {
    id: "dsa-01",
    code: "01",
    title: "Two Sum",
    type: "Coding",
    topic: "Arrays",
    difficulty: "Easy",
    status: "Solved",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    language: "JavaScript",
    notesLabel: "Approach / Note",
    notes: "Store seen values and their indices in a Map; for each element check if target - nums[i] already exists.",
    solutionCode: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (map.has(comp)) return [map.get(comp), i];
    map.set(nums[i], i);
  }
  return [];
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-02",
    code: "02",
    title: "Valid Parentheses",
    type: "Coding",
    topic: "Stack",
    difficulty: "Easy",
    status: "Solved",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    language: "JavaScript",
    notesLabel: "Approach / Note",
    notes: "Push opening brackets to a stack and verify every closing bracket matches the top of the stack.",
    solutionCode: `function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (stack.pop() !== pairs[ch]) {
      return false;
    }
  }
  return stack.length === 0;
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-03",
    code: "03",
    title: "Binary Search",
    type: "Coding",
    topic: "Binary Search",
    difficulty: "Easy",
    status: "Revision Needed",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    language: "JavaScript",
    notesLabel: "Revision Note",
    notes: "Remember left + Math.floor((right - left) / 2) to avoid integer overflow habits and double-check left <= right boundary conditions.",
    solutionCode: `function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-04",
    code: "04",
    title: "Average Time Complexity of HashMap Lookup",
    type: "MCQ",
    topic: "Hash Map",
    difficulty: "Easy",
    status: "Solved",
    timeComplexity: "O(1) average (O(n) worst case)",
    spaceComplexity: "O(n)",
    language: "",
    notesLabel: "",
    notes: "",
    solutionCode: "",
    options: [
      { label: "A", value: "O(1)" },
      { label: "B", value: "O(log n)" },
      { label: "C", value: "O(n)" },
      { label: "D", value: "O(n log n)" }
    ],
    correctAnswer: "O(1)",
    explanation: "With a well-distributed hash function and a controlled load factor, key lookup jumps directly to the computed bucket in constant time on average."
  },
  {
    id: "dsa-05",
    code: "05",
    title: "Longest Substring Without Repeating Characters",
    type: "Coding",
    topic: "Sliding Window",
    difficulty: "Medium",
    status: "Solved",
    timeComplexity: "O(n)",
    spaceComplexity: "O(min(n, m)) (where m is character-set size)",
    language: "JavaScript",
    notesLabel: "Approach / Note",
    notes: "Track each character's latest index in a Map and move left past any duplicate inside the current window.",
    solutionCode: `function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let left = 0;
  let maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    if (seen.has(s[right]) && seen.get(s[right]) >= left) {
      left = seen.get(s[right]) + 1;
    }
    seen.set(s[right], right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-06",
    code: "06",
    title: "Number of Islands",
    type: "Coding",
    topic: "Graphs",
    difficulty: "Medium",
    status: "In Progress",
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n) worst-case recursion stack",
    language: "JavaScript",
    notesLabel: "Approach / Note",
    notes: "Traverse the grid; whenever '1' is found, increment the island count and flood-fill connected land cells via DFS.",
    solutionCode: `function numIslands(grid) {
  let count = 0;
  const rows = grid.length;
  const cols = grid[0].length;

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] === '0') return;
    grid[r][c] = '0';
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }
  return count;
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-07",
    code: "07",
    title: "Binary Tree Level Order Traversal",
    type: "Coding",
    topic: "Trees",
    difficulty: "Medium",
    status: "Revision Needed",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    language: "JavaScript",
    notesLabel: "Revision Note",
    notes: "Capture queue.length before each inner loop so nodes from different depths never mix into the same level array.",
    solutionCode: `function levelOrder(root) {
  if (!root) return [];
  const res = [];
  const queue = [root];

  while (queue.length) {
    const size = queue.length;
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    res.push(level);
  }
  return res;
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-08",
    code: "08",
    title: "Container With Most Water",
    type: "Coding",
    topic: "Two Pointers",
    difficulty: "Medium",
    status: "Unsolved",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    language: "JavaScript",
    notesLabel: "Approach / Note",
    notes: "Start pointers at both ends and always move the shorter wall inward since width shrinks at every step.",
    solutionCode: `function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let max = 0;

  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    max = Math.max(max, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return max;
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-09",
    code: "09",
    title: "Trapping Rain Water",
    type: "Coding",
    topic: "Arrays",
    difficulty: "Hard",
    status: "Revision Needed",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    language: "JavaScript",
    notesLabel: "Revision Note",
    notes: "Two-pointer optimization replaces O(n) prefix/suffix max arrays; process whichever side currently has the smaller height.",
    solutionCode: `function trap(height) {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }
  return water;
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-10",
    code: "10",
    title: "Serialize and Deserialize Binary Tree",
    type: "Coding",
    topic: "Trees",
    difficulty: "Hard",
    status: "In Progress",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    language: "JavaScript",
    notesLabel: "Approach / Note",
    notes: "Use preorder traversal with explicit 'N' null markers so tree structure reconstructs unambiguously.",
    solutionCode: `function serialize(root) {
  const out = [];
  function dfs(node) {
    if (!node) {
      out.push('N');
      return;
    }
    out.push(String(node.val));
    dfs(node.left);
    dfs(node.right);
  }
  dfs(root);
  return out.join(',');
}

function deserialize(data) {
  const vals = data.split(',');
  let idx = 0;
  function dfs() {
    if (vals[idx] === 'N') {
      idx++;
      return null;
    }
    const node = { val: Number(vals[idx++]), left: null, right: null };
    node.left = dfs();
    node.right = dfs();
    return node;
  }
  return dfs();
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-11",
    code: "11",
    title: "Course Schedule II (Cycle Error Detection)",
    type: "Coding",
    topic: "Graphs",
    difficulty: "Hard",
    status: "Revision Needed",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V + E)",
    language: "JavaScript",
    notesLabel: "Revision / Error Note",
    notes: "Common failure case is forgetting cycle validation. If order.length !== numCourses, a dependency cycle exists and an empty array must be returned instead of a partial ordering.",
    solutionCode: `function findOrder(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);

  for (const [course, prereq] of prerequisites) {
    adj[prereq].push(course);
    indegree[course]++;
  }

  const queue = [];
  for (let i = 0; i < numCourses; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  const order = [];
  while (queue.length) {
    const curr = queue.shift();
    order.push(curr);
    for (const next of adj[curr]) {
      indegree[next]--;
      if (indegree[next] === 0) queue.push(next);
    }
  }
  return order.length === numCourses ? order : [];
}`,
    options: [],
    correctAnswer: "",
    explanation: ""
  },
  {
    id: "dsa-12",
    code: "12",
    title: "Shortest Path Algorithm for Non-Negative Weighted Graphs",
    type: "MCQ",
    topic: "Graphs",
    difficulty: "Hard",
    status: "Solved",
    timeComplexity: "O((V + E) log V) with a min-heap / priority queue",
    spaceComplexity: "O(V)",
    language: "",
    notesLabel: "",
    notes: "",
    solutionCode: "",
    options: [
      { label: "A", value: "Dijkstra's Algorithm" },
      { label: "B", value: "Depth-First Search (DFS)" },
      { label: "C", value: "Kruskal's Algorithm" },
      { label: "D", value: "Topological Sort" }
    ],
    correctAnswer: "Dijkstra's Algorithm",
    explanation: "Dijkstra's algorithm greedily settles the node with the smallest known tentative distance, guaranteeing optimal shortest paths whenever all edge weights are non-negative."
  }
];

export {
  INITIAL_DSA_PROBLEMS,
  MILESTONES,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SERVICES,
  TECH_STACK_CATEGORIES
};
