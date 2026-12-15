export interface PersonalInfo {
  name: string;
  fullName: string;
  role: string;
  subRole: string;
  status: string;
  tagline: string;
  heroBio: string;
  aboutBio: string;
  email: string;
  phone: string;
  location: string;
  institution: string;
  degree: string;
  cgpa: string;
  sgpa: string;
  yearSemester: string;
  timezone: string;
  socials: {
    github: string;
    linkedin: string;
    contra: string;
    email: string;
  };
  resumeUrl: string;
}

export const personalData: PersonalInfo = {
  name: "Samarth",
  fullName: "Samarth Kalavadia",
  role: "Computer Science Engineering Student",
  subRole: "3rd-Year B.Tech Student at CSPIT, CHARUSAT",
  status: "3rd-Year Student • CGPA: 7.43/10 • SGPA: 7.96/10",
  tagline: "BUILDING DIGITAL EXPERIENCES THAT MOVE.",
  heroBio:
    "3rd-year Computer Science & Engineering student with hands-on experience in C/C++, Python, web development, and Flutter/Dart mobile development. Skilled in building full-stack applications with Firebase, Node.js, and modern backends.",
  aboutBio:
    "3rd-year Computer Science & Engineering student with hands-on experience in C/C++, Python, web development, and Flutter/Dart-based mobile application development. Skilled in building full-stack applications using Firebase and modern backend technologies, with a strong foundation in problem solving and cloud/backend integration. Developed AutoShare, a real-time ride-sharing mobile application, along with full-stack web systems for hospital management and food ordering. Solved 103 problems on LeetCode and hold HackerRank Gold Badges in C and C++, reflecting consistent focus on data structures and algorithms.",
  email: "samarthkalavadia516@gmail.com",
  phone: "9157184624",
  location: "Rajkot, Gujarat, India",
  institution: "CSPIT, Charotar University of Science and Technology (CHARUSAT)",
  degree: "B.Tech in Computer Science & Engineering (Expected 2028)",
  cgpa: "7.43 / 10",
  sgpa: "7.96 / 10 (5th Semester)",
  yearSemester: "3rd Year, 5th Semester",
  timezone: "Asia/Kolkata",
  socials: {
    github: "https://github.com/SamarthKalavadia",
    linkedin: "https://linkedin.com/in/samarth-kalavadia-722b0331a",
    contra: "https://contra.com",
    email: "mailto:samarthkalavadia516@gmail.com",
  },
  resumeUrl: "#contact",
};
