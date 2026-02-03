export const jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "TechFlow",
        location: "Remote",
        type: "Full-time",
        salary: "$80k - $120k",
        tags: ["React", "TypeScript", "Tailwind"],
        posted: "2 days ago"
    },
    {
        id: 2,
        title: "Backend Engineer",
        company: "DataSync",
        location: "New York, NY",
        type: "Full-time",
        salary: "$100k - $150k",
        tags: ["Node.js", "PostgreSQL", "AWS"],
        posted: "1 day ago"
    },
    {
        id: 3,
        title: "Software Engineer Intern",
        company: "FutureLabs",
        location: "San Francisco, CA",
        type: "Internship",
        salary: "$40/hr",
        tags: ["Python", "Java", "Algorithms"],
        posted: "5 hours ago"
    },
    {
        id: 4,
        title: "Full Stack Developer",
        company: "CloudNine",
        location: "Austin, TX",
        type: "Full-time",
        salary: "$90k - $140k",
        tags: ["Next.js", "Prisma", "GraphQL"],
        posted: "3 days ago"
    }
];

export const prepQuestions = {
    aptitude: [
        { q: "A train moves at a speed of 108 km/hr. Its speed in meters per second is?", a: "30 m/sec", difficulty: "Easy" },
        { q: "A can do a work in 15 days and B in 20 days. If they work on it together for 4 days, then the fraction of the work that is left is?", a: "8/15", difficulty: "Medium" },
        { q: "The ratio of ages of A and B is 3:4. After 10 years, the ratio becomes 4:5. What is the current age of A?", a: "30 Years", difficulty: "Medium" },
        { q: "Find the odd one out: 3, 5, 11, 14, 17, 21", a: "14 (even number)", difficulty: "Easy" }
    ],
    technical: [
        { q: "What is the difference between Virtual DOM and Shadow DOM?", a: "Virtual DOM is a React concept for performance, Shadow DOM is a web standard for scoping CSS/HTML.", difficulty: "Hard" },
        { q: "Explain closure in JavaScript.", a: "A closure is the combination of a function and the lexical environment within which that function was declared.", difficulty: "Medium" },
        { q: "What is a deadlock in OS?", a: "A situation where two or more processes are unable to proceed because each is waiting for the other to release a resource.", difficulty: "Hard" },
        { q: "What is the difference between TCP and UDP?", a: "TCP is connection-oriented and reliable; UDP is connectionless and faster but less reliable.", difficulty: "Medium" }
    ],
    dsa: [
        { q: "How do you detect a cycle in a linked list?", a: "Using Floyd's Cycle-Finding Algorithm (Two Pointers - Slow and Fast).", difficulty: "Medium" },
        { q: "What is the time complexity of searching in a Balanced Binary Search Tree?", a: "O(log n)", difficulty: "Easy" },
        { q: "Explain the working of Merge Sort.", a: "It's a Divide and Conquer algorithm that recursively splits the array and merges sorted halves.", difficulty: "Medium" },
        { q: "What is a Hash Collision?", a: "When two different keys produce the same hash value.", difficulty: "Medium" }
    ],
    hr: [
        { q: "Tell me about yourself.", a: "Focus on your background, achievements, and why you're a good fit for this specific role.", difficulty: "Common" },
        { q: "What is your greatest strength and weakness?", a: "Be honest but professional. Show how you're working on your weakness.", difficulty: "Common" },
        { q: "Why do you want to work at this company?", a: "Research the company values and products; align them with your career goals.", difficulty: "Common" },
        { q: "Describe a time you handled a conflict in a team.", a: "Use the STAR method (Situation, Task, Action, Result).", difficulty: "Common" }
    ]
};

export const companyPrep = [
    {
        name: "Google",
        syllabus: "Focus on DSA (Graphs, Dynamic Programming, System Design (for Senior).",
        pattern: "2 Initial Phone Screens -> 4-5 Onsite rounds.",
        eligibility: "Bachelor's/Master's in CS or related field."
    },
    {
        name: "Amazon",
        syllabus: "DSA, System Design, and 14 Leadership Principles (Crucial).",
        pattern: "OA (2-3 Coding Questions) -> Phone Interview -> 4-5 Onsite (Loop).",
        eligibility: "Strong coding skills and problem solving."
    },
    {
        name: "Microsoft",
        syllabus: "Data Structures, Algorithms, OS, Networking, and OOPs.",
        pattern: "OA -> Technical Interview -> 1-2 Final Interview Rounds.",
        eligibility: "GPA 7.0+, CS/IT backgrounds preferred."
    }
];

export const dsaSheet = [
    { topic: "Arrays", question: "Two Sum", link: "https://leetcode.com/problems/two-sum/", difficulty: "Easy" },
    { topic: "Arrays", question: "Set Matrix Zeroes", link: "https://leetcode.com/problems/set-matrix-zeroes/", difficulty: "Medium" },
    { topic: "Arrays", question: "Maximum Subarray (Kadane's)", link: "https://leetcode.com/problems/maximum-subarray/", difficulty: "Medium" },
    { topic: "Strings", question: "Longest Palindromic Substring", link: "https://leetcode.com/problems/longest-palindromic-substring/", difficulty: "Medium" },
    { topic: "Strings", question: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/", difficulty: "Easy" },
    { topic: "Linked List", question: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/", difficulty: "Easy" },
    { topic: "Linked List", question: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/", difficulty: "Easy" },
    { topic: "Trees", question: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", difficulty: "Easy" },
    { topic: "Trees", question: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/", difficulty: "Easy" },
    { topic: "Dynamic Programming", question: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/", difficulty: "Easy" },
    { topic: "Dynamic Programming", question: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/", difficulty: "Medium" },
    { topic: "Graphs", question: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/", difficulty: "Medium" },
    { topic: "Graphs", question: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/", difficulty: "Medium" }
];
