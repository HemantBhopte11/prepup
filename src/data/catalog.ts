import type {
  BranchItem,
  ChapterItem,
  MasterQuestionItem,
  PyqPaperItem,
  SubjectItem,
  UniversitySummary,
} from "@/types/academic";

export const UNIVERSITIES: readonly UniversitySummary[] = [
  {
    id: "rgpv",
    slug: "rgpv",
    shortName: "RGPV",
    fullName: "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
    location: "Bhopal, Madhya Pradesh",
    state: "Madhya Pradesh",
    schemeLabel: "CBCS / Grading Scheme (2020–2025)",
    branchesCount: 8,
    subjectsCount: 24,
    papersIndexed: 140,
    status: "Active",
    overview:
      "State technological university of Madhya Pradesh. PrepUp's flagship catalog indexes RGPV end-semester question papers across core engineering branches with topic-mapped master questions and exam-ready solutions.",
    highlights: [
      "Full 70-mark end-semester CBCS paper structure",
      "Cross-year question clustering from 2020 to 2025 sessions",
      "Verified diagrams, complexity tables, and step-by-step derivations",
    ],
  },
  {
    id: "davv",
    slug: "davv",
    shortName: "DAVV (IET)",
    fullName: "Devi Ahilya Vishwavidyalaya — Institute of Engineering & Technology",
    location: "Indore, Madhya Pradesh",
    state: "Madhya Pradesh",
    schemeLabel: "CBCS Engineering Scheme",
    branchesCount: 6,
    subjectsCount: 12,
    papersIndexed: 48,
    status: "Expanding",
    overview:
      "Currently onboarding IET-DAVV B.E. question archives for Computer Science, Information Technology, and Electronics branches.",
    highlights: [
      "Core CS & IT semester papers in indexing queue",
      "Shared Engineering Mathematics & DSA coverage",
    ],
  },
  {
    id: "aktu",
    slug: "aktu",
    shortName: "AKTU",
    fullName: "Dr. A.P.J. Abdul Kalam Technical University",
    location: "Lucknow, Uttar Pradesh",
    state: "Uttar Pradesh",
    schemeLabel: "KCS / BCS Curriculum",
    branchesCount: 8,
    subjectsCount: 16,
    papersIndexed: 62,
    status: "Expanding",
    overview:
      "Indexing B.Tech core papers across odd and even semester university examinations with 10-mark and 2-mark question grouping.",
    highlights: [
      "Section A, B, and C structured question extraction",
      "CS & IT core subjects scheduled in upcoming expansion",
    ],
  },
  {
    id: "vtu",
    slug: "vtu",
    shortName: "VTU",
    fullName: "Visvesvaraya Technological University",
    location: "Belagavi, Karnataka",
    state: "Karnataka",
    schemeLabel: "2021 / 2022 Scheme",
    branchesCount: 7,
    subjectsCount: 14,
    papersIndexed: 54,
    status: "Expanding",
    overview:
      "Preparing 100-mark VTU module-wise question banks structured by Module 1–5 syllabus breakdowns.",
    highlights: [
      "Module-wise mapping aligned with VTU scheme updates",
      "High-repeat derivations and algorithm questions queued",
    ],
  },
] as const;

export const BRANCHES: readonly BranchItem[] = [
  {
    id: "cse",
    slug: "cse",
    universityId: "rgpv",
    code: "CS",
    name: "Computer Science Engineering",
    shortName: "CSE",
    semesters: [3, 4, 5],
  },
  {
    id: "it",
    slug: "it",
    universityId: "rgpv",
    code: "IT",
    name: "Information Technology",
    shortName: "IT",
    semesters: [3, 4],
  },
  {
    id: "ec",
    slug: "ec",
    universityId: "rgpv",
    code: "EC",
    name: "Electronics & Communication",
    shortName: "EC",
    semesters: [3],
  },
  {
    id: "davv-cs",
    slug: "cse",
    universityId: "davv",
    code: "CS",
    name: "Computer Science Engineering",
    shortName: "CSE",
    semesters: [3],
  },
] as const;

export const SUBJECTS: readonly SubjectItem[] = [
  {
    id: "cs-303",
    slug: "cs-303-data-structures",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    code: "CS-303",
    name: "Data Structures",
    credits: 4,
    totalPapersIndexed: 5,
    overview:
      "Foundational RGPV Semester 3 subject covering asymptotic analysis, arrays, stacks, queues, linked lists, trees, graphs, hashing, and sorting algorithms.",
    importantTopics: [
      "AVL Tree Rotations (LL, RR, LR, RL)",
      "Infix to Postfix Stack Conversion",
      "Dijkstra's & Prim's Graph Algorithms",
      "Quick Sort & Merge Sort Recurrence",
      "Doubly Linked List Operations",
      "B-Trees & Hashing Collisions",
    ],
  },
  {
    id: "cs-302",
    slug: "cs-302-discrete-structure",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    code: "CS-302",
    name: "Discrete Structure",
    credits: 4,
    totalPapersIndexed: 5,
    overview:
      "Mathematical foundations for computer science including set theory, relations, posets, lattices, propositional logic, algebraic groups, and graph theory.",
    importantTopics: [
      "Hasse Diagrams & Lattices",
      "Mathematical Induction & Pigeonhole Principle",
      "Euler & Hamiltonian Graphs",
      "Normal Forms (CNF / DNF)",
    ],
  },
  {
    id: "cs-304",
    slug: "cs-304-digital-systems",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    code: "CS-304",
    name: "Digital Systems",
    credits: 4,
    totalPapersIndexed: 5,
    overview:
      "Number systems, Boolean minimization via K-Maps, combinational logic, flip-flops, synchronous counters, registers, and ADC/DAC fundamentals.",
    importantTopics: [
      "4-Variable K-Map Simplification",
      "JK & D Flip-Flop Excitation Tables",
      "Multiplexer & Decoder Design",
      "Synchronous Mod-N Counters",
    ],
  },
  {
    id: "cs-402",
    slug: "cs-402-analysis-design-of-algorithms",
    universityId: "rgpv",
    branchId: "cse",
    semester: 4,
    code: "CS-402",
    name: "Analysis & Design of Algorithms",
    credits: 4,
    totalPapersIndexed: 5,
    overview:
      "Algorithm design paradigms including divide and conquer, greedy methods, dynamic programming, backtracking, branch and bound, and NP-completeness.",
    importantTopics: [
      "0/1 Knapsack (DP vs Greedy)",
      "Strassen's Matrix Multiplication",
      "N-Queens Backtracking",
      "Floyd-Warshall All-Pairs Shortest Path",
    ],
  },
  {
    id: "cs-502",
    slug: "cs-502-database-management-systems",
    universityId: "rgpv",
    branchId: "cse",
    semester: 5,
    code: "CS-502",
    name: "Database Management Systems",
    credits: 4,
    totalPapersIndexed: 5,
    overview:
      "ER modeling, relational algebra, SQL queries, normalization (1NF to BCNF), transaction ACID properties, concurrency control, and B+ tree indexing.",
    importantTopics: [
      "Normalization: 3NF & BCNF Decomposition",
      "Two-Phase Locking (2PL) Protocol",
      "Conflict Serializability & Precedence Graph",
      "Relational Algebra vs Tuple Calculus",
    ],
  },
  {
    id: "it-303",
    slug: "it-303-data-structures",
    universityId: "rgpv",
    branchId: "it",
    semester: 3,
    code: "IT-303",
    name: "Data Structures & Algorithms",
    credits: 4,
    totalPapersIndexed: 4,
    overview:
      "Linear and non-linear data structures, recursion, binary search trees, graph traversals, and hashing techniques for Information Technology.",
    importantTopics: [
      "Circular Queue & Deque",
      "Binary Tree Traversals",
      "BFS vs DFS Graph Traversal",
    ],
  },
  {
    id: "ec-303",
    slug: "ec-303-digital-system-design",
    universityId: "rgpv",
    branchId: "ec",
    semester: 3,
    code: "EC-303",
    name: "Digital System Design",
    credits: 4,
    totalPapersIndexed: 4,
    overview:
      "Combinational and sequential logic design, finite state machines, shift registers, and memory organization.",
    importantTopics: [
      "Mealy vs Moore State Machines",
      "K-Map & Quine-McCluskey Minimization",
    ],
  },
  {
    id: "davv-cs-303",
    slug: "davv-cs-303-data-structures",
    universityId: "davv",
    branchId: "davv-cs",
    semester: 3,
    code: "CS-3C3",
    name: "Data Structures",
    credits: 4,
    totalPapersIndexed: 3,
    overview:
      "Core linear structures, hierarchical trees, graphs, and sorting foundations for IET-DAVV Semester 3.",
    importantTopics: ["Linked Lists", "AVL Trees", "Quick Sort"],
  },
] as const;

export const CHAPTERS: readonly ChapterItem[] = [
  // CS-303 Data Structures (5 complete units)
  {
    id: "cs-303-u1",
    slug: "unit-1-introduction-arrays-recursion",
    subjectId: "cs-303",
    number: 1,
    title: "Introduction, Asymptotic Analysis & Arrays",
    overview:
      "Algorithmic complexity notation, space-time trade-offs, sparse matrix representation, and row/column-major array address calculation.",
    topics: [
      "Asymptotic Notations (Big-O, Omega, Theta)",
      "Sparse Matrix Representation",
      "2D Array Address Calculation",
    ],
    highPriorityCount: 2,
  },
  {
    id: "cs-303-u2",
    slug: "unit-2-stacks-queues-linked-lists",
    subjectId: "cs-303",
    number: 2,
    title: "Stacks, Queues & Linked Lists",
    overview:
      "LIFO and FIFO abstract data types, infix-to-postfix expression evaluation, circular queues, singly, doubly, and circular linked lists.",
    topics: [
      "Infix to Postfix Conversion",
      "Circular Queue Overflow & Underflow",
      "Doubly Linked List Insertion & Deletion",
    ],
    highPriorityCount: 3,
  },
  {
    id: "cs-303-u3",
    slug: "unit-3-trees-avl-heaps",
    subjectId: "cs-303",
    number: 3,
    title: "Trees, Binary Search Trees & AVL Trees",
    overview:
      "Tree terminology, recursive & iterative traversals, BST insertion/deletion, AVL self-balancing rotations, and B-Tree indexing basics.",
    topics: [
      "AVL Tree Rotations (LL, RR, LR, RL)",
      "Binary Tree Traversals & Reconstruction",
      "B-Tree & Threaded Binary Tree",
    ],
    highPriorityCount: 3,
  },
  {
    id: "cs-303-u4",
    slug: "unit-4-graphs-shortest-paths",
    subjectId: "cs-303",
    number: 4,
    title: "Graphs, Traversals & Spanning Trees",
    overview:
      "Adjacency matrix vs list representations, BFS and DFS traversals, Dijkstra's shortest path, and Prim's & Kruskal's minimum spanning trees.",
    topics: [
      "Dijkstra's Shortest Path Algorithm",
      "BFS & DFS Traversals",
      "Prim's & Kruskal's MST",
    ],
    highPriorityCount: 2,
  },
  {
    id: "cs-303-u5",
    slug: "unit-5-sorting-searching-hashing",
    subjectId: "cs-303",
    number: 5,
    title: "Searching, Sorting & Hashing",
    overview:
      "Binary search, Quick Sort, Merge Sort, Heap Sort complexity comparisons, hash functions, and collision resolution strategies.",
    topics: [
      "Quick Sort Partitioning & Complexity",
      "Hashing & Collision Resolution",
      "Merge Sort vs Heap Sort",
    ],
    highPriorityCount: 2,
  },
  // CS-302 Discrete Structure
  {
    id: "cs-302-u1",
    slug: "unit-1-sets-relations-lattices",
    subjectId: "cs-302",
    number: 1,
    title: "Sets, Relations, Posets & Lattices",
    overview:
      "Equivalence relations, partial orders, Hasse diagrams, distributive & complemented lattices.",
    topics: ["Hasse Diagrams", "Equivalence Classes", "Lattices"],
    highPriorityCount: 2,
  },
  {
    id: "cs-302-u2",
    slug: "unit-2-logic-proof-techniques",
    subjectId: "cs-302",
    number: 2,
    title: "Propositional Logic & Proof Methods",
    overview:
      "Logical equivalences, CNF/DNF forms, rules of inference, quantifiers, and mathematical induction.",
    topics: ["CNF & DNF Conversion", "Mathematical Induction"],
    highPriorityCount: 1,
  },
  // CS-304 Digital Systems
  {
    id: "cs-304-u1",
    slug: "unit-1-boolean-kmap-minimization",
    subjectId: "cs-304",
    number: 1,
    title: "Boolean Algebra & K-Map Minimization",
    overview:
      "Logic gates, SOP/POS canonical forms, 4-variable K-Map reduction, and universal gate realization.",
    topics: ["4-Variable K-Map", "NAND/NOR Universal Realization"],
    highPriorityCount: 2,
  },
  // CS-402 ADA
  {
    id: "cs-402-u1",
    slug: "unit-1-divide-conquer-dynamic-programming",
    subjectId: "cs-402",
    number: 1,
    title: "Divide & Conquer and Dynamic Programming",
    overview:
      "Recurrence relations, Master Theorem, Strassen multiplication, and 0/1 Knapsack dynamic programming.",
    topics: ["Master Theorem", "0/1 Knapsack DP"],
    highPriorityCount: 2,
  },
  // CS-502 DBMS
  {
    id: "cs-502-u1",
    slug: "unit-1-normalization-transactions",
    subjectId: "cs-502",
    number: 1,
    title: "Normalization & Transaction Concurrency",
    overview:
      "Functional dependencies, 1NF through BCNF decomposition, ACID properties, and Two-Phase Locking.",
    topics: ["3NF & BCNF Decomposition", "Conflict Serializability"],
    highPriorityCount: 2,
  },
] as const;

export const MASTER_QUESTIONS: readonly MasterQuestionItem[] = [
  {
    id: "q-cs303-avl-rotations",
    subjectId: "cs-303",
    chapterId: "cs-303-u3",
    topic: "AVL Tree Rotations (LL, RR, LR, RL)",
    masterQuestion:
      "Explain AVL Tree rotations (LL, RR, LR, and RL) with suitable insertion examples and balance factor calculations.",
    marks: 7,
    appearedInPapers: 4,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2024", "May 2023", "Dec 2022", "Nov 2020"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "What is an AVL tree? Explain LL, RR, LR, and RL rotations with examples by inserting keys 10, 20, 30, 15, 25.",
      },
      {
        year: "2023",
        session: "May/June",
        marks: 7,
        wording:
          "Define Balance Factor in AVL trees. Discuss single and double rotations used to restore height balance.",
      },
      {
        year: "2022",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Construct an AVL tree by inserting the elements 35, 50, 40, 25, 30, 60, 78, 20, 28 clearly showing all rotations.",
      },
      {
        year: "2020",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Write short notes on Height-Balanced Trees and explain LR and RL rotations with neat diagrams.",
      },
    ],
    diagram: {
      kind: "avl-rotations",
      title: "AVL Single & Double Rotation Cases",
      caption:
        "Left-Left (Right Rotate), Right-Right (Left Rotate), and Left-Right (Left-then-Right) rebalancing transitions.",
    },
    answerSummary:
      "An AVL (Adelson-Velsky and Landis) tree is a self-balancing Binary Search Tree where every node maintains a Balance Factor BF = height(left) − height(right) ∈ {-1, 0, +1}, guaranteeing O(log n) search, insertion, and deletion.",
    answerSections: [
      {
        heading: "1. Balance Factor Definition",
        body: "For any node N in a Binary Search Tree, its balance factor is computed as the height difference between its left and right subtrees:",
        bullets: [
          "BF(N) = Height(Left Subtree) − Height(Right Subtree)",
          "Valid balanced values: -1 (right-heavy by 1), 0 (equal height), +1 (left-heavy by 1).",
          "If insertion or deletion pushes BF to +2 or -2, rebalancing starts from the lowest unbalanced ancestor.",
        ],
      },
      {
        heading: "2. Four Standard Rebalancing Rotations",
        body: "Depending on the path taken from the unbalanced node Z down to the newly inserted node, one of four rotations restores balance:",
        bullets: [
          "LL Rotation (Right Rotation): Node inserted into the left subtree of the left child. Perform a single clockwise right rotation on Z.",
          "RR Rotation (Left Rotation): Node inserted into the right subtree of the right child. Perform a single counter-clockwise left rotation on Z.",
          "LR Rotation (Left-Right Double Rotation): Node inserted into the right subtree of the left child. First left-rotate the left child, then right-rotate Z.",
          "RL Rotation (Right-Left Double Rotation): Node inserted into the left subtree of the right child. First right-rotate the right child, then left-rotate Z.",
        ],
      },
      {
        heading: "3. Worked Example: Inserting 10, 20, 30, 15, 25",
        body: "Track the balance factors after each insertion to see RR and LR rebalancing in action:",
        bullets: [
          "Insert 10, 20 → Tree has root 10 (BF = -1) with right child 20 (BF = 0).",
          "Insert 30 → Node 10 becomes BF = -2 (Right-Right imbalance). Apply RR (Left Rotate at 10) → New root becomes 20 with left child 10 and right child 30 (all BF = 0).",
          "Insert 15 → Attaches as right child of 10 (BF of 10 = -1, BF of 20 = +1, balanced).",
          "Insert 25 → Attaches as left child of 30 (all nodes stay within {-1, 0, +1}).",
        ],
      },
    ],
    keyTakeaways: [
      "Always state the Balance Factor formula explicitly at the start of the answer.",
      "Single rotations (LL, RR) fix outer imbalances; double rotations (LR, RL) fix zig-zag inner imbalances.",
      "Worst-case time complexity for search, insert, and delete remains O(log n).",
    ],
  },
  {
    id: "q-cs303-infix-postfix",
    subjectId: "cs-303",
    chapterId: "cs-303-u2",
    topic: "Infix to Postfix Conversion",
    masterQuestion:
      "Write an algorithm to convert an Infix expression to Postfix form using a Stack and trace it with an example.",
    marks: 7,
    appearedInPapers: 4,
    totalAvailablePapers: 5,
    yearsAsked: ["May 2024", "Dec 2023", "May 2022", "Nov 2020"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "May/June",
        marks: 7,
        wording:
          "Convert the infix expression A + (B * C - (D / E ^ F) * G) * H into postfix using stack showing each step in tabular form.",
      },
      {
        year: "2023",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Write an algorithm to convert infix to postfix expression and explain operator precedence and associativity.",
      },
    ],
    diagram: {
      kind: "stack-queue",
      title: "Stack Operator Push/Pop Flow",
      caption:
        "Operators are pushed based on precedence while operands stream directly to the postfix output buffer.",
    },
    answerSummary:
      "A stack temporarily holds operators and left parentheses in LIFO order so higher-precedence operations are emitted before lower-precedence ones in O(n) time.",
    answerSections: [
      {
        heading: "1. Operator Precedence & Associativity",
        body: "Use strict precedence rules when comparing the scanned token against the stack top:",
        bullets: [
          "Highest: Exponentiation (^) — Right-to-Left associative",
          "Medium: Multiplication (*) and Division (/) — Left-to-Right associative",
          "Lowest: Addition (+) and Subtraction (-) — Left-to-Right associative",
        ],
      },
      {
        heading: "2. Step-by-Step Algorithm",
        body: "Scan the infix string from left to right after appending ')' and pushing '(' onto the stack:",
        bullets: [
          "If operand: append directly to postfix output.",
          "If '(': push onto stack.",
          "If operator: pop while stack top has higher or equal precedence (for left-associative operators), then push current operator.",
          "If ')': pop and append until matching '(' is popped and discarded.",
        ],
        code: `while (token = nextToken()) {
  if (isOperand(token)) output.push(token);
  else if (token === '(') stack.push(token);
  else if (token === ')') {
    while (stack.top() !== '(') output.push(stack.pop());
    stack.pop();
  } else {
    while (precedence(stack.top()) >= precedence(token))
      output.push(stack.pop());
    stack.push(token);
  }
}`,
      },
    ],
    keyTakeaways: [
      "Draw the 3-column trace table (Symbol Scanned | Stack | Postfix Output) to secure full marks.",
      "Mention Right-to-Left associativity for '^' explicitly.",
    ],
  },
  {
    id: "q-cs303-dijkstra",
    subjectId: "cs-303",
    chapterId: "cs-303-u4",
    topic: "Dijkstra's Shortest Path Algorithm",
    masterQuestion:
      "Explain Dijkstra's single-source shortest path algorithm with step-by-step trace and time complexity analysis.",
    marks: 7,
    appearedInPapers: 4,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2024", "May 2024", "Dec 2022", "May 2021"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Apply Dijkstra's algorithm to find shortest paths from vertex A to all other vertices in the given weighted graph.",
      },
      {
        year: "2022",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Write Dijkstra's shortest path algorithm. Why does it fail for negative edge weights?",
      },
    ],
    diagram: {
      kind: "dijkstra-graph",
      title: "Weighted Directed Graph Edge Relaxation",
      caption:
        "Greedy selection of the minimum unvisited vertex distance followed by neighbor edge relaxation.",
    },
    answerSummary:
      "Dijkstra's greedy algorithm computes shortest paths from a single source in graphs with non-negative edge weights by repeatedly finalizing the closest unvisited vertex and relaxing outgoing edges.",
    answerSections: [
      {
        heading: "1. Core Relaxation Step",
        body: "Maintain dist[] initialized to 0 at source S and ∞ for all other vertices. When vertex u is finalized, check each outgoing edge (u, v) with weight w:",
        bullets: [
          "If dist[u] + w < dist[v], update dist[v] = dist[u] + w and parent[v] = u.",
          "Once a vertex is popped from the unvisited priority queue, its shortest distance is final (assuming w ≥ 0).",
        ],
      },
      {
        heading: "2. Complexity & Negative Edge Limitation",
        body: "Performance depends on the priority queue implementation:",
        bullets: [
          "Adjacency Matrix + linear scan: O(V²)",
          "Adjacency List + Binary Min-Heap: O((V + E) log V)",
          "Negative weights break the greedy invariant because a later negative edge could shorten an already-finalized path.",
        ],
      },
    ],
    keyTakeaways: [
      "Always include the relaxation condition dist[u] + w(u,v) < dist[v].",
      "Explain why negative edge weights are not permitted.",
    ],
  },
  {
    id: "q-cs303-doubly-linked-list",
    subjectId: "cs-303",
    chapterId: "cs-303-u2",
    topic: "Doubly Linked List Insertion & Deletion",
    masterQuestion:
      "Write algorithms to insert a node at a given position and delete a specific node in a Doubly Linked List.",
    marks: 7,
    appearedInPapers: 3,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2023", "May 2022", "Nov 2020"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2023",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Compare singly and doubly linked lists. Write C functions for insertion after a given node and deletion from end in DLL.",
      },
    ],
    diagram: {
      kind: "linked-list",
      title: "Doubly Linked List Pointer Re-wiring",
      caption:
        "Updating prev and next pointers safely without losing references during middle insertion.",
    },
    answerSummary:
      "A Doubly Linked List stores both prev and next pointers in every node, allowing O(1) deletion when the target node pointer is given and bidirectional traversal.",
    answerSections: [
      {
        heading: "1. Node Structure",
        body: "Each node holds data alongside two self-referential pointers:",
        code: `struct Node {
  int data;
  struct Node* prev;
  struct Node* next;
};`,
      },
      {
        heading: "2. Insertion After Given Node (prevNode)",
        body: "Always link the new node outward before breaking existing links:",
        bullets: [
          "newNode->next = prevNode->next",
          "newNode->prev = prevNode",
          "if (prevNode->next != NULL) prevNode->next->prev = newNode",
          "prevNode->next = newNode",
        ],
      },
    ],
    keyTakeaways: [
      "Draw the before-and-after 4-pointer update diagram clearly.",
      "Always check NULL edge cases for head and tail nodes.",
    ],
  },
  {
    id: "q-cs303-bst-traversals",
    subjectId: "cs-303",
    chapterId: "cs-303-u3",
    topic: "Binary Tree Traversals & Reconstruction",
    masterQuestion:
      "Construct a Binary Tree given its Preorder and Inorder traversals, and write non-recursive Inorder traversal using a Stack.",
    marks: 7,
    appearedInPapers: 3,
    totalAvailablePapers: 5,
    yearsAsked: ["May 2024", "May 2023", "Dec 2021"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "May/June",
        marks: 7,
        wording:
          "Given Inorder: D B E A F C G and Preorder: A B D E C F G, construct the binary tree and find its Postorder traversal.",
      },
    ],
    diagram: {
      kind: "bst-traversal",
      title: "Preorder + Inorder Tree Reconstruction",
      caption:
        "Root comes from Preorder while left and right subtrees split around that root in Inorder.",
    },
    answerSummary:
      "Preorder identifies each subtree root first, while Inorder partitions remaining nodes into left and right subtrees around that root.",
    answerSections: [
      {
        heading: "1. Reconstruction Rule",
        body: "Repeat recursively on each slice:",
        bullets: [
          "Pick the first element in Preorder (A) as the root.",
          "Locate A in Inorder (D B E | A | F C G) to identify Left = {D, B, E} and Right = {F, C, G}.",
          "Recurse on Left and Right slices until leaf nodes remain.",
        ],
      },
      {
        heading: "2. Postorder Result",
        body: "Visiting Left → Right → Root yields: D E B F G C A.",
      },
    ],
    keyTakeaways: [
      "Preorder + Inorder OR Postorder + Inorder uniquely defines a binary tree.",
      "Preorder + Postorder alone cannot uniquely reconstruct general binary trees.",
    ],
  },
  {
    id: "q-cs303-quicksort",
    subjectId: "cs-303",
    chapterId: "cs-303-u5",
    topic: "Quick Sort Partitioning & Complexity",
    masterQuestion:
      "Write the Quick Sort algorithm using divide-and-conquer and analyze its best, average, and worst-case time complexity.",
    marks: 7,
    appearedInPapers: 3,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2024", "Dec 2023", "May 2022"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Sort the array [45, 23, 78, 12, 56, 9, 34] using Quick Sort showing pivot partitioning at each pass.",
      },
    ],
    diagram: {
      kind: "divide-conquer",
      title: "Quick Sort Divide-and-Conquer Partition Tree",
      caption:
        "Each partition places the pivot in its final sorted index with smaller keys left and larger keys right.",
    },
    answerSummary:
      "Quick Sort partitions an array around a pivot in O(n) and recursively sorts left and right subarrays, achieving O(n log n) average time and O(n²) worst case on skewed splits.",
    answerSections: [
      {
        heading: "1. Recurrence & Complexity Cases",
        body: "Complexity depends directly on partition balance:",
        bullets: [
          "Best / Average Case: T(n) = 2T(n/2) + O(n) → O(n log n)",
          "Worst Case (already sorted with end pivot): T(n) = T(n-1) + O(n) → O(n²)",
          "Auxiliary Stack Space: O(log n) average, O(n) worst case.",
        ],
      },
    ],
    keyTakeaways: [
      "Randomized pivot selection or median-of-three avoids O(n²) on sorted inputs.",
      "Quick Sort is in-place (no extra O(n) merge array) but not stable.",
    ],
  },
  {
    id: "q-cs303-asymptotic",
    subjectId: "cs-303",
    chapterId: "cs-303-u1",
    topic: "Asymptotic Notations (Big-O, Omega, Theta)",
    masterQuestion:
      "Define Big-O (O), Omega (Ω), and Theta (Θ) asymptotic notations with formal inequalities and graphical representation.",
    marks: 7,
    appearedInPapers: 3,
    totalAvailablePapers: 5,
    yearsAsked: ["May 2023", "Dec 2022", "Nov 2020"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2023",
        session: "May/June",
        marks: 7,
        wording:
          "Explain asymptotic notations used in algorithm analysis with suitable mathematical definitions.",
      },
    ],
    answerSummary:
      "Asymptotic notations describe algorithm growth rates as input size n → ∞ independent of hardware speed.",
    answerSections: [
      {
        heading: "1. Formal Mathematical Bounds",
        body: "Given positive constants c, c₁, c₂ and threshold n₀:",
        bullets: [
          "Big-O (Upper Bound): f(n) = O(g(n)) if 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀.",
          "Omega (Lower Bound): f(n) = Ω(g(n)) if 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀.",
          "Theta (Tight Bound): f(n) = Θ(g(n)) if c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀.",
        ],
      },
    ],
    keyTakeaways: [
      "Write exact inequalities with constants c > 0 and n ≥ n₀.",
      "Contrast worst-case O(n) vs tight bound Θ(n).",
    ],
  },
  {
    id: "q-cs303-sparse-matrix",
    subjectId: "cs-303",
    chapterId: "cs-303-u1",
    topic: "Sparse Matrix Representation",
    masterQuestion:
      "What is a Sparse Matrix? Explain 3-tuple (triplet) array representation and fast transpose algorithm.",
    marks: 7,
    appearedInPapers: 2,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2023", "May 2021"],
    priority: "medium",
    answerStatus: "Published",
    variations: [
      {
        year: "2023",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Explain sparse matrix triplet representation and compute memory saved for a 10x10 matrix with 8 non-zero elements.",
      },
    ],
    answerSummary:
      "A sparse matrix has predominantly zero entries; storing only (row, col, value) triples eliminates wasted memory and speeds up operations.",
    answerSections: [
      {
        heading: "1. 3-Tuple Structure",
        body: "Row 0 stores metadata (total rows, total cols, count of non-zero elements), and subsequent rows store non-zero coordinates.",
      },
    ],
    keyTakeaways: [
      "Standard storage uses m × n cells; triplet uses (k + 1) × 3 entries.",
    ],
  },
  {
    id: "q-cs303-circular-queue",
    subjectId: "cs-303",
    chapterId: "cs-303-u2",
    topic: "Circular Queue Overflow & Underflow",
    masterQuestion:
      "Explain why a Circular Queue overcomes linear queue limitations. Write Enqueue and Dequeue algorithms.",
    marks: 7,
    appearedInPapers: 2,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2024", "May 2022"],
    priority: "medium",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Give overflow and underflow conditions for a circular queue of size N and write insert/delete operations.",
      },
    ],
    answerSummary:
      "Circular queues wrap rear and front pointers using modulo arithmetic ((rear + 1) % N), reusing freed slots at the start of the array.",
    answerSections: [
      {
        heading: "1. Full & Empty Conditions",
        body: "Using front and rear initialized to -1:",
        bullets: [
          "Empty (Underflow): front == -1",
          "Full (Overflow): (rear + 1) % N == front",
        ],
      },
    ],
    keyTakeaways: ["Always use modulo % N when advancing front or rear."],
  },
  {
    id: "q-cs303-hashing",
    subjectId: "cs-303",
    chapterId: "cs-303-u5",
    topic: "Hashing & Collision Resolution",
    masterQuestion:
      "Define Hashing and Collision. Compare Separate Chaining with Open Addressing (Linear Probing, Quadratic Probing, Double Hashing).",
    marks: 7,
    appearedInPapers: 2,
    totalAvailablePapers: 5,
    yearsAsked: ["May 2024", "Dec 2021"],
    priority: "medium",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "May/June",
        marks: 7,
        wording:
          "Insert keys 12, 18, 13, 2, 3, 23, 5, 15 into a hash table of size 10 using h(k) = k mod 10 and linear probing.",
      },
    ],
    answerSummary:
      "Hashing maps keys directly to table buckets in O(1) expected time; collisions occur when two distinct keys hash to the same index.",
    answerSections: [
      {
        heading: "1. Collision Resolution Techniques",
        body: "Primary approaches split into open vs closed hashing:",
        bullets: [
          "Separate Chaining: Each slot holds a linked list of colliding keys.",
          "Linear Probing: (h(k) + i) % m — simple but causes primary clustering.",
          "Double Hashing: (h₁(k) + i·h₂(k)) % m — minimizes clustering.",
        ],
      },
    ],
    keyTakeaways: ["Explain load factor α = n / m and primary clustering."],
  },
  // CS-302, CS-304, CS-402, CS-502 representative questions
  {
    id: "q-cs302-hasse",
    subjectId: "cs-302",
    chapterId: "cs-302-u1",
    topic: "Hasse Diagrams",
    masterQuestion:
      "Draw the Hasse diagram for the divisibility relation on set A = {1, 2, 3, 6, 12, 24} and determine whether it forms a lattice.",
    marks: 7,
    appearedInPapers: 4,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2024", "May 2023", "Dec 2022", "Nov 2020"],
    priority: "high",
    answerStatus: "Verified",
    variations: [
      {
        year: "2024",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Define Poset and Lattice. Draw the Hasse diagram for D24 under divisibility.",
      },
    ],
    answerSummary:
      "A Hasse diagram omits reflexive self-loops and transitive edges from a finite Poset; if every pair of elements has a unique GLB and LUB, it forms a Lattice.",
    answerSections: [
      {
        heading: "1. Lattice Verification",
        body: "For divisibility on divisors of 24, LUB(a, b) = lcm(a, b) and GLB(a, b) = gcd(a, b), both inside A.",
      },
    ],
    keyTakeaways: ["Verify both Join (LUB) and Meet (GLB) exist for all pairs."],
  },
  {
    id: "q-cs304-kmap",
    subjectId: "cs-304",
    chapterId: "cs-304-u1",
    topic: "4-Variable K-Map",
    masterQuestion:
      "Simplify F(A, B, C, D) = Σm(0, 1, 2, 5, 8, 9, 10) + d(3, 7, 11) using a 4-variable Karnaugh Map and realize with NAND gates.",
    marks: 7,
    appearedInPapers: 4,
    totalAvailablePapers: 5,
    yearsAsked: ["May 2024", "Dec 2023", "Dec 2022", "May 2021"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "May/June",
        marks: 7,
        wording:
          "Minimize the 4-variable switching function with don't-care conditions using K-Map.",
      },
    ],
    diagram: {
      kind: "kmap-logic",
      title: "4-Variable Gray-Code K-Map Grouping",
      caption:
        "Quad and octet implicant grouping exploiting don't-care cells to minimize gate count.",
    },
    answerSummary:
      "Grouping prime implicants in powers of 2 using Gray-code ordering eliminates redundant literals and maps directly to two-level NAND-NAND logic.",
    answerSections: [
      {
        heading: "1. Prime Implicant Grouping",
        body: "Use don't-cares only when they enlarge an existing 1-cell group to a quad or octet.",
      },
    ],
    keyTakeaways: ["Never form a group containing only don't-care (X) cells."],
  },
  {
    id: "q-cs402-knapsack",
    subjectId: "cs-402",
    chapterId: "cs-402-u1",
    topic: "0/1 Knapsack DP",
    masterQuestion:
      "Solve the 0/1 Knapsack problem using Dynamic Programming and explain how it differs from Fractional Knapsack.",
    marks: 7,
    appearedInPapers: 4,
    totalAvailablePapers: 5,
    yearsAsked: ["Dec 2024", "May 2023", "Dec 2022", "Nov 2020"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "Nov/Dec",
        marks: 7,
        wording:
          "Find optimal profit for 0/1 Knapsack with capacity M = 8, weights (2, 3, 4, 5) and profits (1, 2, 5, 6).",
      },
    ],
    answerSummary:
      "0/1 Knapsack cannot split items, so greedy value/weight ordering can fail; DP builds an optimal substructure table in O(n·W) pseudo-polynomial time.",
    answerSections: [
      {
        heading: "1. DP Recurrence",
        body: "V[i][w] = max(V[i-1][w], pᵢ + V[i-1][w - wᵢ]) when wᵢ ≤ w.",
      },
    ],
    keyTakeaways: ["Show the full DP table and trace back chosen items (0 or 1)."],
  },
  {
    id: "q-cs502-normalization",
    subjectId: "cs-502",
    chapterId: "cs-502-u1",
    topic: "3NF & BCNF Decomposition",
    masterQuestion:
      "Compare 3NF and BCNF with functional dependency examples and show lossless-join decomposition.",
    marks: 7,
    appearedInPapers: 4,
    totalAvailablePapers: 5,
    yearsAsked: ["May 2024", "Dec 2023", "May 2023", "Dec 2021"],
    priority: "high",
    answerStatus: "Published",
    variations: [
      {
        year: "2024",
        session: "May/June",
        marks: 7,
        wording:
          "Why is BCNF stronger than 3NF? Give an example of a relation in 3NF that is not in BCNF.",
      },
    ],
    diagram: {
      kind: "dbms-normalization",
      title: "1NF → 2NF → 3NF → BCNF Normal Form Hierarchy",
      caption:
        "Progressive elimination of partial, transitive, and non-superkey functional dependencies.",
    },
    answerSummary:
      "Every BCNF relation is in 3NF, while BCNF removes all anomalies caused when a non-superkey determines a prime attribute.",
    answerSections: [
      {
        heading: "1. Formal Rule Comparison",
        body: "For every non-trivial FD X → Y: BCNF requires X to be a superkey; 3NF also permits Y to be a prime attribute.",
      },
    ],
    keyTakeaways: [
      "BCNF guarantees lossless join, whereas 3NF guarantees both lossless join and dependency preservation.",
    ],
  },
] as const;

export const PYQ_PAPERS: readonly PyqPaperItem[] = [
  {
    id: "rgpv-cs303-dec2024",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    subjectId: "cs-303",
    subjectCode: "CS-303",
    subjectName: "Data Structures",
    year: 2024,
    session: "Nov/Dec",
    examDateLabel: "December 2024",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Unit-wise Choice (Attempt any 5 full questions)",
        instructions: "All questions carry equal marks (14 marks each, split into parts a & b). Assume suitable data if missing.",
        questions: [
          { label: "Q1 (a)", marks: 7, text: "Define asymptotic notations Big-O, Omega, and Theta with mathematical inequalities." },
          { label: "Q1 (b)", marks: 7, text: "Explain sparse matrix 3-tuple representation and calculate address in row-major 2D array." },
          { label: "Q2 (a)", marks: 7, text: "Give overflow and underflow conditions for a circular queue of size N and write insert/delete operations." },
          { label: "Q3 (a)", marks: 7, text: "What is an AVL tree? Explain LL, RR, LR, and RL rotations with examples by inserting keys 10, 20, 30, 15, 25." },
          { label: "Q4 (a)", marks: 7, text: "Apply Dijkstra's algorithm to find shortest paths from vertex A to all other vertices in a weighted graph." },
          { label: "Q5 (a)", marks: 7, text: "Sort the array [45, 23, 78, 12, 56, 9, 34] using Quick Sort showing pivot partitioning at each pass." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs303-may2024",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    subjectId: "cs-303",
    subjectCode: "CS-303",
    subjectName: "Data Structures",
    year: 2024,
    session: "May/June",
    examDateLabel: "May 2024",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions. Each question carries 14 marks.",
        questions: [
          { label: "Q1 (a)", marks: 7, text: "Convert the infix expression A + (B * C - (D / E ^ F) * G) * H into postfix using stack." },
          { label: "Q2 (a)", marks: 7, text: "Given Inorder: D B E A F C G and Preorder: A B D E C F G, construct the binary tree." },
          { label: "Q3 (a)", marks: 7, text: "Apply Dijkstra's shortest path algorithm and explain time complexity with Min-Heap." },
          { label: "Q4 (b)", marks: 7, text: "Insert keys 12, 18, 13, 2, 3, 23, 5, 15 into a hash table of size 10 using linear probing." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs303-dec2023",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    subjectId: "cs-303",
    subjectCode: "CS-303",
    subjectName: "Data Structures",
    year: 2023,
    session: "Nov/Dec",
    examDateLabel: "December 2023",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions.",
        questions: [
          { label: "Q1 (a)", marks: 7, text: "Explain sparse matrix triplet representation and compute memory savings." },
          { label: "Q2 (a)", marks: 7, text: "Write an algorithm to convert infix to postfix expression and explain precedence." },
          { label: "Q3 (b)", marks: 7, text: "Compare singly and doubly linked lists. Write insertion after a given node in DLL." },
          { label: "Q5 (a)", marks: 7, text: "Write Quick Sort algorithm and derive its best and worst case time complexity." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs303-may2023",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    subjectId: "cs-303",
    subjectCode: "CS-303",
    subjectName: "Data Structures",
    year: 2023,
    session: "May/June",
    examDateLabel: "May 2023",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions.",
        questions: [
          { label: "Q1 (a)", marks: 7, text: "Explain asymptotic notations used in algorithm analysis." },
          { label: "Q3 (a)", marks: 7, text: "Define Balance Factor in AVL trees and discuss single and double rotations." },
          { label: "Q3 (b)", marks: 7, text: "Explain binary tree reconstruction from Inorder and Preorder traversals." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs303-dec2022",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    subjectId: "cs-303",
    subjectCode: "CS-303",
    subjectName: "Data Structures",
    year: 2022,
    session: "Nov/Dec",
    examDateLabel: "December 2022",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions.",
        questions: [
          { label: "Q1 (b)", marks: 7, text: "Explain Big-O, Omega, and Theta notations with graph." },
          { label: "Q3 (a)", marks: 7, text: "Construct an AVL tree by inserting 35, 50, 40, 25, 30, 60, 78, 20, 28." },
          { label: "Q4 (a)", marks: 7, text: "Write Dijkstra's shortest path algorithm and state why negative edges fail." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs302-dec2024",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    subjectId: "cs-302",
    subjectCode: "CS-302",
    subjectName: "Discrete Structure",
    year: 2024,
    session: "Nov/Dec",
    examDateLabel: "December 2024",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions.",
        questions: [
          { label: "Q1 (a)", marks: 7, text: "Define Poset and Lattice. Draw the Hasse diagram for D24 under divisibility." },
          { label: "Q2 (b)", marks: 7, text: "Prove by mathematical induction that 1^2 + 2^2 + ... + n^2 = n(n+1)(2n+1)/6." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs304-may2024",
    universityId: "rgpv",
    branchId: "cse",
    semester: 3,
    subjectId: "cs-304",
    subjectCode: "CS-304",
    subjectName: "Digital Systems",
    year: 2024,
    session: "May/June",
    examDateLabel: "May 2024",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions.",
        questions: [
          { label: "Q1 (a)", marks: 7, text: "Minimize F(A, B, C, D) = Sum(0, 1, 2, 5, 8, 9, 10) + d(3, 7, 11) using K-Map." },
          { label: "Q3 (a)", marks: 7, text: "Design a synchronous Mod-6 counter using JK Flip-Flops." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs402-dec2024",
    universityId: "rgpv",
    branchId: "cse",
    semester: 4,
    subjectId: "cs-402",
    subjectCode: "CS-402",
    subjectName: "Analysis & Design of Algorithms",
    year: 2024,
    session: "Nov/Dec",
    examDateLabel: "December 2024",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions.",
        questions: [
          { label: "Q2 (a)", marks: 7, text: "Solve 0/1 Knapsack for capacity M = 8, weights (2, 3, 4, 5), profits (1, 2, 5, 6)." },
          { label: "Q4 (a)", marks: 7, text: "Apply Floyd-Warshall all-pairs shortest path algorithm on a 4-vertex directed graph." },
        ],
      },
    ],
  },
  {
    id: "rgpv-cs502-may2024",
    universityId: "rgpv",
    branchId: "cse",
    semester: 5,
    subjectId: "cs-502",
    subjectCode: "CS-502",
    subjectName: "Database Management Systems",
    year: 2024,
    session: "May/June",
    examDateLabel: "May 2024",
    duration: "3 Hours",
    maxMarks: 70,
    questionCount: 8,
    scheme: "CBCS Grading System",
    sections: [
      {
        name: "Main Examination Paper",
        instructions: "Attempt any five questions.",
        questions: [
          { label: "Q1 (a)", marks: 7, text: "Why is BCNF stronger than 3NF? Give an example of a relation in 3NF that is not in BCNF." },
          { label: "Q3 (b)", marks: 7, text: "Explain Two-Phase Locking (2PL) protocol and how strict 2PL prevents cascading rollbacks." },
        ],
      },
    ],
  },
] as const;

// Lookup helpers shared cleanly across public pages
export function getUniversityBySlug(slug: string): UniversitySummary | undefined {
  return UNIVERSITIES.find((u) => u.slug === slug);
}

export function getBranchesByUniversity(universityId: string): readonly BranchItem[] {
  return BRANCHES.filter((b) => b.universityId === universityId);
}

export function getSubjectsByFilter(params: {
  universityId?: string;
  branchId?: string;
  semester?: number;
}): readonly SubjectItem[] {
  return SUBJECTS.filter((s) => {
    if (params.universityId && s.universityId !== params.universityId) return false;
    if (params.branchId && s.branchId !== params.branchId) return false;
    if (params.semester && s.semester !== params.semester) return false;
    return true;
  });
}

export function getSubjectBySlug(slug: string): SubjectItem | undefined {
  return SUBJECTS.find((s) => s.slug === slug);
}

export function getSubjectById(id: string): SubjectItem | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function getChaptersBySubject(subjectId: string): readonly ChapterItem[] {
  return CHAPTERS.filter((c) => c.subjectId === subjectId).sort(
    (a, b) => a.number - b.number
  );
}

export function getChapterBySlug(
  subjectId: string,
  chapterSlug: string
): ChapterItem | undefined {
  return CHAPTERS.find(
    (c) => c.subjectId === subjectId && c.slug === chapterSlug
  );
}

export function getQuestionsBySubject(
  subjectId: string
): readonly MasterQuestionItem[] {
  return MASTER_QUESTIONS.filter((q) => q.subjectId === subjectId);
}

export function getQuestionsByChapter(
  chapterId: string
): readonly MasterQuestionItem[] {
  return MASTER_QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getQuestionById(id: string): MasterQuestionItem | undefined {
  return MASTER_QUESTIONS.find((q) => q.id === id);
}

export function formatHistoricalFrequency(
  appeared: number,
  total: number
): { pct: number; label: string } {
  const pct = total > 0 ? Math.round((appeared / total) * 100) : 0;
  return {
    pct,
    label: `${appeared}/${total} papers (${pct}% historical frequency)`,
  };
}
