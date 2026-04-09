import Map "mo:core/Map";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";
import BlogTypes "../types/blogs";

module {
  public type BlogInternal = {
    id : CommonTypes.BlogId;
    var title : Text;
    var content : Text;
    var coverImageUrl : Text;
    authorId : CommonTypes.UserId;
    authorName : Text;
    var tags : [Text];
    var published : Bool;
    likedBy : Set.Set<CommonTypes.UserId>;
    bookmarkedBy : Set.Set<CommonTypes.UserId>;
    createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  public func toPublic(self : BlogInternal) : BlogTypes.BlogPost {
    {
      id = self.id;
      title = self.title;
      content = self.content;
      coverImageUrl = self.coverImageUrl;
      authorId = self.authorId;
      authorName = self.authorName;
      tags = self.tags;
      published = self.published;
      likedBy = self.likedBy.toArray();
      bookmarkedBy = self.bookmarkedBy.toArray();
      createdAt = self.createdAt;
      updatedAt = self.updatedAt;
    };
  };

  public func toSummary(self : BlogInternal) : BlogTypes.BlogSummary {
    {
      id = self.id;
      title = self.title;
      coverImageUrl = self.coverImageUrl;
      authorId = self.authorId;
      authorName = self.authorName;
      tags = self.tags;
      published = self.published;
      likeCount = self.likedBy.size();
      createdAt = self.createdAt;
    };
  };

  public func createBlog(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    nextId : Nat,
    caller : CommonTypes.UserId,
    authorName : Text,
    req : BlogTypes.CreateBlogRequest,
    now : CommonTypes.Timestamp,
  ) : BlogTypes.BlogPost {
    let blog : BlogInternal = {
      id = nextId;
      var title = req.title;
      var content = req.content;
      var coverImageUrl = req.coverImageUrl;
      authorId = caller;
      authorName;
      var tags = req.tags;
      var published = false;
      likedBy = Set.empty<CommonTypes.UserId>();
      bookmarkedBy = Set.empty<CommonTypes.UserId>();
      createdAt = now;
      var updatedAt = now;
    };
    blogs.add(nextId, blog);
    toPublic(blog);
  };

  public func getBlog(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    id : CommonTypes.BlogId,
  ) : ?BlogTypes.BlogPost {
    switch (blogs.get(id)) {
      case (?b) ?toPublic(b);
      case null null;
    };
  };

  public func listBlogs(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    publishedOnly : Bool,
  ) : [BlogTypes.BlogSummary] {
    blogs.entries()
      |> _.filter(func((_, b) : (CommonTypes.BlogId, BlogInternal)) : Bool {
          if (publishedOnly) b.published else true
        })
      |> _.map(func((_, b) : (CommonTypes.BlogId, BlogInternal)) : BlogTypes.BlogSummary {
          toSummary(b)
        })
      |> _.toArray();
  };

  public func updateBlog(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    caller : CommonTypes.UserId,
    req : BlogTypes.UpdateBlogRequest,
    now : CommonTypes.Timestamp,
  ) : BlogTypes.BlogPost {
    let blog = switch (blogs.get(req.id)) {
      case (?b) b;
      case null Runtime.trap("Blog not found");
    };
    if (blog.authorId != caller) {
      Runtime.trap("Unauthorized: Only the author can update this blog");
    };
    blog.title := req.title;
    blog.content := req.content;
    blog.coverImageUrl := req.coverImageUrl;
    blog.tags := req.tags;
    blog.updatedAt := now;
    toPublic(blog);
  };

  public func publishBlog(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    caller : CommonTypes.UserId,
    id : CommonTypes.BlogId,
    publish : Bool,
  ) : () {
    let blog = switch (blogs.get(id)) {
      case (?b) b;
      case null Runtime.trap("Blog not found");
    };
    if (blog.authorId != caller) {
      Runtime.trap("Unauthorized: Only the author can publish this blog");
    };
    blog.published := publish;
  };

  public func likeBlog(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    caller : CommonTypes.UserId,
    id : CommonTypes.BlogId,
  ) : () {
    let blog = switch (blogs.get(id)) {
      case (?b) b;
      case null Runtime.trap("Blog not found");
    };
    if (blog.likedBy.contains(caller)) {
      blog.likedBy.remove(caller);
    } else {
      blog.likedBy.add(caller);
    };
  };

  public func bookmarkBlog(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    caller : CommonTypes.UserId,
    id : CommonTypes.BlogId,
  ) : () {
    let blog = switch (blogs.get(id)) {
      case (?b) b;
      case null Runtime.trap("Blog not found");
    };
    if (blog.bookmarkedBy.contains(caller)) {
      blog.bookmarkedBy.remove(caller);
    } else {
      blog.bookmarkedBy.add(caller);
    };
  };

  public func getBookmarkedBlogs(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    caller : CommonTypes.UserId,
  ) : [BlogTypes.BlogSummary] {
    blogs.entries()
      |> _.filter(func((_, b) : (CommonTypes.BlogId, BlogInternal)) : Bool {
          b.bookmarkedBy.contains(caller)
        })
      |> _.map(func((_, b) : (CommonTypes.BlogId, BlogInternal)) : BlogTypes.BlogSummary {
          toSummary(b)
        })
      |> _.toArray();
  };

  public func seedBlogs(
    blogs : Map.Map<CommonTypes.BlogId, BlogInternal>,
    nextId : Nat,
    systemPrincipal : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : Nat {
    let seeds : [(Text, Text, Text, [Text])] = [
      (
        "Getting Started with Dynamic Programming",
        "# Getting Started with Dynamic Programming\n\nDynamic Programming (DP) is an algorithmic technique for solving problems by breaking them into overlapping subproblems and storing results to avoid redundant computation.\n\n## Key Concepts\n\n1. **Memoization** – Top-down DP where you store results of subproblems.\n2. **Tabulation** – Bottom-up DP where you fill a table iteratively.\n\n## Classic Example: Fibonacci\n\n```python\ndef fib(n, memo={}):\n    if n in memo: return memo[n]\n    if n <= 1: return n\n    memo[n] = fib(n-1, memo) + fib(n-2, memo)\n    return memo[n]\n```\n\nDP transforms exponential time algorithms to polynomial time. Start with simpler problems like Climbing Stairs and Coin Change before tackling harder ones.",
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
        ["Dynamic Programming", "Algorithms", "Tutorial"]
      ),
      (
        "Mastering the Two Pointer Technique",
        "# Mastering the Two Pointer Technique\n\nThe two-pointer technique is a pattern where two pointers traverse a data structure simultaneously to solve problems in O(n) time.\n\n## When to Use\n\n- Sorted arrays\n- Finding pairs with a target sum\n- Removing duplicates\n- Checking palindromes\n\n## Example: Two Sum in Sorted Array\n\n```java\npublic int[] twoSum(int[] nums, int target) {\n    int left = 0, right = nums.length - 1;\n    while (left < right) {\n        int sum = nums[left] + nums[right];\n        if (sum == target) return new int[]{left, right};\n        else if (sum < target) left++;\n        else right--;\n    }\n    return new int[]{-1, -1};\n}\n```\n\nPractice this pattern with problems like Container With Most Water and 3Sum.",
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800",
        ["Arrays", "Algorithms", "Technique"]
      ),
      (
        "Understanding Big O Notation",
        "# Understanding Big O Notation\n\nBig O notation describes the upper bound of an algorithm's time or space complexity, helping you compare algorithm efficiency.\n\n## Common Complexities\n\n| Notation | Name | Example |\n|----------|------|---------|\n| O(1) | Constant | Array access |\n| O(log n) | Logarithmic | Binary search |\n| O(n) | Linear | Linear search |\n| O(n log n) | Linearithmic | Merge sort |\n| O(n²) | Quadratic | Bubble sort |\n\n## Tips\n\n- Drop constants: O(2n) → O(n)\n- Drop non-dominant terms: O(n + n²) → O(n²)\n- Always analyze worst-case unless stated otherwise\n\nUnderstanding complexity analysis is fundamental to acing technical interviews.",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
        ["Complexity", "Fundamentals", "Interview Prep"]
      ),
      (
        "Graph Traversal: BFS vs DFS",
        "# Graph Traversal: BFS vs DFS\n\nBFS and DFS are the two foundational graph traversal algorithms, each suited for different types of problems.\n\n## Breadth-First Search (BFS)\n\n- Uses a **queue**\n- Explores level by level\n- Best for: Shortest path, level-order traversal\n\n```python\nfrom collections import deque\ndef bfs(graph, start):\n    visited = set()\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        if node not in visited:\n            visited.add(node)\n            queue.extend(graph[node])\n```\n\n## Depth-First Search (DFS)\n\n- Uses a **stack** (or recursion)\n- Explores as deep as possible before backtracking\n- Best for: Cycle detection, topological sort, connected components\n\nChoose BFS for shortest paths and DFS for exhaustive search problems.",
        "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800",
        ["Graphs", "BFS", "DFS", "Algorithms"]
      ),
      (
        "Top 10 Tips for Coding Interviews",
        "# Top 10 Tips for Coding Interviews\n\nCracking a coding interview takes both technical skill and strategy. Here are 10 proven tips:\n\n1. **Clarify the problem** – Ask about edge cases, input constraints, and expected output before writing a single line.\n2. **Think aloud** – Interviewers evaluate your thought process, not just the final solution.\n3. **Start with brute force** – Propose a simple solution first, then optimize.\n4. **Know your data structures** – Arrays, HashMaps, Trees, Graphs, Stacks, Queues.\n5. **Practice common patterns** – Two pointers, sliding window, BFS/DFS, DP.\n6. **Test your code** – Walk through examples and edge cases manually.\n7. **Analyze complexity** – Always state time and space complexity.\n8. **Practice under timed conditions** – Use a timer when solving on platforms like ShivTeach CodeHub.\n9. **Learn from mistakes** – Review wrong answers carefully.\n10. **Stay calm** – A wrong answer explained well is better than a right answer you can't explain.\n\nConsistency beats intensity — practice a little every day!",
        "https://images.unsplash.com/photo-1573495627361-d9b87960b12d?w=800",
        ["Interview Prep", "Career", "Tips"]
      ),
    ];

    var id = nextId;
    for ((title, content, coverImageUrl, tags) in seeds.values()) {
      let blog : BlogInternal = {
        id;
        var title = title;
        var content = content;
        var coverImageUrl = coverImageUrl;
        authorId = systemPrincipal;
        authorName = "ShivTeach Team";
        var tags = tags;
        var published = true;
        likedBy = Set.empty<CommonTypes.UserId>();
        bookmarkedBy = Set.empty<CommonTypes.UserId>();
        createdAt = now;
        var updatedAt = now;
      };
      blogs.add(id, blog);
      id += 1;
    };
    id;
  };
};
