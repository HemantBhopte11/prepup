-- Seed core RGPV curriculum & sample master questions into Supabase PostgreSQL

insert into public.universities (id, slug, short_name, full_name, location, state, scheme_label, status, overview)
values
  ('rgpv', 'rgpv', 'RGPV', 'Rajiv Gandhi Proudyogiki Vishwavidyalaya', 'Bhopal, Madhya Pradesh', 'Madhya Pradesh', 'CBCS / Grading Scheme (2020–2025)', 'Active', 'State technological university of Madhya Pradesh.'),
  ('davv', 'davv', 'DAVV (IET)', 'Devi Ahilya Vishwavidyalaya — IET', 'Indore, Madhya Pradesh', 'Madhya Pradesh', 'CBCS Engineering Scheme', 'Expanding', 'Onboarding IET-DAVV B.E. question archives.'),
  ('aktu', 'aktu', 'AKTU', 'Dr. A.P.J. Abdul Kalam Technical University', 'Lucknow, Uttar Pradesh', 'Uttar Pradesh', 'KCS / BCS Curriculum', 'Expanding', 'Indexing B.Tech core papers.'),
  ('vtu', 'vtu', 'VTU', 'Visvesvaraya Technological University', 'Belagavi, Karnataka', 'Karnataka', '2021 / 2022 Scheme', 'Expanding', 'Module-wise question banks in queue.')
on conflict (id) do nothing;

insert into public.branches (id, university_id, slug, code, name, short_name)
values
  ('cse', 'rgpv', 'cse', 'CS', 'Computer Science Engineering', 'CSE'),
  ('it', 'rgpv', 'it', 'IT', 'Information Technology', 'IT'),
  ('ec', 'rgpv', 'ec', 'EC', 'Electronics & Communication', 'EC')
on conflict (id) do nothing;

insert into public.academic_schemes (id, university_id, name, effective_years, grading_model)
values
  ('scheme-rgpv-cbcs', 'rgpv', 'RGPV CBCS Grading System', '2020–2025', '70 Theory + 30 Internal')
on conflict (id) do nothing;

insert into public.semesters (id, branch_id, number, label)
values
  ('cse-sem-3', 'cse', 3, 'Semester 3'),
  ('cse-sem-4', 'cse', 4, 'Semester 4'),
  ('cse-sem-5', 'cse', 5, 'Semester 5')
on conflict (id) do nothing;

insert into public.subjects (id, university_id, branch_id, slug, code, name, semester, credits, total_papers_indexed, overview, important_topics)
values
  ('cs-303', 'rgpv', 'cse', 'cs-303-data-structures', 'CS-303', 'Data Structures', 3, 4, 5, 'Asymptotic analysis, stacks, queues, linked lists, trees, graphs, hashing, and sorting.', '["AVL Tree Rotations (LL, RR, LR, RL)", "Infix to Postfix Stack Conversion", "Dijkstra & Prim Graph Algorithms", "Quick Sort Complexity"]'::jsonb),
  ('cs-302', 'rgpv', 'cse', 'cs-302-discrete-structure', 'CS-302', 'Discrete Structure', 3, 4, 5, 'Set theory, relations, posets, lattices, propositional logic, and graph theory.', '["Hasse Diagrams & Lattices", "Mathematical Induction"]'::jsonb),
  ('cs-402', 'rgpv', 'cse', 'cs-402-analysis-design-of-algorithms', 'CS-402', 'Analysis & Design of Algorithms', 4, 4, 5, 'Divide and conquer, greedy methods, dynamic programming, and backtracking.', '["0/1 Knapsack DP", "Floyd-Warshall"]'::jsonb),
  ('cs-502', 'rgpv', 'cse', 'cs-502-database-management-systems', 'CS-502', 'Database Management Systems', 5, 4, 5, 'ER modeling, relational algebra, normalization, transactions, and indexing.', '["3NF & BCNF Decomposition", "Two-Phase Locking"]'::jsonb)
on conflict (id) do nothing;

insert into public.chapters (id, subject_id, slug, number, title, overview, topics)
values
  ('cs-303-u1', 'cs-303', 'unit-1-introduction-arrays-recursion', 1, 'Introduction, Asymptotic Analysis & Arrays', 'Algorithmic complexity notation and sparse matrices.', '["Asymptotic Notations (Big-O, Omega, Theta)", "Sparse Matrix Representation"]'::jsonb),
  ('cs-303-u2', 'cs-303', 'unit-2-stacks-queues-linked-lists', 2, 'Stacks, Queues & Linked Lists', 'LIFO/FIFO ADTs and linked lists.', '["Infix to Postfix Conversion", "Circular Queue Overflow & Underflow", "Doubly Linked List Insertion & Deletion"]'::jsonb),
  ('cs-303-u3', 'cs-303', 'unit-3-trees-avl-heaps', 3, 'Trees, Binary Search Trees & AVL Trees', 'Tree traversals, BST operations, and AVL rotations.', '["AVL Tree Rotations (LL, RR, LR, RL)", "Binary Tree Traversals & Reconstruction"]'::jsonb),
  ('cs-303-u4', 'cs-303', 'unit-4-graphs-shortest-paths', 4, 'Graphs, Traversals & Spanning Trees', 'BFS/DFS, Dijkstra, and MST.', '["Dijkstra''s Shortest Path Algorithm"]'::jsonb),
  ('cs-303-u5', 'cs-303', 'unit-5-sorting-searching-hashing', 5, 'Searching, Sorting & Hashing', 'Quick Sort, Merge Sort, and collision resolution.', '["Quick Sort Partitioning & Complexity", "Hashing & Collision Resolution"]'::jsonb)
on conflict (id) do nothing;

insert into public.master_questions (id, subject_id, chapter_id, topic, master_question, marks, appeared_in_papers, total_available_papers, priority)
values
  ('q-cs303-avl-rotations', 'cs-303', 'cs-303-u3', 'AVL Tree Rotations (LL, RR, LR, RL)', 'Explain AVL Tree rotations (LL, RR, LR, and RL) with suitable insertion examples and balance factor calculations.', 7, 4, 5, 'high'),
  ('q-cs303-infix-postfix', 'cs-303', 'cs-303-u2', 'Infix to Postfix Conversion', 'Write an algorithm to convert an Infix expression to Postfix form using a Stack and trace it with an example.', 7, 4, 5, 'high'),
  ('q-cs303-dijkstra', 'cs-303', 'cs-303-u4', 'Dijkstra''s Shortest Path Algorithm', 'Explain Dijkstra''s single-source shortest path algorithm with step-by-step trace and time complexity analysis.', 7, 4, 5, 'high')
on conflict (id) do nothing;

insert into public.answers (id, master_question_id, status, summary)
values
  ('ans-q-cs303-avl-rotations', 'q-cs303-avl-rotations', 'Published', 'An AVL tree maintains BF in {-1, 0, +1} using single (LL, RR) and double (LR, RL) rotations in O(log n) time.'),
  ('ans-q-cs303-infix-postfix', 'q-cs303-infix-postfix', 'Published', 'Operators are stacked in LIFO order using precedence and associativity rules to emit postfix tokens in O(n) time.')
on conflict (id) do nothing;
