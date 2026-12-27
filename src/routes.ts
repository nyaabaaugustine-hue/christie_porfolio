export type Page =
  | "home"
  | "about"
  | "leadership"
  | "transformation"
  | "industries"
  | "board"
  | "speaking"
  | "contact"
  | "insights"
  | "blog"
  | "podcast"
  | "videos"
  | "investors"
  | "reports"
  | "privacy"
  | "terms";

export const pagePaths: Record<Page, string> = {
  home: "/",
  about: "/about",
  leadership: "/leadership",
  board: "/board-advisory",
  speaking: "/speaking",
  insights: "/insights",
  contact: "/contact",
  transformation: "/transformation-projects",
  industries: "/industries",
  blog: "/blog",
  podcast: "/podcast",
  videos: "/video-library",
  investors: "/investor-relations",
  reports: "/impact-reports",
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
};

export const pathToPage: Record<string, Page> = Object.entries(pagePaths).reduce(
  (acc, [page, path]) => ({ ...acc, [path]: page as Page }),
  {} as Record<string, Page>,
);

const siteName = "Christiana Akua Feyie Yeboaa Okyere";

export const pageMeta: Record<Page, { title: string; description: string }> = {
  home: {
    title: `${siteName} | Corporate Executive | Entrepreneur | Growth Strategist`,
    description:
      "Christiana Akua Feyie Yeboaa Okyere – Corporate Executive, Entrepreneur and Growth Strategist, driving business transformation across Africa.",
  },
  about: {
    title: `About | ${siteName}`,
    description:
      "The biography and journey of Christiana Akua Feyie Yeboaa Okyere, corporate executive and growth strategist in Ghana.",
  },
  leadership: {
    title: `Leadership | ${siteName}`,
    description:
      "Leadership experience of Christiana Okyere across industrial operations, mining, logistics, real estate and trade.",
  },
  board: {
    title: `Board & Advisory | ${siteName}`,
    description:
      "Board advisory, governance and strategic guidance from Christiana Okyere.",
  },
  speaking: {
    title: `Speaking | ${siteName}`,
    description:
      "Keynotes and speaking engagements on leadership, entrepreneurship, governance and growth.",
  },
  insights: {
    title: `Insights | ${siteName}`,
    description:
      "Articles and thought leadership on business transformation, leadership and growth in Africa.",
  },
  contact: {
    title: `Contact | ${siteName}`,
    description:
      "Contact Christiana Okyere for board opportunities, speaking engagements, strategic advisory and media.",
  },
  transformation: {
    title: `Transformation Projects | ${siteName}`,
    description:
      "Selected transformation projects led by Christiana Okyere across energy, infrastructure, manufacturing and services.",
  },
  industries: {
    title: `Industries | ${siteName}`,
    description:
      "Sectors Christiana Okyere has worked in: energy, mining, logistics, real estate, trade and strategic communications.",
  },
  blog: {
    title: `Blog | ${siteName}`,
    description: "Articles and reflections by Christiana Okyere on business and leadership.",
  },
  podcast: {
    title: `Podcast | ${siteName}`,
    description: "Podcast conversations with Christiana Okyere on leadership and growth.",
  },
  videos: {
    title: `Video Library | ${siteName}`,
    description: "Interviews, talks and videos featuring Christiana Okyere.",
  },
  investors: {
    title: `Investor Relations | ${siteName}`,
    description: "Investor relations information and growth story from Christiana Okyere.",
  },
  reports: {
    title: `Impact Reports | ${siteName}`,
    description: "Impact reports and results from transformation work led by Christiana Okyere.",
  },
  privacy: {
    title: `Privacy Policy | ${siteName}`,
    description: "How this website handles your information and your privacy choices.",
  },
  terms: {
    title: `Terms of Service | ${siteName}`,
    description: "Terms for using the website of Christiana Akua Feyie Yeboaa Okyere.",
  },
};

export const notFoundMeta = {
  title: `Page not found | ${siteName}`,
  description: "The page you are looking for does not exist.",
};
