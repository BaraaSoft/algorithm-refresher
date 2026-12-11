# Amazon OA Prep Plan (2026)

## Table of Contents

- [1. The 2026 OA Format](#1-the-2026-oa-format)
- [2. The Algorithm Question: What to Practice](#2-the-algorithm-question-what-to-practice)
- [3. 7-Day Battle Plan](#3-7-day-battle-plan)
- [4. The AI-Assisted Task](#4-the-ai-assisted-task)
- [5. Critical Details](#5-critical-details)

---

## 1. The 2026 OA Format

The coding section takes **100 minutes** and has one algorithm problem plus one repository task done with a built-in AI assistant. It's followed by a **Work Simulation** and a **Work Style Survey**.

> From August to October 2026, the **AI Assistant Repo Bug-Fix** (OA Part 2) was the most frequently mentioned technical question in Amazon interviews (18 mentions). It's now standard.

| Part | Task | Time | Notes |
|------|------|------|-------|
| **Part 1** | Algorithm problem | ~40–50 min | One DSA question. Ranges from easy to hard; many 2026 reports say medium to hard. |
| **Part 2** | AI-assisted bug fix | ~50–60 min | A buggy full-stack repo, with an AI assistant in the same browser window. |

### Recent Part 2 Tasks

- **Team task tracker** (React front end, Django back end): creating an issue or sub-issue fails.
- **Movie database app** (Java Spring Boot): broken endpoints.

> ⚠️ The AI assistant can explain code and suggest changes. Several candidates report that it **couldn't edit files** or **wouldn't point straight to the bug**.

---

## 2. The Algorithm Question: What to Practice

### Most Common Topics

- **Pattern families:** sliding window, dynamic programming, hash map lookups, graph traversal, tree recursion.
- **Arrays and strings:** heavily favored, usually with **sliding window** or **two pointers**.
- **Trees (~30%, the most common topic):** binary tree traversals, BST operations, path sums, level-order problems.
- **Overall most frequent:** sliding window, two pointers, BFS/DFS, hash map modeling, and DP with simple states.

### Problems Reported in Late 2026

- 🔥 **Multi-source BFS + binary search.** The most reported single OA problem of 2026, still showing up in November.
- Adding a delivery center to a grid
- Maximum coins in *k* consecutive bags
- Maximizing a bitwise AND under an increment budget

### The 5 Must-Master Patterns

These come from candidates who passed.

| # | Pattern | Practice Problems |
|---|---------|-------------------|
| 1 | **Top K Elements (Heaps)** | LC 347 Top K Frequent Elements, LC 973 K Closest Points to Origin |
| 2 | **Intervals & Merging** | LC 56 Merge Intervals, LC 253 Meeting Rooms II |
| 3 | **Graph Traversal (BFS/DFS)** | LC 200 Number of Islands, LC 994 Rotting Oranges |
| 4 | **Tree Depth & Path Sums** | LC 236 Lowest Common Ancestor, LC 124 Binary Tree Maximum Path Sum |
| 5 | **Dynamic Programming** | Knapsack and subsequence patterns |

---

## 3. 7-Day Battle Plan

### Days 1–2: Arrays, Sliding Window, Two Pointers

- [ ] Two Sum (LC 1)
- [ ] Container With Most Water (LC 11)
- [ ] Longest Substring Without Repeating Characters (LC 3)
- [ ] Maximum Subarray (LC 53)
- [ ] Product of Array Except Self (LC 238)

### Days 3–4: BFS/DFS and Graphs

- [ ] Number of Islands (LC 200). *Shows up constantly.*
- [ ] Rotting Oranges (LC 994)
- [ ] Word Ladder (LC 127)
- [ ] Multi-source BFS problems (delivery center placement)

### Day 5: Trees

- [ ] Lowest Common Ancestor of a BST (LC 235)
- [ ] Lowest Common Ancestor of a Binary Tree (LC 236)
- [ ] Binary Tree Level Order Traversal (LC 102)
- [ ] Validate BST (LC 98)
- [ ] Binary Tree Maximum Path Sum (LC 124)

### Day 6: Heaps and Intervals

- [ ] Top K Frequent Elements (LC 347)
- [ ] Merge Intervals (LC 56)
- [ ] Meeting Rooms II (LC 253)
- [ ] K Closest Points to Origin (LC 973)

### Day 7: Review + AI-Assisted Practice

- [ ] Take Amazon's official demo test
- [ ] Practice debugging a small codebase. *This matters as much as the algorithm.*

---

## 4. The AI-Assisted Task

Treat it as a **debugging assessment that uses an AI tool**, not a prompt-writing contest.

> 💪 This plays to your strength. You've been building with AI for months. You know how to work with it, how to verify its suggestions, and how not to trust it blindly.

**The AI won't solve it for you.** Your workflow:

1. **Read** the codebase and understand its structure.
2. **Identify** what's broken.
3. **Ask the AI** to explain unfamiliar code.
4. **Fix** the bugs yourself, verifying as you go.

---

## 5. Critical Details

- **Difficulty:** about 75–80% of Amazon OA problems are **Medium**.
- **Time management:** don't spend too long optimizing a brute-force approach. Get a working solution down first so you pass hidden test cases.
- **Mindset:** the questions are new shells around familiar models. What counts is how quickly you can **map the problem to a standard solution**, not whether you know a particular trick.
