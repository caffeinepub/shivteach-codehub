import type { backendInterface, Difficulty, Language, SubmissionStatus, UserRole } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const systemPrincipal = Principal.anonymous();
const now = BigInt(Date.now()) * BigInt(1_000_000);

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,
  assignCallerUserRole: async () => undefined,
  bookmarkBlog: async () => undefined,
  changeUserRole: async () => undefined,

  createBlog: async (req) => ({
    id: BigInt(100),
    title: req.title,
    content: req.content,
    coverImageUrl: req.coverImageUrl,
    authorId: systemPrincipal,
    authorName: "ShivTeach Team",
    tags: req.tags,
    published: false,
    likedBy: [],
    bookmarkedBy: [],
    createdAt: now,
    updatedAt: now,
  }),

  createProblem: async (req) => ({
    id: BigInt(100),
    title: req.title,
    description: req.description,
    difficulty: req.difficulty,
    tags: req.tags,
    testCases: req.testCases,
    createdBy: systemPrincipal,
    createdAt: now,
  }),

  explainCode: async () => ({
    explanation:
      "This code defines a function that iterates through an array and returns the indices of two numbers that add up to the target value using a hash map for O(n) time complexity.",
  }),

  getAdminStats: async () => ({
    totalUsers: BigInt(128),
    totalProblems: BigInt(10),
    totalBlogs: BigInt(5),
    totalSubmissions: BigInt(342),
  }),

  getAllSubmissions: async () => [
    {
      id: BigInt(1),
      problemId: BigInt(0),
      userId: systemPrincipal,
      language: "python" as unknown as Language,
      code: "def twoSum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target-n], i]\n        seen[n] = i",
      status: "accepted" as unknown as SubmissionStatus,
      passedTestCases: BigInt(2),
      totalTestCases: BigInt(2),
      submittedAt: now,
    },
  ],

  getBlog: async (id) => ({
    id,
    title: "Getting Started with Dynamic Programming",
    content:
      "# Getting Started with Dynamic Programming\n\nDynamic Programming (DP) is an algorithmic technique for solving problems by breaking them into overlapping subproblems and storing results to avoid redundant computation.\n\n## Key Concepts\n\n1. **Memoization** – Top-down DP where you store results of subproblems.\n2. **Tabulation** – Bottom-up DP where you fill a table iteratively.",
    coverImageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
    authorId: systemPrincipal,
    authorName: "ShivTeach Team",
    tags: ["Dynamic Programming", "Algorithms", "Tutorial"],
    published: true,
    likedBy: [],
    bookmarkedBy: [],
    createdAt: now,
    updatedAt: now,
  }),

  getBookmarkedBlogs: async () => [],

  getCallerUserProfile: async () => ({
    id: systemPrincipal,
    name: "Alex Developer",
    bio: "Passionate coder | Loves algorithms and clean code",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    joinedAt: now,
  }),

  getCallerUserRole: async () => "user" as unknown as UserRole,

  getProblem: async (id) => ({
    id,
    title: "Two Sum",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    difficulty: "easy" as unknown as Difficulty,
    tags: ["Array", "Hash Table"],
    testCases: [
      { input: "[2,7,11,15], target=9", expectedOutput: "[0,1]" },
      { input: "[3,2,4], target=6", expectedOutput: "[1,2]" },
    ],
    createdBy: systemPrincipal,
    createdAt: now,
  }),

  getSubmissionHistory: async () => [
    {
      id: BigInt(1),
      problemId: BigInt(0),
      userId: systemPrincipal,
      language: "python" as unknown as Language,
      code: "def twoSum(nums, target): ...",
      status: "accepted" as unknown as SubmissionStatus,
      passedTestCases: BigInt(2),
      totalTestCases: BigInt(2),
      submittedAt: now,
    },
  ],

  getUserProfile: async () => ({
    id: systemPrincipal,
    name: "Alex Developer",
    bio: "Passionate coder | Loves algorithms and clean code",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    joinedAt: now,
  }),

  isCallerAdmin: async () => false,

  likeBlog: async () => undefined,

  listAllBlogsAdmin: async () => [
    {
      id: BigInt(0),
      title: "Getting Started with Dynamic Programming",
      coverImageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
      authorId: systemPrincipal,
      authorName: "ShivTeach Team",
      tags: ["Dynamic Programming", "Algorithms", "Tutorial"],
      published: true,
      likeCount: BigInt(24),
      createdAt: now,
    },
    {
      id: BigInt(1),
      title: "Mastering the Two Pointer Technique",
      coverImageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800",
      authorId: systemPrincipal,
      authorName: "ShivTeach Team",
      tags: ["Arrays", "Algorithms", "Technique"],
      published: true,
      likeCount: BigInt(18),
      createdAt: now,
    },
  ],

  listAllUsers: async () => [
    {
      id: systemPrincipal,
      name: "Alex Developer",
      role: "user",
      joinedAt: now,
    },
    {
      id: systemPrincipal,
      name: "ShivTeach Admin",
      role: "admin",
      joinedAt: now,
    },
  ],

  listBlogs: async () => [
    {
      id: BigInt(0),
      title: "Getting Started with Dynamic Programming",
      coverImageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
      authorId: systemPrincipal,
      authorName: "ShivTeach Team",
      tags: ["Dynamic Programming", "Algorithms", "Tutorial"],
      published: true,
      likeCount: BigInt(24),
      createdAt: now,
    },
    {
      id: BigInt(1),
      title: "Mastering the Two Pointer Technique",
      coverImageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800",
      authorId: systemPrincipal,
      authorName: "ShivTeach Team",
      tags: ["Arrays", "Algorithms", "Technique"],
      published: true,
      likeCount: BigInt(18),
      createdAt: now,
    },
    {
      id: BigInt(2),
      title: "Understanding Big O Notation",
      coverImageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
      authorId: systemPrincipal,
      authorName: "ShivTeach Team",
      tags: ["Complexity", "Fundamentals", "Interview Prep"],
      published: true,
      likeCount: BigInt(31),
      createdAt: now,
    },
    {
      id: BigInt(3),
      title: "Graph Traversal: BFS vs DFS",
      coverImageUrl: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800",
      authorId: systemPrincipal,
      authorName: "ShivTeach Team",
      tags: ["Graphs", "BFS", "DFS", "Algorithms"],
      published: true,
      likeCount: BigInt(15),
      createdAt: now,
    },
    {
      id: BigInt(4),
      title: "Top 10 Tips for Coding Interviews",
      coverImageUrl: "https://images.unsplash.com/photo-1573495627361-d9b87960b12d?w=800",
      authorId: systemPrincipal,
      authorName: "ShivTeach Team",
      tags: ["Interview Prep", "Career", "Tips"],
      published: true,
      likeCount: BigInt(47),
      createdAt: now,
    },
  ],

  listProblems: async () => [
    { id: BigInt(0), title: "Two Sum", difficulty: "easy" as unknown as Difficulty, tags: ["Array", "Hash Table"] },
    { id: BigInt(1), title: "Reverse a String", difficulty: "easy" as unknown as Difficulty, tags: ["String", "Two Pointers"] },
    { id: BigInt(2), title: "FizzBuzz", difficulty: "easy" as unknown as Difficulty, tags: ["Math", "String", "Simulation"] },
    { id: BigInt(3), title: "Valid Parentheses", difficulty: "easy" as unknown as Difficulty, tags: ["String", "Stack"] },
    { id: BigInt(4), title: "Maximum Subarray", difficulty: "medium" as unknown as Difficulty, tags: ["Array", "Dynamic Programming"] },
    { id: BigInt(5), title: "Longest Substring Without Repeating Characters", difficulty: "medium" as unknown as Difficulty, tags: ["Hash Table", "Sliding Window"] },
    { id: BigInt(6), title: "Binary Tree Level Order Traversal", difficulty: "medium" as unknown as Difficulty, tags: ["Tree", "BFS"] },
    { id: BigInt(7), title: "Merge K Sorted Lists", difficulty: "hard" as unknown as Difficulty, tags: ["Linked List", "Heap"] },
    { id: BigInt(8), title: "Word Search II", difficulty: "hard" as unknown as Difficulty, tags: ["Backtracking", "Trie"] },
    { id: BigInt(9), title: "Climbing Stairs", difficulty: "easy" as unknown as Difficulty, tags: ["Math", "Dynamic Programming"] },
  ],

  publishBlog: async () => undefined,

  runCode: async () => ({
    output: "Output: [0,1]\nExpected: [0,1]\n\n✓ Test case 1 passed",
    passed: true,
  }),

  saveCallerUserProfile: async (input) => ({
    id: systemPrincipal,
    name: input.name,
    bio: input.bio,
    avatarUrl: input.avatarUrl,
    joinedAt: now,
  }),

  submitCode: async (req) => ({
    id: BigInt(Date.now()),
    problemId: req.problemId,
    userId: systemPrincipal,
    language: req.language,
    code: req.code,
    status: "accepted" as unknown as SubmissionStatus,
    passedTestCases: BigInt(2),
    totalTestCases: BigInt(2),
    submittedAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),

  transform: async (input) => ({
    status: BigInt(200),
    body: input.response.body,
    headers: input.response.headers,
  }),

  updateBlog: async (req) => ({
    id: req.id,
    title: req.title,
    content: req.content,
    coverImageUrl: req.coverImageUrl,
    authorId: systemPrincipal,
    authorName: "ShivTeach Team",
    tags: req.tags,
    published: false,
    likedBy: [],
    bookmarkedBy: [],
    createdAt: now,
    updatedAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),
};
