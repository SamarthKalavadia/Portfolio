export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  approach: string;
  design: string;
  development: string;
  technologyHighlights: string[];
  challenges: string[];
  outcome: string;
  features: { title: string; description: string }[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  isAutoShare?: boolean;
  githubUrl: string;
  liveUrl?: string;
  accentColor: string;
  caseStudy: ProjectCaseStudy;
}

export const projectsData: Project[] = [
  {
    id: "autoshare",
    title: "AutoShare",
    subtitle: "Mobile application for sharing auto-rickshaw rides between users traveling in the same direction.",
    category: "Mobile Application (Auto-Rickshaw Transit)",
    description:
      "A Flutter and Dart mobile application enabling users to create, find, and join shared auto-rickshaw rides in real time. Features Google Maps location matching, Firebase Authentication, Cloud Firestore real-time data, and FCM push notifications.",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Firestore",
      "Firebase Authentication",
      "Google Maps API",
      "FCM (Push Notifications)",
      "Firebase Storage",
    ],
    featured: true,
    isAutoShare: true,
    githubUrl: "https://github.com/SamarthKalavadia",
    liveUrl: "https://github.com/SamarthKalavadia",
    accentColor: "#00f0ff",
    caseStudy: {
      overview:
        "AutoShare is a real-time ride-sharing mobile application specifically designed for auto-rickshaw commuting. It enables commuters traveling along identical routes to discover, coordinate, and share rides seamlessly, reducing transit costs and improving vehicle occupancy.",
      problem:
        "In urban corridors and student hubs, single commuters frequently pay high metered or negotiated auto fares for individual journeys. Meanwhile, auto-rickshaws frequently operate with vacant seats, leading to traffic congestion and elevated daily commute costs.",
      approach:
        "Built a dedicated auto-rickshaw corridor matching platform that allows riders to create, search, and join active rides in real time, with secure verification and instant route coordination.",
      design:
        "Designed high-contrast, clean mobile UI for fast outdoors operation, displaying real-time pickup corridors, fare splits, driver info, and live ride status.",
      development:
        "Engineered with Flutter and Dart for fluid mobile performance. Backed by Firebase Authentication, Google Sign-In, Cloud Firestore real-time database, Firebase Cloud Messaging, and Firebase Storage.",
      technologyHighlights: [
        "Real-Time Ride Matching: Google Maps and location services support location-based ride matching and a comprehensive driver directory.",
        "Secure User Authentication: Firebase Authentication & Google Sign-In with real-time profile and ride state on Cloud Firestore.",
        "Live In-App Chat & Requests: Real-time chat, ride request handling, ride history, and automated booking updates.",
        "Push Alerts & Storage: Firebase Cloud Messaging for instant notifications and Firebase Storage for verified media assets.",
      ],
      challenges: [
        "Handling live GPS location updates and accurate polyline route alignment along auto stands.",
        "Synchronizing concurrent ride requests and seat capacity in Cloud Firestore with sub-second latency.",
      ],
      outcome:
        "A complete, functional Flutter and Firebase auto-rickshaw ride-sharing mobile application successfully providing cost-effective shared urban transit.",
      features: [
        {
          title: "Create & Join Shared Rides",
          description:
            "Enables users to create, discover, and join shared auto-rickshaw rides in real time.",
        },
        {
          title: "Google Maps & Location Services",
          description:
            "Integrated Google Maps for location-based route matching and driver directory access.",
        },
        {
          title: "Real-Time Chat & Requests",
          description:
            "In-app chat between co-riders, ride request approval workflow, and full ride history.",
        },
        {
          title: "Push Notifications via FCM",
          description:
            "Instant Firebase Cloud Messaging alerts for ride updates, seat confirmations, and arrivals.",
        },
      ],
    },
  },
  {
    id: "samyak-hospital",
    title: "Samyak Ayurvedic Hospital System",
    subtitle: "Full-stack web application for managing hospital operations, patient records, and appointments.",
    category: "Full-Stack Web Application (Healthcare)",
    description:
      "A comprehensive hospital management platform with secure login, doctor dashboards, patient profile management, appointment scheduling with automated reminders, prescription PDF generation, and medicine inventory tracking with low-stock alerts.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "HTML",
      "CSS",
      "Google Auth",
      "PDF Generation",
    ],
    githubUrl: "https://github.com/SamarthKalavadia",
    liveUrl: "https://github.com/SamarthKalavadia",
    accentColor: "#38bdf8",
    caseStudy: {
      overview:
        "Samyak Ayurvedic Hospital Management System is an end-to-end full-stack web application developed to modernize hospital operations, patient care documentation, and appointment workflows.",
      problem:
        "Traditional healthcare and Ayurvedic clinics frequently struggle with manual paper records, missed appointments, inefficient prescription distribution, and medicine inventory stockouts.",
      approach:
        "Architected a centralized digital hospital portal connecting doctors, administrative staff, and patients with role-based access, automated reminders, and digital pharmacy tracking.",
      design:
        "Clean, accessible web interface with dedicated doctor dashboards, responsive patient booking portals, and clear inventory status indicators.",
      development:
        "Built using Node.js and Express RESTful backend architecture with MongoDB database models. Integrated Google Authentication for secure cross-portal access.",
      technologyHighlights: [
        "Doctor Dashboard & Patient Profiles: Secure login, patient history management, and role-based doctor consoles.",
        "Appointment Scheduling: Booking, rescheduling, and cancellation functionality with automated email reminders.",
        "Prescription PDF Generation: Automated prescription generation with direct email delivery to patients.",
        "Medicine Inventory Tracking: Real-time stock level monitoring with automated low-stock threshold alerts.",
      ],
      challenges: [
        "Managing automated email delivery triggers and server-side PDF generation without blocking request cycles.",
        "Ensuring HIPAA-aligned role segregation between patient portals and clinical staff dashboards.",
      ],
      outcome:
        "A robust full-stack hospital management web application streamlining patient scheduling, prescription delivery, and pharmaceutical inventory control.",
      features: [
        {
          title: "Doctor Dashboard & Profiles",
          description:
            "Secure login, doctor console, and centralized patient medical profile management.",
        },
        {
          title: "Smart Appointment Scheduling",
          description:
            "Book, reschedule, or cancel visits with automated reminder notifications.",
        },
        {
          title: "Prescription PDF & Auto Email",
          description:
            "Generates digital prescriptions as PDFs and automatically dispatches them via email.",
        },
        {
          title: "Medicine Inventory with Low-Stock Alerts",
          description:
            "Monitors pharmaceutical stock levels and triggers alerts when supply drops below safety limits.",
        },
      ],
    },
  },
  {
    id: "pizzago",
    title: "PizzaGo",
    subtitle: "High-fidelity MERN-stack pizza delivery web application.",
    category: "Full-Stack Web Application (MERN Stack)",
    description:
      "A complete food ordering platform built on the MERN stack (MongoDB, Express, React, Node.js). Features an interactive customer-facing pizza customizer, an administrative console for order management, inventory tracking, and supply-chain automation.",
    technologies: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "JavaScript",
      "REST APIs",
      "CSS",
    ],
    githubUrl: "https://github.com/SamarthKalavadia",
    liveUrl: "https://github.com/SamarthKalavadia",
    accentColor: "#f59e0b",
    caseStudy: {
      overview:
        "PizzaGo is a high-fidelity MERN-stack online food ordering and delivery web application featuring both customer-facing ordering and full administrative supply-chain control.",
      problem:
        "Food delivery platforms often lack intuitive real-time customization, while restaurant managers need centralized tools to track orders, inventory consumption, and delivery queues simultaneously.",
      approach:
        "Engineered an interactive, component-driven pizza customizer in React paired with a high-throughput Express and MongoDB backend supporting order lifecycle management.",
      design:
        "Dynamic, appetizing UI with interactive ingredient selectors, real-time pricing updates, and an administrative order dispatch board.",
      development:
        "Developed full MERN architecture: React frontend for stateful component interaction, Express/Node.js API layer for transaction processing, and MongoDB for scalable schema design.",
      technologyHighlights: [
        "Interactive Pizza Customizer: Real-time ingredient selection with live crust, sauce, and topping customization.",
        "Administrative Order Console: End-to-end order status management from preparation to dispatch.",
        "Live Inventory Tracking: Automatically deducts ingredients based on ordered pizzas and tracks stock levels.",
        "Automated Supply-Chain: Streamlined logistics pipeline supporting kitchen operations.",
      ],
      challenges: [
        "Managing complex nested state transitions in React for multi-topping customizations and dynamic pricing.",
        "Ensuring ACID transaction consistency when updating simultaneous orders and inventory stocks in MongoDB.",
      ],
      outcome:
        "A feature-complete MERN-stack food ordering platform offering seamless customer customization and powerful restaurant administration.",
      features: [
        {
          title: "Interactive Pizza Customizer",
          description:
            "Allows customers to visually customize crust, toppings, and sizes with real-time price updates.",
        },
        {
          title: "Admin Order Management Console",
          description:
            "Dedicated console for restaurant managers to track, update, and fulfill incoming orders.",
        },
        {
          title: "Real-Time Inventory Tracking",
          description:
            "Tracks ingredient consumption automatically and provides visibility into raw material supplies.",
        },
        {
          title: "Supply-Chain Functionality",
          description:
            "Automated order pipeline bridging kitchen preparation, inventory, and delivery dispatch.",
        },
      ],
    },
  },
];
