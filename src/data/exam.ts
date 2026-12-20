export const exams = [
  {
    id: "ielts",
    name: "IELTS Academic",
    score: "7.0",
    max: 9,
    date: "21 November 2026",
    sections: [
      ["Listening", "8.0", 9],
      ["Reading", "6.5", 9],
      ["Writing", "6.0", 9],
      ["Speaking", "6.5", 9],
    ],
  },
  {
    id: "gre",
    name: "GRE General Test",
    score: "317",
    max: 340,
    date: "1 January 2026",
    sections: [
      ["Verbal Reasoning", "156", 170],
      ["Quantitative Reasoning", "161", 170],
      ["Analytical Writing", "3.0", 6],
    ],
  },
] as const;
