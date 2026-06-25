export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  tag: string;
  description: string;
  color: string;
}

export const timeline: TimelineEntry[] = [
  {
    id: "iit-jammu",
    title: "B.Tech in Computer Science Engineering",
    organization: "Indian Institute of Technology, Jammu",
    tag: "The Beginning",
    description:
      "Joined CSE at IIT Jammu after a JEE Advanced AIR of 9433 and 99+ percentile in Mains — building a rock-solid foundation in core computer science.",
    color: "#60a5fa",
  },
  {
    id: "udyamitsav",
    title: "Sponsorship & Management Team Member",
    organization: "Udyamitsav, IIT Jammu",
    tag: "Campus Impact",
    description:
      "Stepped out of my comfort zone in first year to lead corporate sponsorship outreach and core event logistics for IIT Jammu's premier entrepreneurship fest.",
    color: "#a78bfa",
  },
  {
    id: "web-dev",
    title: "Exploring Application Architecture",
    organization: "Independent / GitHub",
    tag: "Web Development",
    description:
      "Shifted from classroom theory to practical execution — diving into core web tech: API integrations, version control, and responsive UI design.",
    color: "#60a5fa",
  },
  {
    id: "ml",
    title: "Diving into Data & Intelligence",
    organization: "Independent / Open Source",
    tag: "Machine Learning",
    description:
      "Built a curiosity for data science and AI — grasping data preprocessing, pattern recognition, and training models on public datasets.",
    color: "#a78bfa",
  },
  {
    id: "music-club",
    title: "Event Management Co-Head",
    organization: "Malang Music Club, IIT Jammu",
    tag: "Leadership",
    description:
      "Took on core student leadership — leading event management and stage production for the campus music club's large-scale cultural events.",
    color: "#60a5fa",
  },
  {
    id: "hackathon",
    title: "Hackathon Co-Organizer",
    organization: "Coding Club & CDS, IIT Jammu",
    tag: "Community Building",
    description:
      "Co-organized the Game Dev Hackathon (NEXUS'25) — handling logistics and judging — while contributing to Career Development Services initiatives.",
    color: "#a78bfa",
  },
  {
    id: "cybersec",
    title: "Cybersecurity Internship",
    organization: "under Prof. Gaurav Varshney, IIT Jammu",
    tag: "Real-World Experience",
    description:
      "Taking engineering into live production — analyzing vulnerability vectors and securing digital architecture in an active cybersecurity internship.",
    color: "#60a5fa",
  },
  {
    id: "whats-next",
    title: "The Journey Continues",
    organization: "Continuous Learning",
    tag: "What's Next",
    description:
      "Exploring where AI meets robust cybersecurity architecture — always hunting for the next steep learning curve and complex build.",
    color: "#6ee7b7",
  },
];
