export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  type: "education" | "experience" | "achievement" | "certification";
  description: string;
  highlights: string[];
}

export const experienceData: TimelineItem[] = [
  {
    id: "education-btech",
    year: "Expected 2028",
    title: "B.Tech in Computer Science & Engineering",
    organization: "CSPIT, Charotar University of Science and Technology (CHARUSAT)",
    type: "education",
    description:
      "3rd Year, 5th Semester student maintaining strong academic performance with a 7.43 / 10 CGPA and a 7.96 / 10 SGPA in the 5th semester. Coursework covering Data Structures, Algorithms, Operating Systems, DBMS, and Software Engineering.",
    highlights: [
      "Current Standing: 3rd Year, 5th Semester",
      "Cumulative CGPA: 7.43 / 10 | 5th Semester SGPA: 7.96 / 10",
      "Institution: CSPIT, CHARUSAT (Charotar University of Science and Technology)",
    ],
  },
  {
    id: "internship-oasis",
    year: "05/05/2026 – 15/06/2026",
    title: "Web Development and Designing Intern",
    organization: "Oasis Infobyte (AICTE OIB-SIP Internship Program)",
    type: "experience",
    description:
      "Selected for the AICTE OIB-SIP Internship Program. Developed four distinct web-based applications using HTML, CSS, and JavaScript while applying core front-end development and UI design principles.",
    highlights: [
      "Engineered four web applications: Calculator, Tribute Page, To-Do Website, and Login Authentication System",
      "Applied core front-end development and responsive UI design principles",
      "Delivered fully functional, cross-device compatible web interfaces within the intensive internship term",
    ],
  },
  {
    id: "coding-achievements",
    year: "Ongoing Milestone",
    title: "Coding Achievements & Problem Solving",
    organization: "LeetCode & HackerRank",
    type: "achievement",
    description:
      "Dedicated focus on Data Structures and Algorithms with proven competitive problem-solving milestones on international platforms.",
    highlights: [
      "Solved 103 problems on LeetCode across Data Structures and Algorithms",
      "Earned HackerRank Gold Badges in both C and C++ programming languages",
      "Continuous focus on algorithm optimization, complexity analysis, and algorithmic design",
    ],
  },
  {
    id: "hackathons-activities",
    year: "2025",
    title: "Bharatiya Antariksh Hackathon 2025",
    organization: "ISRO (Indian Space Research Organisation)",
    type: "achievement",
    description:
      "Participated in the national Bharatiya Antariksh Hackathon organized by ISRO, submitting a technology idea for space applications and digital solutions.",
    highlights: [
      "Submitted innovative solution proposal for ISRO's national hackathon challenge",
      "Explored digital engineering and system architectures for aerospace data processing",
    ],
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  platform: string;
}

export const certificationsData: CertificationItem[] = [
  {
    title: "Algorithm Design: Mastering Computational Problem Solving",
    issuer: "BITS Pilani",
    platform: "Coursera",
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    platform: "Coursera",
  },
  {
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "IBM",
    platform: "Coursera",
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google",
    platform: "Coursera",
  },
  {
    title: "Foundations of Data Structures and Algorithm Analysis",
    issuer: "Packt",
    platform: "Coursera",
  },
  {
    title: "Hashgraph Developer Course",
    issuer: "The Hashgraph Association",
    platform: "Hashgraph Developer Program",
  },
  {
    title: "Bharatiya Antariksh Hackathon 2025",
    issuer: "ISRO (Indian Space Research Organisation)",
    platform: "National Hackathon",
  },
];
