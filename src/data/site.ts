/**
 * Single place to edit the portfolio content.
 * Files referenced below (resume, certificates, project images) live in the /public folder.
 * See README.md ("Files: resume, certificates, images") for what goes where.
 */

/**
 * The address the site is published at. Used for Google (canonical URL, sitemap.xml, robots.txt)
 * and link previews. Change it if Vercel gives you a different address or you buy a domain.
 */
export const siteUrl = "https://francisvinoth-studio.vercel.app";

export const profile = {
  name: "Francis Vinoth",
  fullName: "M. Francis Vinoth",
  jobTitle: "Software Developer",
  roles: [
    "Software Developer",
    "Python & Java Developer",
    "MCA Student",
    "Video Editor",
    "Event Coordinator",
  ],
  tagline:
    "Building reliable software with a creative eye — backed by Python, Java and MySQL, and shaped by video editing and event leadership.",
  description:
    "Francis Vinoth — software developer and MCA student at SRM Institute of Science and Technology. Python, Java, Kotlin and MySQL developer with a creative side in video editing (Premiere Pro) and event coordination.",
};

export const contact = {
  email: "francisvinoth1115@gmail.com",
  phone: "9047466477",
  phoneHref: "tel:+919047466477",
  github: "https://github.com/francisvinoth-res",
  githubHandle: "@francisvinoth-res",
  instagram: "https://www.instagram.com/frncss.v/",
  instagramHandle: "@frncss.v",
  linkedin: "https://www.linkedin.com/in/francisvinoth-softwaredevoloper/",
  linkedinHandle: "/in/francisvinoth-softwaredevoloper",
};

/**
 * Web3Forms (https://web3forms.com) access key for the contact form. It is meant to be
 * public. Messages go to the inbox this key was created with, not to `contact.email`.
 */
export const web3formsAccessKey = "db44d131-7353-404e-bb3c-92cd0841da54";

/** The resume PDF lives at public/Francis_Vinoth_Resume.pdf */
export const resume = {
  file: "/Francis_Vinoth_Resume.pdf",
  downloadName: "Francis_Vinoth_Resume.pdf",
};

export const skills = {
  technical: ["Java", "Python", "MySQL", "HTML", "CSS", "JavaScript", "Kotlin", "Firebase"],
  creative: ["Premiere Pro", "Canva", "Event Coordination", "Leadership"],
};

export type Project = {
  title: string;
  tagline?: string;
  desc: string;
  stack: string[];
  /** Link to the GitHub repository. */
  github: string;
  /** Optional image in public/projects/ e.g. "/projects/carevault.png". */
  image?: string;
  /** "contain" for logos (shows the whole image), "cover" for screenshots. */
  imageFit?: "contain" | "cover";
};

export const projects: Project[] = [
  {
    title: "CareVault",
    tagline: "Your Health, Secured",
    desc: "A mobile app to store and manage the medical records of an individual and their family members in one secure place. Built with Flutter, with Firebase as the backend.",
    stack: ["Flutter", "Dart", "Firebase"],
    github: "https://github.com/francisvinoth-res/carevault",
    image: "/projects/carevault.png",
    imageFit: "contain",
  },
];

export type Experience = {
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  kind: "work" | "creative" | "leadership" | "award";
};

export const experience: Experience[] = [
  {
    role: "Software Development Intern",
    org: "Livewires Digital Solutions",
    location: "Sholinganallur, Chennai",
    period: "Current",
    points: [
      "Working as a software development intern, gaining hands-on experience in a professional development environment.",
    ],
    kind: "work",
  },
  {
    role: "Creative Division Member",
    org: "LiveWires Club · MCA Department, SRM Institute of Science and Technology",
    location: "Kattankulathur",
    period: "Current",
    points: [
      "Part of the creative division of LiveWires, the MCA department's club.",
      "Handle videography, video editing and poster making for club events and activities.",
    ],
    kind: "creative",
  },
  {
    role: "Full Stack Web Development Intern",
    org: "Postulate Info Tech Pvt Ltd",
    location: "Thoothukudi",
    period: "May 2025",
    points: [
      "Worked on web development tasks using HTML, CSS and JavaScript in a real-world environment.",
      "Applied programming fundamentals and gained exposure to full-stack development practices.",
    ],
    kind: "work",
  },
  {
    role: "President, BCA Association",
    org: "G. Venkataswamy Naidu College",
    location: "Kovilpatti",
    period: "2023 — 2026",
    points: [
      "Represented BCA students and coordinated association activities and student requirements.",
      "Demonstrated leadership, communication and teamwork while working with students.",
    ],
    kind: "leadership",
  },
  {
    role: "Student Coordinator, Bright Spark 2025",
    org: "G. Venkataswamy Naidu College",
    location: "Kovilpatti",
    period: "2025",
    points: [
      "Coordinated Bright Spark 2025, an intercollegiate competition, and communicated with participants from other colleges.",
    ],
    kind: "leadership",
  },
  {
    role: "Best Outgoing Student Award",
    org: "G. Venkataswamy Naidu College",
    location: "Kovilpatti",
    period: "Award",
    points: [
      "Recognised as the Best Outgoing Student for overall excellence and leadership during the BCA programme.",
    ],
    kind: "award",
  },
];

export type Education = {
  period: string;
  title: string;
  place: string;
  location?: string;
  note: string;
};

// Listed in chronological order (oldest first).
export const education: Education[] = [
  {
    period: "2022 — 2023",
    title: "Higher Secondary (HSC)",
    place: "Government Higher Secondary School",
    location: "Kamanayakkanpatti",
    note: "Percentage: 78.5%",
  },
  {
    period: "2023 — 2026",
    title: "Bachelor of Computer Applications (BCA)",
    place: "G. Venkataswamy Naidu College",
    location: "Kovilpatti",
    note: "CGPA: 8.2",
  },
  {
    period: "2026 — Present",
    title: "Master of Computer Applications (MCA)",
    place: "SRM Institute of Science and Technology",
    location: "Kattankulathur",
    note: "Current CGPA: 9.4",
  },
];

export type CertificateCategory = "professional" | "prize" | "participation";

export const certificateCategories: { id: CertificateCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "professional", label: "Courses & Internships" },
  { id: "prize", label: "Prizes" },
  { id: "participation", label: "Participation & Recognition" },
];

export type Certificate = {
  title: string;
  org: string;
  year: string;
  category: CertificateCategory;
  /** Card preview (small) */
  thumb: string;
  /** Full-size image opened by "View Certificate" */
  image: string;
  /** Optional link used instead of the image (a PDF or an online verification page). */
  url?: string;
  urlLabel?: string;
};

/**
 * Images are generated in public/certificates/<slug>.jpg (full) and
 * public/certificates/thumbs/<slug>.jpg (card). See README.md ("Add a certificate").
 */
const cert = (slug: string, c: Omit<Certificate, "thumb" | "image">): Certificate => ({
  ...c,
  image: `/certificates/${slug}.jpg`,
  thumb: `/certificates/thumbs/${slug}.jpg`,
});

export const certificates: Certificate[] = [
  // Courses & internships
  cert("postulate-full-stack-internship", {
    title: "Full Stack Web Development Internship",
    org: "Postulate Info Tech Pvt Ltd",
    year: "2025",
    category: "professional",
    url: "/certificates/postulate-full-stack-internship.pdf",
  }),
  cert("google-foundations-of-cybersecurity", {
    title: "Foundations of Cybersecurity",
    org: "Google · Coursera",
    year: "2026",
    category: "professional",
    url: "https://coursera.org/verify/LM42ZN8QP5LS",
    urlLabel: "Verify on Coursera",
  }),
  cert("google-crash-course-on-python", {
    title: "Crash Course on Python",
    org: "Google · Coursera",
    year: "2023",
    category: "professional",
    url: "https://coursera.org/verify/Y2FMGXJ5V93W",
    urlLabel: "Verify on Coursera",
  }),
  cert("hardware-networking-value-added-course", {
    title: "Computer Hardware Troubleshooting & Networking",
    org: "Value Added Course · G. Venkataswamy Naidu College",
    year: "2024–25",
    category: "professional",
  }),

  // Prizes
  cert("icube-2026-short-film-3rd-prize", {
    title: "3rd Prize — Short Film (Tiny Tales)",
    org: "iCube State Level Technical Symposium · K.R. College of Arts & Science",
    year: "2026",
    category: "prize",
  }),
  cert("art-beat-2026-poster-making-2nd-prize", {
    title: "2nd Prize — Poster Making",
    org: "Art Beat 2026 · St. Xavier's College, Palayamkottai",
    year: "2026",
    category: "prize",
  }),
  cert("talentfest-2025-short-film-2nd-prize", {
    title: "2nd Prize — Short Film",
    org: "GVNC Talentfest 2025 · G. Venkataswamy Naidu College",
    year: "2025",
    category: "prize",
  }),
  cert("tecnest-2025-brand-tech-3rd-prize", {
    title: "3rd Prize — Brand Tech (Software Marketing)",
    org: "Tecnest 2K25 · Ayya Nadar Janaki Ammal College, Sivakasi",
    year: "2025",
    category: "prize",
  }),
  cert("infogen-2025-cine-spark-3rd-prize", {
    title: "3rd Prize — Cine Spark",
    org: "Infogen 2K25 · Sri S. Ramasamy Naidu Memorial College, Sattur",
    year: "2025",
    category: "prize",
  }),
  cert("talent-fest-2024-dance-2nd-prize", {
    title: "2nd Prize — Dance",
    org: "GVNC Talent Fest 2024 · G. Venkataswamy Naidu College",
    year: "2024",
    category: "prize",
  }),
  cert("bright-spark-2024-mind-puzzle-1st-prize", {
    title: "1st Prize — Mind Puzzle",
    org: "Bright Spark '24 · G. Venkataswamy Naidu College",
    year: "2024",
    category: "prize",
  }),
  cert("bright-spark-2024-debugging-1st-prize", {
    title: "1st Prize — Debugging",
    org: "Bright Spark '24 · G. Venkataswamy Naidu College",
    year: "2024",
    category: "prize",
  }),
  cert("commever-ace-2024-short-film-3rd-prize", {
    title: "3rd Prize — Short Film",
    org: "Commever Ace 2K24 · Kamaraj College, Thoothukudi",
    year: "2024",
    category: "prize",
  }),

  // Participation & recognition
  cert("talentfest-2025-event-coordinator", {
    title: "Event Coordinator — Short Film",
    org: "Certificate of Recognition · GVNC Talentfest 2025",
    year: "2025",
    category: "participation",
  }),
  cert("inno-tech-2025-reel-magic", {
    title: "Reel Magic (Technical)",
    org: "Inno Tech 2025 · P.S.R Arts and Science College, Sivakasi",
    year: "2025",
    category: "participation",
  }),
  cert("inno-tech-2025-rhythm-root", {
    title: "Rhythm Root (Non-Technical)",
    org: "Inno Tech 2025 · P.S.R Arts and Science College, Sivakasi",
    year: "2025",
    category: "participation",
  }),
  cert("talent-fest-2024-dance-participation", {
    title: "Dance — Inter-Departmental Competition",
    org: "GVNC Talent Fest 2024 · G. Venkataswamy Naidu College",
    year: "2024",
    category: "participation",
  }),
];
