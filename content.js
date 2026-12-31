/**
 * Edit this file to update your homepage.
 * No build step is needed: save the file and refresh index.html in your browser.
 */
window.SITE_DATA = {
  profile: {
    name: "Ramanujan Sridharan",
    publishingName: "M. S. Ramanujan",
    title: "Associate Professor",
    affiliationHtml:
      '<a href="https://warwick.ac.uk/fac/sci/dcs/">Department of Computer Science</a>, ' +
      '<a href="https://warwick.ac.uk/">University of Warwick</a>',
    photo: "assets/photo.webp",
    photoAlt: "Portrait of Ramanujan Sridharan",
    links: [
      { label: "Email", url: "mailto:r.maadapuzhi-sridharan@warwick.ac.uk" },
      { label: "DBLP", url: "https://dblp.uni-trier.de/pers/hd/r/Ramanujan:M=_S=.html" },
      // { label: "Google Scholar", url: "https://scholar.google.com/..." },
      // { label: "ORCID", url: "https://orcid.org/..." },
      { label: "Warwick DCS", url: "https://warwick.ac.uk/fac/sci/dcs/" },
      { label: "DIMAP", url: "https://warwick.ac.uk/fac/cross_fac/dimap/" },
      { label: "DIMAP Seminar", url: "https://warwick.ac.uk/fac/cross_fac/dimap/seminars" },
    ],
  },

  contact: {
    office: "Room CS2.36, Department of Computer Science, University of Warwick, CV4 7AL",
    phone: "+44 24 765 23682",
    email: "r.maadapuzhi-sridharan@warwick.ac.uk",
  },

  // Compact highlight cards shown right below About (and featured in llms.txt).
  highlights: [
    {
      label: "DFVS · Upper bound",
      title: "Directed Feedback Vertex Set breaks the k! barrier",
      resultHtml: "2<sup>O(k(1 + log* k))</sup>(n + m) time, polynomial space using elementary separators.",
      link: { label: "arXiv:2612.23251", url: "https://arxiv.org/abs/2612.23251v1" },
    },
    {
      label: "DFVS · Lower bound",
      title: "Directed Feedback Vertex Set has no polynomial kernel",
      resultHtml: "WK[1]-hard; no polynomial compression unless NP ⊆ coNP/poly, even on bounded-degree bipartite oriented graphs.",
      link: { label: "arXiv:2612.15451", url: "https://arxiv.org/abs/2612.15451" },
    },
    {
      label: "Connectivity · SODA 2026",
      title: "Augmenting to 4-vertex connectivity is FPT",
      resultHtml: "Settles the fixed-parameter tractability of 4-vertex-connectivity augmentation.",
      link: { label: "DBLP", url: "https://dblp.org/db/conf/soda/soda2026.html#conf/soda/Carmesin026" },
    },
    {
      label: "Cuts · SODA 2027",
      title: "Important cuts with logical constraints",
      resultHtml: "Boundedness and meta-theorem for constrained maximal source sides in Eulerian digraphs.",
      link: { label: "arXiv:2611.19368", url: "https://arxiv.org/abs/2611.19368" },
    },
  ],

  openProblems: [
    {
      textHtml: "<strong>Single-exponential DFVS:</strong> Can the 2<sup>O(k(1 + log* k))</sup>(n + m) running time for Directed Feedback Vertex Set (<a href=\"https://arxiv.org/abs/2612.23251v1\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2612.23251</a>) be improved to single-exponential 2<sup>O(k)</sup>(n + m)?",
    },
    {
      textHtml: "<strong>Directed disjoint shortest paths:</strong> Can the n<sup>O(k log k)</sup> sketch for k terminal pairs (<a href=\"https://arxiv.org/abs/2611.36548\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2611.36548</a>) be improved to XP with a linear exponent n<sup>O(k)</sup>, or FPT?",
    },
    {
      textHtml: "<strong>Euclidean edge-reweighting:</strong> What is the optimal dependence on k for making a shortest-path metric Euclidean by reweighting at most k edges (<a href=\"https://arxiv.org/abs/2611.37591\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2611.37591</a>)?",
    },
  ],

  about: [
    'I am an associate professor in the <a href="https://warwick.ac.uk/fac/sci/dcs/">Department of Computer Science</a> at the <a href="https://warwick.ac.uk/">University of Warwick</a>. I am affiliated with the <a href="https://warwick.ac.uk/fac/sci/dcs/research/focs/">Theory and Foundations Group</a>, the <a href="https://warwick.ac.uk/fac/cross_fac/dimap/">Centre for Discrete Mathematics and its Applications (DIMAP)</a>, and the <a href="http://wmlg.io/">Warwick Machine Learning Group</a>. I organise the <a href="https://warwick.ac.uk/fac/cross_fac/dimap/seminars">DIMAP Seminar</a>, which regularly hosts talks by leading researchers in Theoretical Computer Science and Discrete Mathematics.',
    "My primary research interests lie in the design of algorithms for NP-hard combinatorial optimization problems, often via the development of new graph-theoretic tools in combination with classical optimization techniques. My current research goals include developing new mathematical models for the analysis of preprocessing algorithms, fixed-parameter and approximation algorithms, streaming algorithms, applications of structural graph theory in the design of faster algorithms for constraint satisfaction, and combinatorial testing of software systems.",
    "My research has been supported (as PI) by EPSRC grants PARITY (EP/V007793/1) and MULTIPROCESS (EP/V044621/1), and (as co-I) by <em>Digital twins of robust automation, planning and routing for environmental navigation optimisation and impact</em> (Sir David Attenborough DT project, original record 72777).",
  ],

  publicationsNoteHtml:
    'See also my <a href="https://dblp.uni-trier.de/pers/hd/r/Ramanujan:M=_S=.html" target="_blank" rel="noopener noreferrer">DBLP page</a>.',

  // Topic filter chips for navigating publications (matched against title, venue, and summary).
  publicationTopics: [
    { label: "Directed FVS", keywords: ["directed feedback", "feedback vertex", "feedback arc", "acyclicity", "strong component", "directed odd cycle"] },
    { label: "Kernelization", keywords: ["kernel", "compress", "lossy"] },
    { label: "Cuts & Flows", keywords: ["cut", "bipartization", "odd cycle", "even cycle", "connectivity", "disjoint paths", "survivable", "skew-symmetric"] },
    { label: "Motion Planning", keywords: ["motion planning", "robot", "multiagent", "pathfinding"] },
    { label: "SAT / CSP / Backdoors", keywords: ["sat", "csp", "backdoor", "linear temporal", "q-horn", "workflow", "integer programming", "ilp"] },
    { label: "Tournaments", keywords: ["tournament", "knockout", "hotelling", "majority illusion"] },
    { label: "Elimination Distance", keywords: ["elimination distance", "treedepth", "decomposing"] },
    { label: "Approximation", keywords: ["approximat", "psaks", "euclidean", "metric dimension"] },
    { label: "Streaming", keywords: ["streaming", "sensitivity oracle"] },
    { label: "Model Checking", keywords: ["model checking", "cmso", "fo "] },
  ],

  publications: [
    // ── 2027 ────────────────────────────────────────────────────────────────
    {
      title: "Important Cuts with Logical Constraints: A Meta-Theorem for Eulerian Digraphs",
      type: "Conference",
      venue: "To appear at SODA 2027",
      year: "2027",
      authors: "Václav Blažej, Satyabrata Jana, Jędrzej Olkowski, M. S. Ramanujan, Peter Strulo",
      description:
        "We study important separators where the source side cut off by the separator must satisfy a logical constraint (such as acyclicity or bipartiteness), establishing boundedness and meta-theorem results for Eulerian digraphs.",
      links: [
        { label: "arXiv:2611.19368", url: "https://arxiv.org/abs/2611.19368" },
      ],
    },

    // ── 2026 ────────────────────────────────────────────────────────────────
    {
      title: "Routing few robots in a crowded network",
      type: "Journal",
      venue: "J. Comput. Syst. Sci. 157: 103753",
      year: "2026",
      authors: "Argyrios Deligkas, Eduard Eiben, Robert Ganian, Iyad Kanj, Dominik Leko, M. S. Ramanujan",
      links: [
        { label: "DBLP", url: "https://dblp.org/db/journals/jcss/jcss157.html#journals/jcss/DeligkasEGKLR26" },
      ],
    },
    {
      title: "When recursion is better than iteration: A linear-time algorithm for directed acyclicity with few error vertices",
      type: "Journal",
      venue: "J. Comb. Theory Ser. B 177: 143–185",
      year: "2026",
      authors: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "DBLP", url: "https://dblp.org/db/journals/jctb/jctb177.html#journals/jctb/LokshtanovRS26" },
      ],
    },
    {
      title: "Lossy Kernelization",
      type: "Journal",
      venue: "SIAM J. Comput. 55(5): 1032–1097",
      year: "2026",
      authors: "Daniel Lokshtanov, Fahad Panolan, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "DBLP", url: "https://dblp.org/db/journals/siamcomp/siamcomp55.html#journals/siamcomp/LokshtanovPRS26" },
      ],
    },
    {
      title: "Packing Short Cycles",
      type: "Journal",
      venue: "ACM Trans. Algorithms 22(1): 8:1–8:35",
      year: "2026",
      authors: "Matthias Bentert, Fedor V. Fomin, Petr A. Golovach, Tuukka Korhonen, William Lochet, Fahad Panolan, M. S. Ramanujan, Saket Saurabh, Kirill Simonov",
      links: [
        { label: "DBLP", url: "https://dblp.org/db/journals/talg/talg22.html#journals/talg/BentertFGKLPRSS26" },
      ],
    },
    {
      title: "Parameterized Algorithms for Coordinated Motion Planning: Minimizing Energy",
      type: "Journal",
      venue: "ACM Trans. Algorithms 22(3): 26:1–26:36",
      year: "2026",
      authors: "Argyrios Deligkas, Eduard Eiben, Robert Ganian, Iyad Kanj, M. S. Ramanujan",
      links: [
        { label: "DBLP", url: "https://dblp.org/db/journals/talg/talg22.html#journals/talg/DeligkasEGKR26" },
      ],
    },
    {
      title: "Algorithms for Euclidean Distance Matrix Completion: Exploiting Proximity to Triviality",
      type: "Conference",
      venue: "SoCG 2026: 49:1–49:15",
      year: "2026",
      authors: "Fedor V. Fomin, Petr A. Golovach, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "DBLP", url: "https://dblp.org/db/conf/compgeom/compgeom2026.html#conf/compgeom/FominGRS26" },
      ],
    },
    {
      title: "Augmenting to 4-vertex connectivity is fixed-parameter tractable",
      type: "Conference",
      venue: "SODA 2026: 2015–2042",
      year: "2026",
      authors: "Johannes Carmesin, M. S. Ramanujan",
      links: [
        { label: "DBLP", url: "https://dblp.org/db/conf/soda/soda2026.html#conf/soda/Carmesin026" },
      ],
    },

    // ── 2025 ────────────────────────────────────────────────────────────────
    {
      title: "A Minor-Testing Approach for Coordinated Motion Planning with Sliding Robots",
      type: "Conference",
      venue: "41st International Symposium on Computational Geometry (SoCG 2025), Kanazawa, Japan",
      year: "2025",
      authors: "Eduard Eiben, Robert Ganian, Iyad Kanj, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Parameterized Algorithms for Multiagent Pathfinding on Trees",
      type: "Conference",
      venue: "24th International Conference on Autonomous Agents and Multiagent Systems (AAMAS 2025), Detroit, MI, USA",
      year: "2025",
      authors: "Argyrios Deligkas, Eduard Eiben, Robert Ganian, Iyad Kanj, M. S. Ramanujan",
      links: [],
    },
    {
      title: "When Distances Lie: Euclidean Embeddings in the Presence of Outliers and Distance Violations",
      type: "Conference",
      venue: "41st International Symposium on Computational Geometry (SoCG 2025), Kanazawa, Japan",
      year: "2025",
      authors: "Matthias Bentert, Fedor V. Fomin, Petr A. Golovach, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Packing Short Cycles",
      type: "Conference",
      venue: "SODA 2025",
      year: "2025",
      authors: "Matthias Bentert, Fedor V. Fomin, Petr A. Golovach, Tuukka Korhonen, William Lochet, Fahad Panolan, M. S. Ramanujan, Saket Saurabh, Kirill Simonov",
      links: [],
    },
    {
      title: "Wannabe Bounded Treewidth Graphs Admit a Polynomial Kernel for Directed Feedback Vertex Set",
      type: "Journal",
      venue: "ACM Trans. Comput. Theory",
      year: "2025",
      authors: "Daniel Lokshtanov, Ramanujan Maadapuzhi Sridharan, Saket Saurabh, Roohani Sharma, Meirav Zehavi",
      links: [],
    },

    // ── 2024 ────────────────────────────────────────────────────────────────
    {
      titleHtml: "On the Parameterized Complexity of Deletion to <i><b>ℋ</b></i>-Free Strong Components",
      type: "Journal",
      venue: "SIAM J. Discret. Math.",
      year: "2024",
      authors: "Rian Neogi, M. S. Ramanujan, Saket Saurabh, Roohani Sharma",
      links: [],
    },
    {
      title: "Meta-theorems for Parameterized Streaming Algorithms",
      type: "Conference",
      venue: "SODA 2024",
      year: "2024",
      authors: "Daniel Lokshtanov, Pranabendu Misra, Fahad Panolan, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi",
      description:
        "In this paper, we prove foundational results in the intersection of streaming algorithms and parameterized complexity. We introduce a novel notion of fixed-parameter semi-streaming (FPSS) algorithms that are restricted to run in space O(f(k) · n · polylog(n)) and show that several central graph problems in parameterized complexity have FPSS algorithms. This is achieved through a new framework for designing streaming algorithms for classic cut problems (e.g., multiway cut, graph bipartization) and two meta-theorems. Informally stated: (i) The Vertex Deletion problem to any class characterized by a finite set of forbidden induced subgraphs has an FPSS algorithm if and only if graphs in the class can be recognized by a semi-streaming algorithm (e.g., Feedback Vertex Set in tournaments). (ii) The Vertex Deletion problem to any class has an FPSS algorithm if graphs in the class have a semi-streaming algorithm supporting edge queries (e.g., deletion to block graphs).",
      links: [],
    },
    {
      title: "Parameterized Algorithms for Coordinated Motion Planning: Minimizing Energy",
      type: "Conference",
      venue: "ICALP 2024",
      year: "2024",
      authors: "Argyrios Deligkas, Eduard Eiben, Robert Ganian, Iyad Kanj, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Exponential-time Approximation Schemes via Compression",
      type: "Conference",
      venue: "ITCS 2024",
      year: "2024",
      authors: "Tanmay Inamdar, Madhumita Kundu, M. S. Ramanujan, Saket Saurabh",
      description:
        "In this paper, we give a framework to design exponential-time approximation schemes for basic graph partitioning problems such as k-way cut, Multiway Cut, Steiner k-cut and Multicut, where the goal is to minimize the number of edges going across the parts. Using our framework, we design the first (1 + ε)-approximation algorithms for the above problems that run in time 2^{f(ε)n} (for f(ε) < 1). These algorithms are inspired by Karger's randomized contraction algorithm and Benczúr and Karger's work on cut sparsifiers.",
      links: [],
    },
    {
      title: "Decremental Sensitivity Oracles for Covering and Packing Minors",
      type: "Conference",
      venue: "STACS 2024",
      year: "2024",
      authors: "Lawqueen Kanesh, Fahad Panolan, M. S. Ramanujan, Peter Strulo",
      description:
        "In this paper, we present the first decremental fixed-parameter sensitivity oracles for a number of basic covering and packing problems on graphs. These results are obtained as a corollary of our central result, which is the first decremental sensitivity oracle for Topological Minor Deletion (cover all topological minors in the input graph that belong to a specified set, using k vertices).",
      links: [],
    },
    {
      title: "An Exercise in Tournament Design: When Some Matches Must Be Scheduled",
      type: "Conference",
      venue: "AAAI 2024",
      year: "2024",
      authors: "Sushmita Gupta, M. S. Ramanujan, Peter Strulo",
      description:
        "Single-elimination (SE) tournaments are a popular format used in competitive environments and decision making. In this paper, we initiate the algorithmic study of a novel variant of SE tournament manipulation where certain matchups are desired by the organizer. We show that computing a bracket enforcing a given set of matches is NP-hard, and give polynomial-time solvability when player abilities follow a linear ordering with a constant number of exceptions.",
      links: [],
    },
    {
      title: "On the Parameterized Complexity of Eulerian Strong Component Arc Deletion",
      type: "Conference",
      venue: "IPEC 2024",
      year: "2024",
      authors: "Václav Blažej, Satyabrata Jana, M. S. Ramanujan, Peter Strulo",
      links: [],
    },
    {
      title: "On Controlling Knockout Tournaments Without Perfect Information",
      type: "Conference",
      venue: "IPEC 2024",
      year: "2024",
      authors: "Václav Blažej, Sushmita Gupta, M. S. Ramanujan, Peter Strulo",
      links: [],
    },

    // ── 2023 ────────────────────────────────────────────────────────────────
    {
      title: "FPT Approximations for Packing and Covering Problems Parameterized by Elimination Distance and Even Less",
      type: "Conference",
      venue: "FSTTCS 2023",
      year: "2023",
      authors: "Tanmay Inamdar, Lawqueen Kanesh, Madhumita Kundu, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Approximately Interpolating between Uniformly and Non-uniformly Polynomial Kernels",
      type: "Conference",
      venue: "FSTTCS 2023",
      year: "2023",
      authors: "Akanksha Agrawal, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Identifying and Eliminating Majority Illusion in Social Networks",
      type: "Conference",
      venue: "AAAI 2023",
      year: "2023",
      authors: "Umberto Grandi, Lawqueen Kanesh, Grzegorz Lisowski, M. S. Ramanujan, Paolo Turrini",
      links: [],
    },

    // ── 2022 ────────────────────────────────────────────────────────────────
    {
      title: "Backdoors on Nowhere Dense SAT",
      type: "Conference",
      venue: "ICALP 2022",
      year: "2022",
      authors: "Daniel Lokshtanov, Fahad Panolan, M. S. Ramanujan",
      description:
        "In this paper, we show that computing a weak-backdoor set of size k to the class of treewidth-t CNF formulas is FPT as long as the input CNF formula excludes a K_{d,d} as a subgraph in its incidence graph, covering bounded degeneracy, minor-free, bounded expansion, and nowhere dense graph classes.",
      links: [],
    },
    {
      title: "An Exact Algorithm for Knot-Free Vertex Deletion",
      type: "Conference",
      venue: "MFCS 2022",
      year: "2022",
      authors: "M. S. Ramanujan, Abhishek Sahu, Saket Saurabh, Shaily Verma",
      links: [],
    },
    {
      title: "On the Lossy Kernelization for Connected Treedepth Deletion Set",
      type: "Conference",
      venue: "WG 2022",
      year: "2022",
      authors: "Eduard Eiben, Diptapriyo Majumdar, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Equilibrium Computation for Knockout Tournaments Played by Groups",
      type: "Conference",
      venue: "AAMAS 2022",
      year: "2022",
      authors: "Paul Harrenstein, Grzegorz Lisowski, M. S. Ramanujan, Paolo Turrini",
      links: [],
    },
    {
      title: "Deleting, Eliminating and Decomposing to Hereditary Classes Are All FPT-equivalent",
      type: "Conference",
      venue: "SODA 2022",
      year: "2022",
      authors: "Akanksha Agrawal, Lawqueen Kanesh, Daniel Lokshtanov, Fahad Panolan, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi",
      description:
        "In this paper, we show that the parameterized complexity of computing elimination distance to any hereditary, union-closed graph class is essentially the same as that of computing the standard vertex-deletion distance to this graph class.",
      links: [],
    },

    // ── 2021 ────────────────────────────────────────────────────────────────
    {
      title: "On Approximate Compressions for Connected Minor-Hitting Sets",
      type: "Conference",
      venue: "ESA 2021",
      year: "2021",
      authors: "M. S. Ramanujan",
      description:
        "In this paper, we give the first constant-factor Polynomial-size Approximate Kernelization for the Connected Planar-F Deletion problem. For any small ε, given graph G and integer k, there is a polynomial-time computable data structure D of size poly(k) such that extracting a c-approximate solution of size at most k yields a c·(2+ε)-approximate solution for the main problem on G.",
      links: [],
    },
    {
      title: "An FPT Algorithm for Elimination Distance to Bounded Degree Graphs",
      type: "Conference",
      venue: "STACS 2021",
      year: "2021",
      authors: "Akanksha Agrawal, Lawqueen Kanesh, Fahad Panolan, M. S. Ramanujan, Saket Saurabh",
      description:
        "In this paper, we show that computing the elimination distance of a given graph to the class of graphs excluding a finite set of graphs as an induced subgraph is fixed-parameter tractable parameterized by the elimination distance. As a corollary, we obtain an FPT algorithm for elimination distance to bounded degree graphs.",
      links: [
        { label: "PDF", url: "https://www.dropbox.com/s/rlxjnpb75vcdpvo/STACS-21-preview.pdf?dl=0" },
      ],
    },
    {
      title: "FPT-approximation for FPT problems",
      type: "Conference",
      venue: "SODA 2021",
      year: "2021",
      authors: "Daniel Lokshtanov, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi",
      description:
        "We design FPT-approximation algorithms for several FPT problems with significantly faster running times than the best known exact FPT algorithms and better approximation ratios than possible in polynomial time, including a factor-2 single-exponential FPT-approximation for Directed Feedback Vertex Set.",
      links: [],
    },
    {
      title: "A Hotelling-Downs Framework for Party Nominees",
      type: "Conference",
      venue: "AAMAS 2021",
      year: "2021",
      authors: "Paul Harrenstein, Grzegorz Lisowski, M. S. Ramanujan, Paolo Turrini",
      description:
        "We present a model for the strategic selection of party nominees, where competing groups choose representatives based on expected electoral returns, and explore the algorithmic properties of Nash equilibria.",
      links: [],
    },

    // ── 2020 ────────────────────────────────────────────────────────────────
    {
      title: "A New Perspective on FO Model Checking of Dense Graph Classes",
      type: "Journal",
      venue: "ACM Trans. Comput. Log. 21(4): 28:1–28:23",
      year: "2020",
      authors: "Jakub Gajarský, Petr Hlinený, Jan Obdrzálek, Daniel Lokshtanov, M. S. Ramanujan",
      links: [
        { label: "DBLP", url: "https://dblp.uni-trier.de/db/journals/tocl/tocl21.html#GajarskyHOLR20" },
      ],
    },
    {
      title: "Faster Graph Bipartization",
      type: "Journal",
      venue: "J. Comput. Syst. Sci. 109: 45–55",
      year: "2020",
      authors: "Sudeshna Kolay, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      description:
        "We give an FPT algorithm for Graph Bipartization (Odd Cycle Transversal) with linear dependence on input size while matching the parameter dependence of Reed, Smith and Vetta up to poly(k) factors.",
      links: [
        { label: "DBLP", url: "https://dblp.uni-trier.de/db/journals/jcss/jcss109.html#KolayMRS20" },
      ],
    },
    {
      title: "A Characterization of König-Egerváry graphs with Extendable Vertex Covers",
      type: "Journal",
      venue: "Information Processing Letters, Vol. 161",
      year: "2020",
      authors: "Venkatesh Raman, M. S. Ramanujan, Saket Saurabh",
      description:
        "We characterize König-Egerváry graphs in which the minimum vertex cover equals the maximum matching even when restricted to vertex covers containing a given subset of vertices, using alternating paths and flowers.",
      links: [],
    },
    {
      title: "On the Approximate Compressibility of Connected Vertex Cover",
      type: "Journal",
      venue: "Algorithmica 82(10): 2902–2926",
      year: "2020",
      authors: "Diptapriyo Majumdar, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "DBLP", url: "https://dblp.uni-trier.de/db/journals/algorithmica/algorithmica82.html#MajumdarRS20" },
      ],
    },
    {
      title: "Alternative parameterizations of Metric Dimension",
      type: "Journal",
      venue: "Theor. Comput. Sci. 806: 133–143",
      year: "2020",
      authors: "Gregory Gutin, M. S. Ramanujan, Felix Reidl, Magnus Wahlström",
      links: [
        { label: "DBLP", url: "https://dblp.uni-trier.de/db/journals/tcs/tcs806.html#GutinRRW20" },
      ],
    },
    {
      title: "Parameterized Complexity and Approximability of Directed Odd Cycle Transversal",
      type: "Conference",
      venue: "SODA 2020",
      year: "2020",
      authors: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi",
      description:
        "We resolve a decade-old open problem by showing that Directed Odd Cycle Transversal cannot have an efficient parameterized algorithm under reasonable complexity hypotheses.",
      links: [],
    },
    {
      title: "On the Complexity of Recovering Incidence Matrices",
      type: "Conference",
      venue: "ESA 2020",
      year: "2020",
      authors: "Fedor V. Fomin, Petr Golovach, Pranabendu Misra, M. S. Ramanujan",
      description:
        "We initiate the study of recovering incidence matrices of graphs from a binary matrix that is a small rank or small Hamming weight perturbation of an incidence matrix.",
      links: [
        { label: "PDF", url: "https://drops.dagstuhl.de/opus/volltexte/2020/12916/pdf/LIPIcs-ESA-2020-50.pdf" },
        { label: "Talk", url: "https://youtu.be/NaxUvwsVE64" },
      ],
    },
    {
      title: "On the Parameterized Complexity of Clique Elimination Distance",
      type: "Conference",
      venue: "IPEC 2020",
      year: "2020",
      authors: "Akanksha Agrawal, M. S. Ramanujan",
      description:
        "We develop a fixed-parameter algorithm for computing the elimination distance of a given graph to the class of cluster graphs.",
      links: [
        { label: "PDF", url: "https://drops.dagstuhl.de/opus/volltexte/2020/13304/pdf/LIPIcs-IPEC-2020-1.pdf" },
        { label: "Talk", url: "https://www.dropbox.com/s/l0hv4yqkywkuwg3/zoom_0.mp4?dl=0" },
      ],
    },
    {
      title: "On the Parameterized Complexity of Deletion to H-free Strong Components",
      type: "Conference",
      venue: "MFCS 2020",
      year: "2020",
      authors: "Rian Neogi, M. S. Ramanujan, Saket Saurabh, Roohani Sharma",
      description:
        "We introduce a generalization of Directed Feedback Vertex Set and prove its fixed-parameter tractability, capturing DFVS, 1-Out-Regular Vertex Deletion, and Bounded Size Strong Component Vertex Deletion as corollaries.",
      links: [
        { label: "PDF", url: "https://drops.dagstuhl.de/opus/volltexte/2020/12744/pdf/LIPIcs-MFCS-2020-75.pdf" },
        { label: "Talk", url: "https://youtu.be/8l8HmUPVoK4" },
      ],
    },

    // ── 2019 ────────────────────────────────────────────────────────────────
    {
      title: "On Approximate Preprocessing for Domination and Hitting Subgraphs with Connected Deletion Sets",
      type: "Journal",
      venue: "J. Comput. Syst. Sci.",
      year: "2019",
      authors: "Eduard Eiben, Danny Hermelin, M. S. Ramanujan",
      links: [
        { label: "DOI", url: "https://doi.org/10.1016/j.jcss.2019.05.001" },
      ],
    },
    {
      title: "On the Complexity Landscape of Connected f-factor Problems",
      type: "Journal",
      venue: "Algorithmica 81(6): 2606–2632",
      year: "2019",
      authors: "Robert Ganian, N. S. Narayanaswamy, Sebastian Ordyniak, C. S. Rahul, M. S. Ramanujan",
      links: [
        { label: "DBLP", url: "https://dblp.uni-trier.de/db/journals/algorithmica/algorithmica81.html#GanianNORR19" },
      ],
    },
    {
      title: "An Approximate Kernel for Connected Feedback Vertex Set",
      type: "Conference",
      venue: "ESA 2019",
      year: "2019",
      authors: "M. S. Ramanujan",
      description:
        "We give the first Polynomial-size Approximate Kernelization Scheme (PSAKS) for the Connected Feedback Vertex Set problem.",
      links: [
        { label: "PDF", url: "https://drops.dagstuhl.de/opus/volltexte/2019/11198/pdf/LIPIcs-ESA-2019-77.pdf" },
      ],
    },
    {
      title: "On Succinct Encodings for the Tournament Fixing Problem",
      type: "Conference",
      venue: "IJCAI 2019",
      year: "2019",
      authors: "Sushmita Gupta, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi",
      description:
        "We present the first polynomial kernelization for the Tournament Fixing Problem parameterized by the feedback arc set number via a polynomial-time SAT encoding.",
      links: [
        { label: "PDF", url: "https://www.ijcai.org/Proceedings/2019/0046.pdf" },
      ],
    },

    // ── 2018 ────────────────────────────────────────────────────────────────
    {
      title: "Linear Representation of Transversal Matroids and Gammoids parameterized by rank",
      type: "Journal",
      venue: "Theoretical Computer Science",
      year: "2018",
      authors: "Fahad Panolan, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "DOI", url: "https://doi.org/10.1016/j.tcs.2018.02.029" },
      ],
    },
    {
      title: "Path-Contractions, Edge Deletions and Connectivity Preservation",
      type: "Journal",
      venue: "J. Comput. Syst. Sci.",
      year: "2018",
      authors: "Gregory Gutin, M. S. Ramanujan, Felix Reidl, Magnus Wahlström",
      links: [
        { label: "DOI", url: "https://doi.org/10.1016/j.jcss.2018.10.001" },
      ],
    },
    {
      title: "Backdoors for Linear Temporal Logic",
      type: "Journal",
      venue: "Algorithmica",
      year: "2018",
      authors: "Arne Meier, Sebastian Ordyniak, M. S. Ramanujan, Irena Schindler",
      links: [
        { label: "DOI", url: "https://doi.org/10.1007/s00453-018-0515-5" },
      ],
    },
    {
      title: "On the Kernelization Complexity of String Problems",
      type: "Journal",
      venue: "Theoretical Computer Science, Vol. 730, pp. 21–31",
      year: "2018",
      authors: "Manu Basavaraju, Fahad Panolan, Ashutosh Rai, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "Journal", url: "https://www.sciencedirect.com/science/journal/03043975/730/supp/C" },
      ],
    },
    {
      title: "Reconfiguration on Sparse Graph Classes",
      type: "Journal",
      venue: "J. Comput. Syst. Sci., Vol. 95, pp. 122–131",
      year: "2018",
      authors: "Daniel Lokshtanov, Amer Mouawad, Fahad Panolan, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Linear Time Parameterized Algorithms for Subset Feedback Vertex Set",
      type: "Journal",
      venue: "ACM Trans. Algorithms 14(1): 7:1–7:37",
      year: "2018",
      authors: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "DBLP", url: "https://dblp.uni-trier.de/db/journals/talg/talg14.html#LokshtanovRS18" },
      ],
    },
    {
      title: "On the Optimality of Pseudo-polynomial Algorithms for Integer Programming",
      type: "Conference",
      venue: "ESA 2018",
      year: "2018",
      authors: "Fedor V. Fomin, Fahad Panolan, M. S. Ramanujan, Saket Saurabh",
      links: [
        { label: "PDF", url: "https://drops.dagstuhl.de/opus/volltexte/2018/9494/pdf/LIPIcs-ESA-2018-31.pdf" },
      ],
    },
    {
      title: "Reducing CMSO Model Checking to Highly Connected Graphs",
      type: "Conference",
      venue: "ICALP 2018",
      year: "2018",
      authors: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi",
      links: [
        { label: "arXiv", url: "https://arxiv.org/pdf/1802.01453.pdf" },
      ],
    },
    {
      title: "When Recursion is Better than Iteration: A Linear Time Algorithm for Acyclicity with Few Error Vertices",
      type: "Conference",
      venue: "SODA 2018",
      year: "2018",
      authors: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh",
      description:
        "This paper presents a new linear-time algorithm to determine whether a constant number of vertices intersect all feedback loops in a given directed graph, resolving a question open since Garey and Tarjan (1978) even for k = 2.",
      links: [],
    },
    {
      title: "Parameterized Algorithms for Survivable Network Design with Uniform Demands",
      type: "Conference",
      venue: "SODA 2018",
      year: "2018",
      authors: "Jørgen Bang-Jensen, Manu Basavaraju, Kristine Zitting Klinkby, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi",
      links: [],
    },

    // ── 2017 ────────────────────────────────────────────────────────────────
    {
      title: "Linear-Time Parameterized Algorithms via Skew-Symmetric Multicuts",
      type: "Journal",
      venue: "ACM Trans. Algorithms 13(4): 46:1–46:25",
      year: "2017",
      authors: "M. S. Ramanujan, Saket Saurabh",
      description:
        "This paper presents a linear-time algorithm to determine whether a constant number of vertices intersect all odd cycles in an undirected graph, introducing new flow-cut techniques on skew-symmetric digraphs.",
      links: [],
    },
    {
      title: "Parameterized Complexity of Directed Steiner Tree on Sparse Graphs",
      type: "Journal",
      venue: "SIAM J. Discrete Math. 31(2): 1294–1327",
      year: "2017",
      authors: "Mark Jones, Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh, Ondrej Suchý",
      links: [],
    },
    {
      title: "Hitting (Selected) Odd Cycles",
      type: "Journal",
      venue: "SIAM J. Discrete Math. 31(3): 1581–1615",
      year: "2017",
      authors: "Daniel Lokshtanov, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Discovering Archipelagos of Tractability for Constraint Satisfaction and Counting",
      type: "Journal",
      venue: "ACM Trans. Algorithms 13(2): 29:1–29:32",
      year: "2017",
      authors: "Robert Ganian, M. S. Ramanujan, Stefan Szeider",
      links: [],
    },
    {
      title: "Faster exact algorithms for some terminal set problems",
      type: "Journal",
      venue: "J. Comput. Syst. Sci., Vol. 88, pp. 195–207",
      year: "2017",
      authors: "Rajesh Chitnis, Fedor V. Fomin, Daniel Lokshtanov, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Metric Dimension of Bounded Tree-length Graphs",
      type: "Journal",
      venue: "SIAM J. Discrete Math. 31(2): 1217–1243",
      year: "2017",
      authors: "Rémy Belmonte, Fedor V. Fomin, Petr A. Golovach, M. S. Ramanujan",
      links: [],
    },
    {
      title: "On Structural Parameterizations of the Edge Disjoint Paths Problem",
      type: "Conference",
      venue: "ISAAC 2017",
      year: "2017",
      authors: "Robert Ganian, Sebastian Ordyniak, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Lossy Kernels for Hitting Subgraphs",
      type: "Conference",
      venue: "MFCS 2017",
      year: "2017",
      authors: "Eduard Eiben, Danny Hermelin, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Towards a Polynomial Kernel for Directed Feedback Vertex Set",
      type: "Conference",
      venue: "MFCS 2017",
      year: "2017",
      authors: "Benjamin Bergougnoux, Eduard Eiben, Robert Ganian, Sebastian Ordyniak, M. S. Ramanujan",
      links: [],
    },
    {
      title: "On the Parameterized Complexity of Simultaneous Deletion Problems",
      type: "Conference",
      venue: "FSTTCS 2017",
      year: "2017",
      authors: "Akanksha Agrawal, R. Krithika, Daniel Lokshtanov, Amer E. Mouawad, M. S. Ramanujan",
      links: [],
    },
    {
      title: "A Linear-Time Parameterized Algorithm for Node Unique Label Cover",
      type: "Conference",
      venue: "ESA 2017",
      year: "2017",
      authors: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Rigging Nearly Acyclic Tournaments Is Fixed-Parameter Tractable",
      type: "Conference",
      venue: "AAAI 2017",
      year: "2017",
      authors: "M. S. Ramanujan, Stefan Szeider",
      links: [],
    },
    {
      title: "Lossy kernelization",
      type: "Conference",
      venue: "STOC 2017",
      year: "2017",
      authors: "Daniel Lokshtanov, Fahad Panolan, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Combining Treewidth and Backdoors for CSP",
      type: "Conference",
      venue: "STACS 2017",
      year: "2017",
      authors: "Robert Ganian, M. S. Ramanujan, Stefan Szeider",
      links: [],
    },
    {
      title: "Backdoor Treewidth for SAT",
      type: "Conference",
      venue: "SAT 2017",
      year: "2017",
      authors: "Robert Ganian, M. S. Ramanujan, Stefan Szeider",
      links: [],
    },
    {
      title: "Path-Contractions, Edge Deletions and Connectivity Preservation",
      type: "Conference",
      venue: "ESA 2017",
      year: "2017",
      authors: "Gregory Gutin, M. S. Ramanujan, Felix Reidl, Magnus Wahlström",
      links: [],
    },
    {
      title: "Going Beyond Primal Treewidth for (M)ILP",
      type: "Conference",
      venue: "AAAI 2017",
      year: "2017",
      authors: "Robert Ganian, Sebastian Ordyniak, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Saving Critical Nodes with Firefighters is FPT",
      type: "Conference",
      venue: "ICALP 2017",
      year: "2017",
      authors: "Jayesh Choudhari, Anirban Dasgupta, Neeldhara Misra, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Linear Representation of Transversal Matroids and Gammoids parameterized by rank",
      type: "Conference",
      venue: "COCOON 2017",
      year: "2017",
      authors: "Fahad Panolan, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },

    // ── 2016 ────────────────────────────────────────────────────────────────
    {
      title: "Backdoors to q-Horn",
      type: "Journal",
      venue: "Algorithmica 74(1): 540–557",
      year: "2016",
      authors: "Serge Gaspers, Sebastian Ordyniak, M. S. Ramanujan, Saket Saurabh, Stefan Szeider",
      links: [],
    },
    {
      title: "Partially Polynomial Kernels for Set Cover and Test Cover",
      type: "Journal",
      venue: "SIAM J. Discrete Math. 30(3): 1401–1423",
      year: "2016",
      authors: "Manu Basavaraju, Mathew C. Francis, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "A Faster Parameterized Algorithm for Group Feedback Edge Set",
      type: "Conference",
      venue: "WG 2016",
      year: "2016",
      authors: "M. S. Ramanujan",
      links: [],
    },
    {
      title: "A Parameterized Algorithm for Mixed-Cut",
      type: "Conference",
      venue: "LATIN 2016",
      year: "2016",
      authors: "Ashutosh Rai, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Strong Parameterized Deletion: Bipartite Graphs",
      type: "Conference",
      venue: "FSTTCS 2016",
      year: "2016",
      authors: "Ashutosh Rai, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Backdoors for Linear Temporal Logic",
      type: "Conference",
      venue: "IPEC 2016",
      year: "2016",
      authors: "Arne Meier, Sebastian Ordyniak, M. S. Ramanujan, Irena Schindler",
      links: [],
    },
    {
      title: "Backdoors to Tractable Valued CSP",
      type: "Conference",
      venue: "CP 2016",
      year: "2016",
      authors: "Robert Ganian, M. S. Ramanujan, Stefan Szeider",
      links: [],
    },
    {
      title: "Discovering Archipelagos of Tractability for Constraint Satisfaction and Counting",
      type: "Conference",
      venue: "SODA 2016",
      year: "2016",
      authors: "Robert Ganian, M. S. Ramanujan, Stefan Szeider",
      links: [],
    },
    {
      title: "A New Perspective on FO Model Checking of Dense Graph Classes",
      type: "Conference",
      venue: "LICS 2016",
      year: "2016",
      authors: "Jakub Gajarský, Petr Hlinený, Jan Obdrzálek, Daniel Lokshtanov, M. S. Ramanujan",
      links: [],
    },
    {
      title: "On the Complexity Landscape of Connected f-factor Problems",
      type: "Conference",
      venue: "MFCS 2016",
      year: "2016",
      authors: "Robert Ganian, N. S. Narayanaswamy, Sebastian Ordyniak, C. S. Rahul, M. S. Ramanujan",
      links: [],
    },

    // ── 2015 ────────────────────────────────────────────────────────────────
    {
      title: "Faster Parameterized Algorithms for Deletion to Split Graphs",
      type: "Journal",
      venue: "Algorithmica 71(4): 989–1006",
      year: "2015",
      authors: "Esha Ghosh, Sudeshna Kolay, Mrinal Kumar, Pranabendu Misra, Fahad Panolan, Ashutosh Rai, M. S. Ramanujan",
      links: [],
    },
    {
      title: "On the Parameterized Complexity of Girth and Connectivity Problems on Linear Matroids",
      type: "Conference",
      venue: "WADS 2015",
      year: "2015",
      authors: "Fahad Panolan, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Linear Time Parameterized Algorithms for Subset Feedback Vertex Set",
      type: "Conference",
      venue: "ICALP 2015",
      year: "2015",
      authors: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Reconfiguration on Sparse Graphs",
      type: "Conference",
      venue: "WADS 2015",
      year: "2015",
      authors: "Daniel Lokshtanov, Amer E. Mouawad, Fahad Panolan, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "FO Model Checking on Posets of Bounded Width",
      type: "Conference",
      venue: "FOCS 2015",
      year: "2015",
      authors: "Jakub Gajarský, Petr Hlinený, Daniel Lokshtanov, Jan Obdrzálek, Sebastian Ordyniak, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Solving d-SAT via Backdoors to Small Treewidth",
      type: "Conference",
      venue: "SODA 2015",
      year: "2015",
      authors: "Fedor V. Fomin, Daniel Lokshtanov, Neeldhara Misra, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Metric Dimension of Bounded Width Graphs",
      type: "Conference",
      venue: "MFCS 2015",
      year: "2015",
      authors: "Rémy Belmonte, Fedor V. Fomin, Petr A. Golovach, M. S. Ramanujan",
      links: [],
    },

    // ── 2014 ────────────────────────────────────────────────────────────────
    {
      title: "Faster Parameterized Algorithms Using Linear Programming",
      type: "Journal",
      venue: "ACM Trans. Algorithms 11(2): 15:1–15:31",
      year: "2014",
      authors: "Daniel Lokshtanov, N. S. Narayanaswamy, Venkatesh Raman, M. S. Ramanujan, Saket Saurabh",
      description:
        "This paper is the first to beat the 3^k dependence on the parameter in fixed-parameter algorithms for the classic Odd Cycle Transversal problem, and was among the earliest papers to bring linear-programming techniques to fixed-parameter algorithm design.",
      links: [],
    },
    {
      title: "Linear Time Parameterized Algorithms via Skew-Symmetric Multicuts",
      type: "Conference",
      venue: "SODA 2014",
      year: "2014",
      authors: "M. S. Ramanujan, Saket Saurabh",
      description: "Journal version: ACM Trans. Algorithms (2017).",
      links: [],
    },
    {
      title: "Vertex Exponential Algorithms for Connected f-Factors",
      type: "Conference",
      venue: "FSTTCS 2014",
      year: "2014",
      authors: "Geevarghese Philip, M. S. Ramanujan",
      description:
        "We present the first vertex-exponential algorithms for finding a connected f-factor, extending the techniques to compute a max-weight Eulerian subgraph.",
      links: [
        { label: "PDF", url: "https://drops.dagstuhl.de/opus/volltexte/2014/4833/pdf/8.pdf" },
      ],
    },
    {
      title: "Parameterized Approximations via d-Skew-Symmetric Multicut",
      type: "Conference",
      venue: "MFCS 2014",
      year: "2014",
      authors: "Sudeshna Kolay, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      description: "Journal version: J. Comput. Syst. Sci. (2020).",
      links: [],
    },
    {
      title: "On the Kernelization Complexity of String Problems",
      type: "Conference",
      venue: "COCOON 2014",
      year: "2014",
      authors: "Manu Basavaraju, Fahad Panolan, Ashutosh Rai, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Parameterized Algorithms to Preserve Connectivity",
      type: "Conference",
      venue: "ICALP 2014",
      year: "2014",
      authors: "Manu Basavaraju, Fedor V. Fomin, Petr A. Golovach, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },

    // ── 2013 ────────────────────────────────────────────────────────────────
    {
      title: "A Polynomial Kernel for Feedback Arc Set on Bipartite Tournaments",
      type: "Journal",
      venue: "Theory Comput. Syst. 53(4): 609–620",
      year: "2013",
      authors: "Pranabendu Misra, Venkatesh Raman, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Hardness of r-dominating set on Graphs of Diameter (r + 1)",
      type: "Conference",
      venue: "IPEC 2013",
      year: "2013",
      authors: "Daniel Lokshtanov, Neeldhara Misra, Geevarghese Philip, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Parameterized Complexity of Directed Steiner Tree on Sparse Graphs",
      type: "Conference",
      venue: "ESA 2013",
      year: "2013",
      authors: "Mark Jones, Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh, Ondrej Suchý",
      links: [],
    },
    {
      title: "Backdoors to q-Horn",
      type: "Conference",
      venue: "STACS 2013",
      year: "2013",
      authors: "Serge Gaspers, Sebastian Ordyniak, M. S. Ramanujan, Saket Saurabh, Stefan Szeider",
      links: [],
    },
    {
      title: "Fixed-Parameter Tractability of Workflow Satisfiability in the Presence of Seniority Constraints",
      type: "Conference",
      venue: "FAW-AAIM 2013",
      year: "2013",
      authors: "Jason Crampton, Robert Crowston, Gregory Gutin, Mark Jones, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Faster Exact Algorithms for Some Terminal Set Problems",
      type: "Conference",
      venue: "IPEC 2013",
      year: "2013",
      authors: "Rajesh Hemant Chitnis, Fedor V. Fomin, Daniel Lokshtanov, Pranabendu Misra, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Partially Polynomial Kernels for Set Cover and Test Cover",
      type: "Conference",
      venue: "FSTTCS 2013",
      year: "2013",
      authors: "Manu Basavaraju, Mathew C. Francis, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },

    // ── 2012 ────────────────────────────────────────────────────────────────
    {
      title: "LP can be a cure for Parameterized Problems",
      type: "Conference",
      venue: "STACS 2012",
      year: "2012",
      authors: "N. S. Narayanaswamy, Venkatesh Raman, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Parameterized Algorithms for Even Cycle Transversal",
      type: "Conference",
      venue: "WG 2012",
      year: "2012",
      authors: "Pranabendu Misra, Venkatesh Raman, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "Parameterized Tractability of Multiway Cut with Parity Constraints",
      type: "Conference",
      venue: "ICALP 2012",
      year: "2012",
      authors: "Daniel Lokshtanov, M. S. Ramanujan",
      links: [],
    },
    {
      title: "Faster Parameterized Algorithms for Deletion to Split Graphs",
      type: "Conference",
      venue: "SWAT 2012",
      year: "2012",
      authors: "Esha Ghosh, Sudeshna Kolay, Mrinal Kumar, Pranabendu Misra, Fahad Panolan, Ashutosh Rai, M. S. Ramanujan",
      links: [
        { label: "DBLP", url: "https://dblp.uni-trier.de/db/conf/swat/swat2012.html#GhoshKKMPRR12" },
      ],
    },

    // ── 2011 ────────────────────────────────────────────────────────────────
    {
      title: "Paths, Flowers and Vertex Cover",
      type: "Conference",
      venue: "ESA 2011",
      year: "2011",
      authors: "Venkatesh Raman, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },
    {
      title: "A Polynomial Kernel for Feedback Arc Set on Bipartite Tournaments",
      type: "Conference",
      venue: "ISAAC 2011",
      year: "2011",
      authors: "Pranabendu Misra, Venkatesh Raman, M. S. Ramanujan, Saket Saurabh",
      links: [],
    },

    // ── 2010 ────────────────────────────────────────────────────────────────
    {
      title: "On the Kernelization Complexity of Colorful Motifs",
      type: "Conference",
      venue: "IPEC 2010",
      year: "2010",
      authors: "Abhimanyu M. Ambalath, Radheshyam Balasundaram, Chintan Rao H., Venkata Koppula, Neeldhara Misra, Geevarghese Philip, M. S. Ramanujan",
      links: [],
    },
  ],

  manuscripts: {
    note: "Working manuscripts and self-contained expositions of my own and others' papers.",
    groups: [
      {
        heading: "Working Manuscripts",
        items: [
          {
            title: "When Recursion is Better than Permutation: Breaking the Factorial Barrier for Directed Feedback Vertex Set",
            meta: "Daniel Lokshtanov, M. S. Ramanujan, Saket Saurabh · Dec 2026",
            descriptionHtml:
              "In this paper, we break the factorial barrier for Directed Feedback Vertex Set, solving it in 2<sup>O(k(1 + log* k))</sup>(n + m) time and polynomial space using only elementary separator techniques. This resolves the o(k log k)-exponent question that had been open since DFVS was proved fixed-parameter tractable in 2008.",
            links: [
              { label: "arXiv:2612.23251", url: "https://arxiv.org/abs/2612.23251v1" },
            ],
          },
          {
            title: "Directed Feedback Vertex Set has No Polynomial Kernel",
            meta: "Madhumita Kundu, Daniel Lokshtanov, Fahad Panolan, M. S. Ramanujan, Saket Saurabh, Meirav Zehavi · Dec 2026",
            descriptionHtml:
              "In this paper, we prove that Directed Feedback Vertex Set admits no polynomial compression unless NP ⊆ coNP/poly (and no polynomial Turing kernel unless every problem in WK[1] does), even on bipartite oriented graphs of maximum total degree three with a packing of k disjoint directed cycles, an FVS of size k+1, and pathwidth at most 10k+4. This settles one of the oldest open questions in kernelization via a WK[1]-hardness reduction from Set Cover.",
            links: [
              { label: "arXiv:2612.15451", url: "https://arxiv.org/abs/2612.15451" },
            ],
          },
          {
            title: "How to Make Shortest-Path Metrics Euclidean by Reweighting a Few Edges",
            meta: "Matthias Bentert, Fedor V. Fomin, Petr A. Golovach, M. S. Ramanujan · Nov 2026",
            descriptionHtml:
              "In this paper, we show that deciding whether changing at most k edge weights makes a graph's shortest-path metric isometrically embeddable in ℝ<sup>d</sup> is polynomial-time solvable for every constant k (independently of d), and W[1]-hard parameterized by k for any d ≥ 1. Our techniques also extend to any metric class characterized by polynomial tests on bounded-size distance subsets, including tree metrics, δ-hyperbolic metrics, and Manhattan-plane metrics.",
            links: [
              { label: "arXiv:2611.37591", url: "https://arxiv.org/abs/2611.37591" },
            ],
          },
          {
            title: "Directed disjoint shortest paths via guillotine cuts",
            meta: "William Lochet, M. S. Ramanujan, Saket Saurabh · Nov 2026",
            descriptionHtml:
              "In this paper, we give a simple algorithm that solves the directed disjoint shortest paths problem with k terminal pairs in n<sup>O(k²)</sup> time on n-vertex digraphs. We also sketch how to improve the running time to n<sup>O(k log k)</sup>.",
            links: [
              { label: "arXiv:2611.36548", url: "https://arxiv.org/abs/2611.36548" },
            ],
          },
        ],
      },
      {
        heading: "Expositions & Reading Notes",
        items: [],
        // Example entry:
        // {
        //   title: "Notes on ...",
        //   meta: "Exposition of Author (Venue Year)",
        //   description: "Short summary of what the notes cover.",
        //   links: [{ label: "PDF", url: "files/notes.pdf" }],
        // },
      },
    ],
  },

  supervisions: {
    current: [
      {
        name: "Jędrzej Olkowski",
        role: "PhD Student",
        period: "2025 – present",
        details: "Department of Computer Science, University of Warwick",
      },
    ],
    alumni: [
      {
        name: "Satyabrata Jana",
        role: "Postdoc",
        period: "2024 – 2026",
        details: "",
      },
      {
        name: "Peter Strulo",
        role: "PhD Student",
        period: "2022 – 2026",
        details: "Department of Computer Science, University of Warwick",
      },
      {
        name: "Václav Blažej",
        role: "Postdoc",
        period: "2023 – 2025",
        details: "Currently Postdoc at University of Warsaw, Poland.",
      },
      {
        name: "Lawqueen Kanesh",
        role: "Postdoc",
        period: "2023",
        details: "Currently Assistant Professor at IIT Indore, India.",
      },
      {
        name: "Siddharth Gupta",
        role: "Postdoc",
        period: "2021 – 2023",
        details: "Currently Assistant Professor at BITS Pilani, India.",
      },
    ],
  },

  talks: [
    {
      title: "When Distances Lie: Euclidean Embeddings in the Presence of Outliers and Distance Violations",
      date: "Jun 2025",
      event: "SoCG 2025",
      location: "Kanazawa, Japan",
    },
    {
      title: "A Minor-Testing Approach for Coordinated Motion Planning with Sliding Robots",
      date: "Jun 2025",
      event: "SoCG 2025",
      location: "Kanazawa, Japan",
    },
    {
      title: "Parameterized Streaming",
      date: "Oct 2024",
      event: "Dagstuhl Seminar: New tools in Parameterized Complexity: Paths, Cuts, and Decompositions",
      location: "Dagstuhl",
    },
    {
      title: "Parameterized Algorithms for Coordinated Motion Planning: Minimizing Energy",
      date: "Jul 2024",
      event: "ICALP 2024",
      location: "Tallinn",
    },
    {
      title: "Finding a Highly Connected Steiner Subgraph and its Applications",
      date: "Aug 2023",
      event: "MFCS 2023",
      location: "Bordeaux",
    },
    {
      title: "Backdoor Sets on Nowhere Dense SAT",
      date: "Jul 2022",
      event: "ICALP 2022",
      location: "",
    },
    {
      title: "Parameterized Algorithms for Network Design",
      date: "Apr 2021",
      event: "3rd IMA and OR Society Conference on Mathematics of Operational Research",
      location: "",
    },
  ],

  serviceHtml: [
    '<strong>Programme Committees:</strong> ' +
      '<a href="https://www.fsttcs.org.in/archives/2016/index.php">FSTTCS 2016</a>, ' +
      '<a href="https://algo2017.ac.tuwien.ac.at/ipec/">IPEC 2017</a>, ' +
      'IJCAI 2018, ' +
      '<a href="https://icalp2019.upatras.gr/">ICALP (Track A) 2019</a>, ' +
      '<a href="https://tcs.rwth-aachen.de/mfcs2019/">MFCS 2019</a>, ' +
      'FSTTCS 2019, IJCAI 2019, AAAI 2020, ECAI 2020, IPEC 2022, SOSA 2023, SODA 2027.',
  ],

  lastUpdated: "December 2026",
};
