import {
  Rocket,
  Trophy,
  Medal,
  Palette,
  Users,
  Globe,
  Award,
  BookOpen,
  GraduationCap,
  Code2,
  ShieldCheck,
} from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "Founder & CEO",
    subtitle: "Zyra Academy (MSME Registered)",
    description:
      "Founded and scaled Zyra Academy, an education-focused startup delivering technology education, UI/UX design, web development, and digital solutions. Led product vision, strategy, execution, branding, and team coordination with a strong focus on real-world impact.",

    icon: Rocket,

    badge: "2025",

    type: "Leadership",

    size: "large",

    accent: "#2563EB",
  },

  {
    id: 2,
    title: "Ideathon 5.0 Winner",
    subtitle: "SDG 5 • Gender Equality",

    description:
      "Secured 1st Place by proposing an innovative technology solution addressing Gender Equality (SDG 5), demonstrating creativity, social awareness, and problem-solving excellence.",

    icon: Trophy,

    badge: "Winner",

    type: "Achievement",

    size: "medium",

    accent: "#F59E0B",
  },

  {
    id: 3,
    title: "Code for Cause",
    subtitle: "Organizer",

    description:
      "Conceptualized and organized 'Code for Cause: The Humanitarian Hack-Sprint', designing real-world problem statements focused on disaster response, healthcare, sustainability, and social good.",

    icon: Globe,

    badge: "Organizer",

    type: "Leadership",

    size: "medium",

    accent: "#06B6D4",
  },

  {
    id: 4,
    title: "IEEE Computer Society",
    subtitle: "Design Lead",

    description:
      "Leading end-to-end visual branding, UI design, creative strategy, and promotional materials for IEEE Computer Society technical events, hackathons, and workshops.",

    icon: Palette,

    badge: "Current",

    type: "Leadership",

    size: "medium",

    accent: "#7C3AED",
  },

  {
    id: 5,
    title: "Blue Earth Innovation Fest",
    subtitle: "Second Prize",

    description:
      "Awarded Second Prize for developing an innovative sustainability-driven solution during IEEE Blue Earth Innovation Fest 2025.",

    icon: Medal,

    badge: "Runner-Up",

    type: "Achievement",

    size: "medium",

    accent: "#22C55E",
  },

  {
    id: 6,
    title: "IEEE Student Branch",
    subtitle: "Design Competition Winner",

    description:
      "Won First Prize along with a ₹1000 cash award for excellence in creativity, design thinking, branding, and visual execution.",

    icon: Award,

    badge: "₹1000",

    type: "Award",

    size: "medium",

    accent: "#F97316",
  },

  {
    id: 7,
    title: "IEEE-HKN Member",
    subtitle: "Nu Eta Chapter",

    description:
      "Member of the prestigious IEEE Eta Kappa Nu (HKN) Honor Society, recognizing academic excellence, leadership, and professional growth.",

    icon: ShieldCheck,

    badge: "Member",

    type: "Community",

    size: "small",

    accent: "#3B82F6",
  },

  {
    id: 8,
    title: "Magic Member",
    subtitle: "SEC Computer Society",

    description:
      "Active member of the SEC Computer Society, contributing to technical events, innovation initiatives, and student engagement activities.",

    icon: Users,

    badge: "Community",

    type: "Community",

    size: "small",

    accent: "#EC4899",
  },

  {
    id: 9,
    title: "Volunteer",
    subtitle: "Genesis 2.0",

    description:
      "Served as Design Lead and Volunteer, managing branding, visual identity, and creative direction for one of the institution's flagship innovation initiatives.",

    icon: Users,

    badge: "Volunteer",

    type: "Leadership",

    size: "small",

    accent: "#14B8A6",
  },

  {
    id: 10,
    title: "Volunteer",
    subtitle: "BigBang 2025",

    description:
      "Contributed to event execution, innovation outreach, technical coordination, and student engagement during the Mega Science Festival.",

    icon: Users,

    badge: "Volunteer",

    type: "Community",

    size: "small",

    accent: "#8B5CF6",
  },

  {
    id: 11,
    title: "Author",
    subtitle: "The Untold Story of Equality",

    description:
      "Authored 'The Untold Story of Equality', reflecting creativity, social awareness, and a passion for impactful storytelling.",

    icon: BookOpen,

    badge: "Publication",

    type: "Publication",

    size: "medium",

    accent: "#0EA5E9",
  },

  {
    id: 12,
    title: "Hackathon Participation",

    subtitle: "National & International Events",

    description:
      "Participated in Google Developers Hackathon 2025, Google Solution Challenge 2025, Bharatiya Antariksh Hackathon 2025, and VIT Hackathrone 2025, continuously strengthening problem-solving, collaboration, and software engineering skills.",

    icon: Code2,

    badge: "2025",

    type: "Hackathons",

    size: "medium",

    accent: "#EF4444",
  },

  {
    id: 13,
    title: "Elite Certifications",

    subtitle: "Professional Learning",

    description:
      "Earned NPTEL Elite Certifications in 'UN Sustainable Development Goals (SDGs)' and 'The Joy of Computing Using Python'. Also completed industry-focused courses through GUVI, LinkedIn Learning, and Udemy to strengthen technical and practical skills.",

    icon: GraduationCap,

    badge: "Certified",

    type: "Learning",

    size: "medium",

    accent: "#10B981",
  },
];

export default achievements;