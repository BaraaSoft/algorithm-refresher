# Amazon OA 2026: What the Data Says

## Table of Contents

- [1. Key Findings](#1-key-findings)
- [2. Your List vs. Amazon's Targets](#2-your-list-vs-amazons-targets)
- [3. The 6-Day Plan](#3-the-6-day-plan)
- [4. The AI-Assisted Repository Part](#4-the-ai-assisted-repository-part)
- [5. Summary: Your 6-Day Stack](#5-summary-your-6-day-stack)

---

## 1. Key Findings

- **OA Part 2 is now fixed.** From August to October 2026, the **AI Assistant Repo Bug-Fix** was the most frequent technical question. Fixing a buggy repo with an embedded AI assistant is now a fixed second part of the Amazon SDE OA.
- **Top single problem:** 🔥 **multi-source BFS + binary search** was the most reported algorithm problem of 2026. It still showed up in November.

### Top Coding Patterns (from 4,577 real reports)

| Rank | Pattern | Share |
|------|---------|-------|
| 1 | Two Pointers / Sliding Window | ~18% |
| 2 | BFS on Grid / Graph | ~14% |
| 3 | Binary Search variants | ~10% |
| 4 | Dynamic Programming (1D) | ~9% |

### Most Recent Reported Problems (last 90 days)

| Problem | Reports |
|---------|---------|
| Rotting Oranges | 6 |
| LRU Cache | 4 |
| Number of Islands | 4 |

---

## 2. Your List vs. Amazon's Targets

| Amazon High-Frequency Problem | You Solved? | Verdict |
|-------------------------------|:-----------:|---------|
| Number of Islands | ✅ Yes | Revise |
| LRU Cache | ✅ Yes | Revise |
| Sliding Window Maximum | ✅ Yes | Revise |
| Longest Substring Without Repeating Characters | ✅ Yes | Revise |
| Search in Rotated Sorted Array | ✅ Yes | Revise |
| Dijkstra / Weighted Graph | ✅ Yes (3+) | Revise Network Delay Time |
| Topological Sort | ✅ Yes (8) | Revise Course Schedule II |
| Valid Parentheses | ✅ Yes | Quick pass |
| Rotting Oranges | ❌ No | **ADD: #1 priority** |
| Merge Intervals | ❌ No | **ADD** |
| Coin Change | ❌ No | **ADD: DP gap** |
| Top K Frequent Elements | ❌ No | **ADD: heap gap** |
| Two Sum | ❌ No | **ADD: 5-min warmup** |
| Product of Array Except Self | ❌ No | **ADD: prefix sum** |

---

## 3. The 6-Day Plan

> 🗓️ Follow this plan exactly.

### Day 1: Fill Critical Gaps (~2 hours)

| Done | Problem | Pattern | Time |
|:----:|---------|---------|------|
| [ ] | Two Sum (LC 1) | Hash map | 15 min |
| [ ] | Rotting Oranges (LC 994) | Multi-source BFS | 30 min |
| [ ] | Merge Intervals (LC 56) | Sorting + intervals | 25 min |
| [ ] | Top K Frequent Elements (LC 347) | Heap / bucket sort | 30 min |

### Day 2: Fill DP + Prefix Gaps (~2 hours)

| Done | Problem | Pattern | Time |
|:----:|---------|---------|------|
| [ ] | Coin Change (LC 322) | DP: unbounded knapsack | 35 min |
| [ ] | Climbing Stairs (LC 70) | DP: warmup | 10 min |
| [ ] | Product of Array Except Self (LC 238) | Prefix / suffix | 25 min |
| [ ] | Word Break (LC 139) | DP + hash set | 35 min |

### Day 3: Revise Your Strongest Problems Until They Are Instant (~2 hours)

| Done | Problem | Why |
|:----:|---------|-----|
| [ ] | Number of Islands | Top 3 reported |
| [ ] | LRU Cache | Top 3 reported: design + linked list + hash map |
| [ ] | Sliding Window Maximum | Deque pattern, tricky |
| [ ] | Longest Substring Without Repeating Characters | Amazon loves this exact problem |

> 💡 Do not re-solve from scratch. Walk through your old solution:
> - Can you explain it in **2 minutes**?
> - Can you code it in **10 minutes**?
>
> If not, that is the gap.

### Day 4: Lock In Graphs + Binary Search (~2 hours)

| Done | Problem | Why |
|:----:|---------|-----|
| [ ] | Search in Rotated Sorted Array | You solved it. Make it automatic. |
| [ ] | Network Delay Time | Dijkstra: confirmed OA pattern |
| [ ] | Course Schedule II | Topological sort: confirmed OA pattern |
| [ ] | Koko Eating Bananas | Binary search on the answer: common trick |

### Day 5: Timed Simulation #1 (~1.5 hours)

Pick 2 problems that you have not seen:

| Difficulty | Time Limit |
|------------|------------|
| 1 Medium | 25 min |
| 1 Medium-Hard | 35 min |

**Suggestions:**

- [ ] Car Pooling (LC 1094). Amazon used this exact problem as a variant in 2026 OA rounds.
- [ ] Meeting Rooms II (LC 253). Heap + intervals, high frequency.

**Rules:** no hints, no IDE. Just you and the clock.

**Grade yourself:**

- [ ] Did you identify the pattern in under 3 minutes?
- [ ] Did you code a working solution?
- [ ] Did you handle the edge cases?

### Day 6: Timed Simulation #2 + Review (~2 hours)

**Morning:** do 2 more timed problems from your gaps.

- [ ] Minimum Window Substring. You solved it. Can you do it cold in 20 minutes?
- [ ] Task Scheduler (LC 621). Heap + greedy.

**Afternoon:** review every problem you touched this week. For each one, write:

- One sentence on the **pattern**.
- One sentence on the **trap**.

---

## 4. The AI-Assisted Repository Part

- **Most seen task:** "Repair MovieDB Search and Recommendations" (16 sightings, latest in November 2026).
- **No LeetCode grind needed.** The task is to read a codebase, find what is broken, and use an AI assistant to fix it.

> 💪 This is what you do every day. Trust that skill.

---

## 5. Summary: Your 6-Day Stack

| Day | Focus | Hours |
|:---:|-------|:-----:|
| 1 | Fill gaps: BFS, heap, intervals | 2 |
| 2 | Fill gaps: DP, prefix sum | 2 |
| 3 | Revise strongest (Islands, LRU, sliding window) | 2 |
| 4 | Lock in graphs + binary search | 2 |
| 5 | Timed sim #1: 2 problems, no hints | 1.5 |
| 6 | Timed sim #2 + full review | 2 |
| | **Total** | **~11.5** |

> ✅ That is about 2 hours a day. You can do it.
