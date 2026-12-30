export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  img: string;
  excerpt: string;
  content: string[];
}

export const featuredArticles: BlogArticle[] = [
  {
    slug: "importance-of-upskilling-job-market",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    category: "Career Growth",
    readTime: "4 min read",
    img: "/images/blogpage/1.png",
    excerpt:
      "As automation and AI reshape industries, continuous upskilling has become the strongest differentiator for both professionals and hiring teams.",
    content: [
      "The modern job market evolves faster than ever. Skills that were in peak demand five years ago are now baseline expectations, while emerging capabilities in cloud engineering, AI workflows, and data literacy drive the highest-value roles.",
      "For professionals, structured upskilling demonstrates adaptability and ownership of career growth. Verified skill assessments turn that effort into concrete proof that employers can trust immediately during hiring.",
      "Organizations that invest in continuous learning—and measure progress objectively—reduce time-to-hire, improve retention, and build teams ready for future technological shifts.",
    ],
  },
  {
    slug: "gamified-learning-skill-retention",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    category: "Learning Science",
    readTime: "5 min read",
    img: "/images/blogpage/2.png",
    excerpt:
      "Interactive challenges, instant feedback, and clear milestones keep learners engaged longer and dramatically improve long-term recall.",
    content: [
      "Passive reading rarely builds durable mastery. Gamified learning introduces active recall, immediate feedback loops, and achievable milestones that trigger dopamine-driven motivation.",
      "When learners solve realistic mini-challenges and track measurable progress, abstract concepts convert into practical intuition. Retention rates climb sharply compared with traditional lecture-only training.",
      "Pairing engaging practice with proctored skill assessments ensures that enthusiasm translates into verifiable, job-ready competence.",
    ],
  },
  {
    slug: "soft-skills-vs-hard-skills",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    category: "Talent Strategy",
    readTime: "4 min read",
    img: "/images/blogpage/3.png",
    excerpt:
      "Technical proficiency gets candidates through the door, while communication, adaptability, and collaboration determine long-term impact.",
    content: [
      "Hard skills are specific, teachable, and straightforward to quantify—programming languages, database design, financial modeling, or statistical analysis.",
      "Soft skills shape how effectively those technical skills are applied: structured communication, problem decomposition, stakeholder empathy, and resilience under ambiguity.",
      "The strongest hiring strategies evaluate both dimensions together, using standardized assessments to remove bias and highlight well-rounded talent.",
    ],
  },
];

export const secondaryArticles: BlogArticle[] = [
  {
    slug: "top-10-tech-skills-high-paying-job",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
    category: "Tech Careers",
    readTime: "6 min read",
    img: "/images/blogpage/4.png",
    excerpt:
      "From cloud architecture and full-stack TypeScript to SQL optimization and cybersecurity, discover the verified skills employers prioritize most.",
    content: [
      "High-compensation technical roles reward candidates who can ship reliable, scalable systems. Cloud platforms (AWS, Azure, GCP), modern web frameworks (React, Next.js), and strong SQL fundamentals remain universally valuable.",
      "Security awareness, automated testing, CI/CD pipelines, and applied AI integration now differentiate senior-ready contributors from generalist applicants.",
      "Validating these abilities through standardized assessments helps candidates stand out above crowded resume pools and gives employers immediate confidence.",
    ],
  },
  {
    slug: "stay-motivated-learning-new-skills",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
    category: "Productivity",
    readTime: "4 min read",
    img: "/images/blogpage/5.png",
    excerpt:
      "Consistency beats intensity. Learn practical habits for maintaining momentum when tackling complex technical or professional topics.",
    content: [
      "Most learners stall not because a subject is too hard, but because goals feel vague and distant. Breaking a broad topic into 20-minute daily objectives makes progress visible immediately.",
      "Track small wins, apply each concept in a tiny real project, and review your growth through periodic skill checks. Visible improvement fuels sustainable discipline.",
      "Remember that motivation fluctuates—building a simple, repeatable learning routine ensures you keep moving forward even on busy weeks.",
    ],
  },
];

export const knowledgeArticles: BlogArticle[] = [
  {
    slug: "future-of-online-learning",
    title: "The Future of Online Learning",
    subtitle: "Trends to Watch in 2025",
    category: "EdTech",
    readTime: "3 min read",
    img: "/images/blogpage/6.png",
    excerpt:
      "Adaptive curricula, AI tutoring, and secure remote verification are reshaping how professionals learn and prove their capabilities.",
    content: [
      "Online learning is shifting from one-size-fits-all video libraries to personalized, competency-based paths that adapt to each learner's strengths and gaps.",
      "Combine flexible digital study with trusted, proctored assessments and you unlock global access to opportunity without sacrificing evaluation integrity.",
    ],
  },
  {
    slug: "5-essential-skills-boost-career-2025",
    title: "5 Essential Skills to Boost Your Career in 2025",
    subtitle: "Trends to Watch in 2025",
    category: "Career Growth",
    readTime: "4 min read",
    img: "/images/blogpage/7.png",
    excerpt:
      "Analytical thinking, digital fluency, clear communication, adaptability, and project ownership remain timeless career accelerators.",
    content: [
      "Employers increasingly hire for trajectory rather than just past job titles. Five capabilities consistently separate fast-growing professionals: data-informed decision making, modern tool fluency, concise communication, adaptability, and reliable execution.",
      "Benchmarking yourself regularly against industry standards ensures your growth stays aligned with real market demand.",
    ],
  },
  {
    slug: "gamification-enhances-engagement",
    title: "How Gamification Enhances Learning & Engagement",
    subtitle: "Trends to Watch in 2025",
    category: "Learning Science",
    readTime: "3 min read",
    img: "/images/blogpage/8.png",
    excerpt:
      "Progress indicators, scenario challenges, and timely feedback transform passive courses into memorable learning experiences.",
    content: [
      "Interactive formats capture attention far better than static slide decks. Clear progress feedback motivates learners to finish what they start and reinforce tricky concepts right away.",
    ],
  },
  {
    slug: "building-job-ready-technical-portfolios",
    title: "Building Job-Ready Technical Portfolios",
    subtitle: "Trends to Watch in 2025",
    category: "Career Growth",
    readTime: "4 min read",
    img: "/images/blogpage/1.png",
    excerpt:
      "Showcase real problem-solving, clean documentation, and verified skill credentials to make hiring managers take notice quickly.",
    content: [
      "A concise portfolio with two or three well-engineered projects beats a dozen unfinished tutorials. Pair each project with clear trade-offs, test coverage, and verified assessment scores for maximum credibility.",
    ],
  },
  {
    slug: "the-power-of-microlearning",
    title: "The Power of Microlearning",
    subtitle: "Trends to Watch in 2025",
    category: "Learning Science",
    readTime: "3 min read",
    img: "/images/blogpage/4.png",
    excerpt:
      "Short, focused 5–10 minute lessons fit naturally into demanding workdays and deliver higher completion and recall rates.",
    content: [
      "Microlearning eliminates cognitive overload by isolating one concept at a time. Bite-sized modules are easy to revisit before interviews, deployments, or certification assessments.",
    ],
  },
  {
    slug: "revolutionizing-the-way-we-learn",
    title: "Revolutionizing the Way We Learn",
    subtitle: "Trends to Watch in 2025",
    category: "EdTech",
    readTime: "4 min read",
    img: "/images/blogpage/2.png",
    excerpt:
      "Data-driven assessment platforms are bridging the gap between education, continuous upskilling, and fair merit-based hiring.",
    content: [
      "When learning and assessment work together, candidates gain actionable feedback and employers receive objective, verified talent insights—eliminating guesswork on both sides.",
    ],
  },
];

export const allBlogArticles: BlogArticle[] = [
  ...featuredArticles,
  ...secondaryArticles,
  ...knowledgeArticles,
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return allBlogArticles.find((article) => article.slug === slug);
}
