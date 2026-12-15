export interface StatMetric {
  value: number | string;
  suffix?: string;
  label: string;
  description: string;
}

export const statsData: StatMetric[] = [
  {
    value: 103,
    suffix: "+",
    label: "LeetCode Problems Solved",
    description: "Consistent problem-solving in data structures, algorithms, and algorithmic complexity.",
  },
  {
    value: 2,
    suffix: " Gold",
    label: "HackerRank Gold Badges",
    description: "Earned Gold Badges in C and C++ programming languages demonstrating core mastery.",
  },
  {
    value: "7.43",
    suffix: " CGPA",
    label: "Academic Performance",
    description: "3rd-year B.Tech at CSPIT CHARUSAT (with 7.96 SGPA in 5th semester).",
  },
  {
    value: 6,
    suffix: "+",
    label: "Industry Certifications",
    description: "Credentials from BITS Pilani, IBM, Google, Packt, and The Hashgraph Association.",
  },
];
