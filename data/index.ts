export const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experiences" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "Building cross-platform mobile applications for Android and iOS using Flutter.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[28rem]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "./b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Based in Bhaktapur, Nepal. Building web and mobile applications.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "BSc in Computer Science and Information Technology",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "./grid.svg",
    spareImg: "./b4.svg",
  },

  {
    id: 5,
    title: "Authentication, real-time data, and offline experiences",
    description: "My focus",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "./b5.svg",
    spareImg: "./grid.svg",
  },
  {
    id: 6,
    title: "Feel free to contact me...",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Naasa X TMS",
    category: "Featured · Financial trading",
    des: "Contributed to Naasa Securities' trading app, from its legacy Ionic/Cordova codebase to redevelopment in Flutter. Implemented Keycloak authentication, biometric login, SSL certificate pinning, and socket connections for real-time stock data.",
    technologies: ["Flutter", "Keycloak", "WebSockets", "Ionic / Cordova"],
    img: "/naasa-x.png",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/naasa-x/id6737237945" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.nepse.nepal" },
    ],
  },
  {
    id: 2,
    title: "Mero Lagani Mobile App",
    category: "Financial news and analytics",
    des: "Integrated interactive TradingView charts through InAppWebView for technical analysis. Contributed to the Riverpod migration from StateNotifier to AsyncNotifier and maintained the app for stability and performance.",
    technologies: ["Flutter", "Riverpod", "TradingView", "InAppWebView"],
    img: "/merolagani.jpg",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/merolagani-nepse-app/id1583525414" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.podamibe.merolagani" },
    ],
  },
  {
    id: 4,
    title: "E-Palika",
    category: "Municipal services",
    des: "Built Flutter interfaces and integrated REST APIs for a municipal-services app. Worked with a Node.js and MongoDB backend, including Akash SMS integration for one-time password verification.",
    technologies: ["Flutter", "GetX", "Node.js", "MongoDB"],
    img: "/epalika.png",
    links: [{ label: "View project", href: "https://redwire.com.np/epalika/" }],
  },
  {
    id: 5,
    title: "Offline First Task Manager",
    category: "Personal project · Offline data",
    des: "Developed a Flutter and Node.js app for creating and viewing tasks online or offline, with automatic synchronization when connectivity returns. Explored TypeScript and Docker through the project.",
    technologies: ["Flutter", "Node.js", "TypeScript", "Docker"],
    img: "",
    links: [],
  },
  {
    id: 6,
    title: "Spotify Clone",
    category: "Personal project · Music",
    des: "Developed a music application with Flutter and Riverpod, a FastAPI backend, PostgreSQL for server data, and Hive for local storage.",
    technologies: ["Flutter", "Riverpod", "FastAPI", "PostgreSQL", "Hive"],
    img: "",
    links: [],
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Mid-Level Engineer",
    company: "Cognix Insights",
    period: "Aug 2024 - Present",
    progression: "Previously Associate Flutter Developer and Flutter Developer Intern",
    highlights: [
      "Implemented Keycloak authentication with OAuth 2.0 / OpenID Connect, token handling, and session refresh for Naasa X, alongside biometric login, encryption, signature verification, and SSL certificate pinning.",
      "Built socket connections for real-time stock data and local caching with Sembast and sqflite. Applied separation of concerns and dependency injection, supported by unit and widget tests.",
      "Delivered a tile company's dealer management and loyalty mobile app as the sole mobile developer, collaborating directly with the backend team.",
      "Routed third-party integrations through backend middleware to keep confidential API keys out of mobile app binaries.",
      "Integrated Firebase services including Cloud Functions, Remote Config, FCM, Firestore, Realtime Database, and Crashlytics; worked with deep links and Android and iOS release workflows.",
    ],
    thumbnail: "./exp1.svg",
  },
  {
    id: 2,
    title: "Flutter Developer Intern",
    company: "Redwire Pvt. Ltd.",
    period: "Jan 2024 - Apr 2024",
    progression: "",
    highlights: [
      "Built Flutter interfaces using GetX for state management and integrated REST APIs from a Node.js backend.",
      "Worked with Express.js REST endpoints, JWT authentication, and file uploads using multer.",
      "Implemented Firebase Cloud Messaging, multilingual interfaces with GetX localization, and data visualizations with fl_chart.",
    ],
    thumbnail: "./exp2.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "./git.svg",
    link:"https://github.com/godgiftedboy/"
  },
  {
    id: 2,
    name: "LinkedIn",
    img: "./link.svg",
    link:"https://www.linkedin.com/in/raj-prajapati-98a9602a5/"
  },
];